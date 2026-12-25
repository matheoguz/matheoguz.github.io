package fr.salon.accueil;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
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

  @Override protected boolean onKeyEvent(KeyEvent e) {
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

  @Override public void onInterrupt() { }
}
