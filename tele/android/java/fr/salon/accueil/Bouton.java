package fr.salon.accueil;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
import android.media.AudioManager;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.view.KeyEvent;
import android.view.accessibility.AccessibilityEvent;

/**
 * Bouton Accueil : appui court = Salon, appui long = accueil Google TV. Aucune appli Google n'est désactivée.
 * Si Salon plante, ce service s'arrête avec lui et le bouton retrouve tout seul son rôle d'origine.
 */
public class Bouton extends AccessibilityService {
  static final String GOOGLE = "com.google.android.apps.tv.launcherx";
  /** Vrai quand l'accueil Google a été demandé exprès : on ne ramène pas à Salon. */
  static volatile boolean google;
  final Handler h = new Handler(Looper.getMainLooper());
  boolean tenu;
  int retours;
  long premier, calme;

  final Runnable maintien = new Runnable() {
    public void run() { tenu = true; google = true; performGlobalAction(GLOBAL_ACTION_HOME); }
  };

  @Override protected void onServiceConnected() {
    // Démarrage de la télé : l'accueil Google a pu s'afficher avant ce service.
    if (SystemClock.elapsedRealtime() < 180000) h.postDelayed(new Runnable() { public void run() { if (!google) salon(); } }, 800);
  }

  void salon() {
    try { startActivity(new Intent(this, Accueil.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { google = true; }
  }

  /* Volume maintenu. Un service qui écoute la touche Accueil fait perdre à la télé la répétition des touches :
     le premier cran reste fait par la télé, les suivants sont envoyés d'ici tant que la touche est tenue. */
  int sens, crans;
  final Runnable volume = new Runnable() {
    public void run() {
      if (sens == 0 || ++crans > 100) { sens = 0; return; } // jamais sans fin, même si le relâchement se perd
      try { ((AudioManager) getSystemService(AUDIO_SERVICE)).adjustSuggestedStreamVolume(sens, AudioManager.USE_DEFAULT_STREAM_TYPE, AudioManager.FLAG_SHOW_UI); }
      catch (Exception x) { sens = 0; return; }
      h.postDelayed(this, 90);
    }
  };
  void volume(KeyEvent e) {
    int c = e.getKeyCode();
    boolean plus = c == KeyEvent.KEYCODE_VOLUME_UP, moins = c == KeyEvent.KEYCODE_VOLUME_DOWN;
    if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() > 0) return;
    h.removeCallbacks(volume); // relâchement ou autre touche : on s'arrête
    sens = 0;
    if ((plus || moins) && e.getAction() == KeyEvent.ACTION_DOWN) {
      sens = plus ? AudioManager.ADJUST_RAISE : AudioManager.ADJUST_LOWER; crans = 0;
      h.postDelayed(volume, 450);
      android.util.Log.i("Salon", "volume " + (plus ? "+" : "-"));
    }
  }

  @Override protected boolean onKeyEvent(KeyEvent e) {
    volume(e);
    Accueil salon = Accueil.devant;
    if (Accueil.parametres(e.getKeyCode())) { // jamais retenue : la télé ouvre son panneau, et on ne ramène pas à Salon par-dessus
      calme = SystemClock.elapsedRealtime() + 5000;
      if (salon != null && e.getAction() == KeyEvent.ACTION_UP) salon.surveille();
      return false;
    }
    if (e.getKeyCode() != KeyEvent.KEYCODE_HOME) return salon != null && salon.touche(e);
    if (e.getAction() == KeyEvent.ACTION_DOWN) {
      if (e.getRepeatCount() == 0) { tenu = false; h.removeCallbacks(maintien); h.postDelayed(maintien, 700); }
    } else {
      h.removeCallbacks(maintien);
      if (!tenu && !e.isCanceled()) { google = false; salon(); }
    }
    return true;
  }

  /** Secours : l'accueil Google s'affiche sans avoir été demandé (démarrage, sortie de veille). Recherche et Assistant ne sont pas concernés. */
  @Override public void onAccessibilityEvent(AccessibilityEvent e) {
    if (google || SystemClock.elapsedRealtime() < calme || e.getEventType() != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return;
    if (!GOOGLE.contentEquals(String.valueOf(e.getPackageName())) || !String.valueOf(e.getClassName()).startsWith(GOOGLE + ".home.")) return;
    long t = SystemClock.elapsedRealtime();
    if (t - premier > 10000) { premier = t; retours = 0; }
    if (++retours > 4) { google = true; return; } // Salon n'arrive pas à s'afficher : on laisse Google
    salon();
  }

  @Override public void onInterrupt() { sens = 0; h.removeCallbacks(volume); }
  @Override public boolean onUnbind(Intent i) { onInterrupt(); return super.onUnbind(i); }
}
