package fr.salon.accueil;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.view.accessibility.AccessibilityEvent;

/**
 * Touche Accueil : quand l'accueil Google s'affiche, Salon passe devant. Aucune appli Google n'est désactivée.
 * Ce service n'écoute AUCUNE touche : sur une TCL, un service qui les écoute casse le volume maintenu
 * (la télé perd la répétition des touches et ne transmet même pas celles du volume).
 */
public class Bouton extends AccessibilityService {
  static final String GOOGLE = "com.google.android.apps.tv.launcherx";
  /** Vrai quand l'accueil Google a été demandé exprès : on ne ramène pas à Salon. */
  static volatile boolean google;
  /** Pas de retour à Salon avant ce moment (panneau des paramètres de la télé). */
  static volatile long calme;
  /** Essais depuis le dernier affichage de Salon. */
  static volatile int retours;
  long premier;

  @Override protected void onServiceConnected() {
    // Démarrage de la télé : l'accueil Google a pu s'afficher avant ce service.
    if (SystemClock.elapsedRealtime() < 180000) new Handler(Looper.getMainLooper()).postDelayed(new Runnable() { public void run() { if (!google) salon(); } }, 800);
  }

  void salon() {
    try { startActivity(new Intent(this, Accueil.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_ANIMATION)); } catch (Exception e) { google = true; }
  }

  static boolean accueilGoogle(CharSequence appli, CharSequence ecran) {
    String c = String.valueOf(ecran);
    return GOOGLE.contentEquals(String.valueOf(appli)) && (c.startsWith(GOOGLE + ".home.") || c.endsWith(".HomeActivity"));
  }

  /** Recherche, Assistant et panneau des paramètres ne sont pas concernés. */
  @Override public void onAccessibilityEvent(AccessibilityEvent e) {
    if (e.getEventType() != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return;
    android.util.Log.i("Salon", "écran Google : " + e.getClassName());
    if (!accueilGoogle(e.getPackageName(), e.getClassName())) return;
    long t = SystemClock.elapsedRealtime();
    if (google) { google = false; calme = t + 3000; return; } // demandé exprès : une seule fois, ensuite la touche Accueil ramène à Salon
    if (t < calme) return;
    if (t - premier > 10000) { premier = t; retours = 0; }
    if (++retours > 4) return; // Salon n'arrive pas à s'afficher : on laisse Google
    salon();
  }

  @Override public void onInterrupt() { }
}
