package fr.salon.accueil;

import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.content.res.AssetFileDescriptor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.media.MediaCodecList;
import android.media.MediaFormat;
import android.media.MediaPlayer;
import android.media.tv.TvContract;
import android.media.tv.TvInputInfo;
import android.media.tv.TvInputManager;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.view.KeyEvent;
import android.view.SurfaceHolder;
import android.view.SurfaceView;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageView;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

/** Écran d'accueil : affiche index.html (dans l'appli) et lui donne accès aux applis de la télé. */
public class Accueil extends Activity implements SurfaceHolder.Callback {
  static final String BASE = "https://salon.local/";
  WebView web;
  SurfaceView ecran4k;
  MediaPlayer lecteur;
  String voulu;
  boolean surface, pret, visible;
  Boolean decodeur;
  /** Salon quand il est au premier plan, sinon null. */
  static Accueil devant;

  /** Secours de la touche Paramètres : si la télé n'a rien affiché devant Salon, on ouvre ses paramètres. */
  final android.os.Handler attente = new android.os.Handler(android.os.Looper.getMainLooper());
  final Runnable secours = new Runnable() {
    public void run() { if (devant == Accueil.this && hasWindowFocus()) { android.util.Log.i("Salon", "paramètres ouverts par Salon"); pose(new Intent(Settings.ACTION_SETTINGS)); } }
  };
  static boolean parametres(int c) { return c == KeyEvent.KEYCODE_SETTINGS || c == KeyEvent.KEYCODE_NOTIFICATION; }
  void surveille() { attente.removeCallbacks(secours); attente.postDelayed(secours, 1000); }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setBackgroundColor(0);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.getSettings().setAllowFileAccess(false);
    web.getSettings().setTextZoom(100);
    web.getSettings().setMediaPlaybackRequiresUserGesture(false);
    web.setVerticalScrollBarEnabled(false);
    web.setHorizontalScrollBarEnabled(false);
    web.addJavascriptInterface(new Pont(), "Salon");
    web.setWebViewClient(new Client());
    // La vidéo 4K est dessous, la page transparente dessus : l'image garde les 3840 x 2160 points,
    // alors que l'interface d'une Google TV est souvent dessinée en 1920 x 1080.
    ecran4k = new SurfaceView(this);
    ecran4k.setFocusable(false);
    ecran4k.getHolder().addCallback(this);
    FrameLayout pile = new FrameLayout(this);
    pile.addView(ecran4k, new FrameLayout.LayoutParams(-1, -1));
    pile.addView(web, new FrameLayout.LayoutParams(-1, -1));
    couverture = new FrameLayout(this);
    paysage = new ImageView(this);
    paysage.setScaleType(ImageView.ScaleType.CENTER_CROP);
    icones = new ImageView(this);
    icones.setScaleType(ImageView.ScaleType.FIT_XY);
    couverture.addView(paysage, new FrameLayout.LayoutParams(-1, -1));
    couverture.addView(icones, new FrameLayout.LayoutParams(-1, -1));
    heure = new Heure(this);
    heure.setVisibility(View.GONE);
    couverture.addView(heure, new FrameLayout.LayoutParams(-1, -1));
    couverture.setBackgroundColor(NUIT);
    couverture.setFocusable(false);
    pile.addView(couverture, new FrameLayout.LayoutParams(-1, -1));
    setContentView(pile);
    sansAnneau(web); sansAnneau(ecran4k);
    photo(getPreferences(MODE_PRIVATE).getString("fond", "londres"));
    attente.postDelayed(new Runnable() { public void run() { pagePrete(); } }, 8000); // la page n'a rien dit : on la montre quand même
    web.setFocusable(true);
    web.requestFocus();
    web.loadUrl(BASE + "index.html");
    ecoute();
  }

  /* Photo du fond, posée par Android devant la page quand on quitte Salon : au retour, elle est là dès la première image.
     Sans elle, la télé montrait d'abord la dernière image de la page (le logo de l'appli ouverte, sur fond noir). */
  static final int NUIT = 0xff10132b;
  FrameLayout couverture;
  ImageView paysage, icones;
  boolean prete;
  int tour;
  String photo;
  void photo(final String nom) {
    if (nom == null || !nom.matches("[a-z]+") || nom.equals(photo)) return;
    photo = nom;
    new Thread(new Runnable() {
      public void run() {
        Bitmap b = null;
        try {
          InputStream s = getAssets().open("img/" + nom + ".jpg");
          try { b = BitmapFactory.decodeStream(s); } finally { s.close(); }
          if (b != null && b.getWidth() > 1920) { Bitmap g = b; b = Bitmap.createScaledBitmap(g, 1920, g.getHeight() * 1920 / g.getWidth(), true); g.recycle(); }
        } catch (Exception e) { /* la couleur de nuit suffit */ } catch (OutOfMemoryError e) { b = null; }
        final Bitmap image = b;
        runOnUiThread(new Runnable() { public void run() { if (nom.equals(photo)) paysage.setImageBitmap(image); } });
      }
    }).start();
  }
  /* Images de l'accueil, sur fond transparent (le 4K est dessous) : une pour la barre, une pour l'autre endroit quitté (boutons du haut ou « Toutes les applis »).
     La page dit laquelle est encore juste : voir place(). */
  Bitmap barre, autre;
  Heure heure;
  boolean cache, enBas, barreBonne;
  int ici;
  /** Photographie l'écran une fois que la page a dessiné son état au repos. L'heure est effacée : Android la dessine lui-même au retour. */
  void capture(final int n, final boolean b, final String horloge, final int x, final int y, final int l, final int h) {
    if (android.os.Build.VERSION.SDK_INT < 26 || web == null || !visible) { fini(n, false); return; }
    final long debut = android.os.SystemClock.elapsedRealtime();
    web.postVisualStateCallback(n, new WebView.VisualStateCallback() {
      public void onComplete(long k) {
        couverture.postOnAnimation(new Runnable() { public void run() { couverture.postOnAnimation(new Runnable() { public void run() { copie(n, b, horloge, x, y, l, h, debut); } }); } });
        web.invalidate();
      }
    });
  }
  void copie(final int n, final boolean dansBarre, final String horloge, final int x, final int y, final int l, final int h, final long debut) {
    final View v = getWindow().getDecorView();
    if (!visible || v.getWidth() == 0) { fini(n, false); return; }
    try {
      final Bitmap b = Bitmap.createBitmap(v.getWidth(), v.getHeight(), Bitmap.Config.ARGB_8888);
      android.view.PixelCopy.request(getWindow(), b, new android.view.PixelCopy.OnPixelCopyFinishedListener() {
        public void onPixelCopyFinished(int r) {
          boolean bonne = r == 0 && (l == 0 || transparente(b));
          if (bonne) {
            efface(b, x, y, l, h);
            if (dansBarre) barre = b; else autre = b;
            if (l > 0) heure.regle(horloge);
          }
          fini(n, bonne);
          android.util.Log.i("Salon", "image " + (dansBarre ? "de la barre" : "de l'autre écran") + " : " + (bonne ? "gardée" : "refusée") + " en " + (android.os.SystemClock.elapsedRealtime() - debut) + " ms");
        }
      }, attente);
    } catch (Throwable e) { fini(n, false); }
  }
  void fini(int n, boolean bonne) { if (web != null) web.evaluateJavascript("window.captureFinie&&captureFinie(" + n + "," + bonne + ")", null); }
  /** Choisit ce qu'on verra au retour : l'endroit où Salon revient, et pas forcément celui qu'on a quitté. */
  void prepare(boolean maison) {
    boolean b = maison ? barreBonne : ici == 1;
    icones.setImageBitmap(b ? barre : !maison && ici == 2 ? autre : null);
    heure.setVisibility(maison || !enBas ? View.VISIBLE : View.GONE);
  }
  /** L'heure et la date, dessinées par Android au même endroit et avec la même police que la page. */
  static class Heure extends View {
    final android.graphics.Paint grand = new android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG | android.graphics.Paint.SUBPIXEL_TEXT_FLAG), petit = new android.graphics.Paint(grand);
    float[] m;
    Heure(Context c) {
      super(c);
      try {
        grand.setTypeface(android.graphics.Typeface.createFromAsset(c.getAssets(), "heure.ttf"));
        petit.setTypeface(android.graphics.Typeface.createFromAsset(c.getAssets(), "date.ttf"));
      } catch (Exception e) { /* police de la télé */ }
      grand.setColor(-1); petit.setColor(-1);
      grand.setLetterSpacing(-.045f); grand.setFontFeatureSettings("'tnum'");
    }
    /** x, ligne de base et taille de l'heure, puis de la date, en points de l'écran. */
    void regle(String t) {
      try {
        String[] p = t.split(",");
        float[] f = new float[6];
        for (int k = 0; k < 6; k++) f[k] = Float.parseFloat(p[k]);
        m = f; grand.setTextSize(f[2]); petit.setTextSize(f[5]);
      } catch (Exception e) { m = null; }
      invalidate();
    }
    @Override protected void onDraw(Canvas c) {
      if (m == null) return;
      java.util.Date d = new java.util.Date();
      String j = new java.text.SimpleDateFormat("EEEE d MMMM", java.util.Locale.FRENCH).format(d);
      // Android met la moitié de l'espacement avant la première lettre, la page non.
      c.drawText(new java.text.SimpleDateFormat("H:mm", java.util.Locale.FRENCH).format(d), m[0] + .0225f * m[2], m[1], grand);
      c.drawText(j.substring(0, 1).toUpperCase(java.util.Locale.FRENCH) + j.substring(1), m[3], m[4], petit);
    }
  }
  /** Le milieu droit de l'écran n'a ni texte ni icône : il doit être vide, sinon le fond n'était pas en 4K. */
  static boolean transparente(Bitmap b) { return (b.getPixel(b.getWidth() - 8, b.getHeight() * 2 / 5) >>> 24) < 40; }
  /** Remplace un rectangle par le dégradé de ses deux bords, ligne par ligne. */
  static void efface(Bitmap b, int x, int y, int l, int h) {
    int x1 = Math.max(0, x), x2 = Math.min(b.getWidth() - 1, x + l), y2 = Math.min(b.getHeight(), y + h);
    if (l <= 0 || x2 - x1 < 2) return;
    int[] ligne = new int[x2 - x1 + 1];
    for (int j = Math.max(0, y); j < y2; j++) {
      int g = b.getPixel(x1, j), d = b.getPixel(x2, j), n = ligne.length - 1;
      for (int k = 0; k <= n; k++) {
        int c = 0;
        for (int o = 0; o < 32; o += 8) c |= ((((g >>> o) & 255) * (n - k) + ((d >>> o) & 255) * k) / n) << o;
        ligne[k] = c;
      }
      b.setPixels(ligne, 0, ligne.length, x1, j, ligne.length, 1);
    }
  }
  void couvre() { tour++; couverture.animate().cancel(); couverture.setAlpha(1f); couverture.setVisibility(View.VISIBLE); }
  /** Enlève la photo quand la page a vraiment dessiné son état actuel (au pire après 2,5 s). */
  void decouvre() {
    if (web == null || couverture.getVisibility() != View.VISIBLE) return;
    final int t = tour;
    final Runnable enleve = new Runnable() {
      boolean fait;
      public void run() {
        if (fait || t != tour) return;
        fait = true;
        couverture.animate().alpha(0f).setDuration(220).withEndAction(new Runnable() { public void run() { if (t == tour) couverture.setVisibility(View.GONE); } });
      }
    };
    web.postVisualStateCallback(t, new WebView.VisualStateCallback() { public void onComplete(long n) { attente.postDelayed(enleve, 60); } });
    attente.postDelayed(enleve, 2500);
  }
  void pagePrete() { if (prete) return; prete = true; if (visible) decouvre(); }
  /** Anneau de sélection ajouté par Android (8 et plus) : Salon a le sien. */
  static void sansAnneau(View v) { try { View.class.getMethod("setDefaultFocusHighlightEnabled", boolean.class).invoke(v, false); } catch (Exception e) { /* Android plus ancien : pas d'anneau */ } }

  void js(String nom) { if (web != null) web.evaluateJavascript("window." + nom + "&&" + nom + "()", null); }

  @Override protected void onPause() { if (devant == this) devant = null; super.onPause(); }
  @Override protected void onResume() { super.onResume(); visible = true; devant = this; cache = false; Bouton.retours = 0; if (web != null) { web.onResume(); web.requestFocus(); web.evaluateJavascript("window.revient&&revient()", new android.webkit.ValueCallback<String>() { public void onReceiveValue(String s) { if (prete && visible) decouvre(); } }); } }
  /* Tout s'arrête quand Salon n'est plus visible du tout. Simple pause (réglages affichés par-dessus) : le fond continue. */
  @Override protected void onStart() { super.onStart(); visible = true; Bouton.google = false; heure.invalidate(); if (web != null) web.onResume(); }
  @Override protected void onStop() { visible = false; cache = true; voulu = null; ferme(); couvre(); if (web != null) { js("parti"); attente.removeCallbacks(pause); attente.postDelayed(pause, 500); } super.onStop(); }
  /** La page a le temps de se remettre en ordre avant de s'arrêter : au retour, on ne voit pas son ancien état. */
  final Runnable pause = new Runnable() { public void run() { if (!visible && web != null) web.onPause(); } };
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); if (cache) prepare(true); if (web != null) web.evaluateJavascript("window.accueil&&accueil(" + cache + ")", null); }
  @Override public void onBackPressed() { js("retour"); }
  /** Ce que fait chaque touche spéciale quand Salon est à l'écran. null : la touche suit son chemin normal. */
  static String action(KeyEvent e) {
    int c = e.getKeyCode();
    if (c >= KeyEvent.KEYCODE_0 && c <= KeyEvent.KEYCODE_9) return "'chiffre'," + (c - KeyEvent.KEYCODE_0);
    if (c >= KeyEvent.KEYCODE_NUMPAD_0 && c <= KeyEvent.KEYCODE_NUMPAD_9) return "'chiffre'," + (c - KeyEvent.KEYCODE_NUMPAD_0);
    if (c >= KeyEvent.KEYCODE_PROG_RED && c <= KeyEvent.KEYCODE_PROG_BLUE) return "'couleur'," + (c - KeyEvent.KEYCODE_PROG_RED);
    switch (c) {
      // Codes propres aux télécommandes TCL (roue, applis, TV) : absents d'Android.
      case 4062: return "'appli','com.netflix.ninja'";
      case 4065: case KeyEvent.KEYCODE_BUTTON_3: return "'appli','com.google.android.youtube.tv'";
      case 4099: return "'appli','com.amazon.amazonvideo.livingroom'";
      case 4001: return "'direct'";
      case KeyEvent.KEYCODE_NOTIFICATION: case KeyEvent.KEYCODE_SETTINGS: return null; // Paramètres : c'est la télé qui répond
      case KeyEvent.KEYCODE_TV_INPUT: return "'sources'";
      case KeyEvent.KEYCODE_SEARCH: case KeyEvent.KEYCODE_ASSIST: case KeyEvent.KEYCODE_VOICE_ASSIST: return null; // micro : c'est la télé qui répond
      case KeyEvent.KEYCODE_TV: case KeyEvent.KEYCODE_GUIDE: case KeyEvent.KEYCODE_CHANNEL_UP: case KeyEvent.KEYCODE_CHANNEL_DOWN: case KeyEvent.KEYCODE_LAST_CHANNEL: return "'direct'";
      case KeyEvent.KEYCODE_MENU: case KeyEvent.KEYCODE_INFO: case KeyEvent.KEYCODE_CAPTIONS: case KeyEvent.KEYCODE_TV_CONTENTS_MENU: return "'menu'";
      case KeyEvent.KEYCODE_DPAD_UP: case KeyEvent.KEYCODE_DPAD_DOWN: case KeyEvent.KEYCODE_DPAD_LEFT: case KeyEvent.KEYCODE_DPAD_RIGHT: case KeyEvent.KEYCODE_DPAD_CENTER:
      case KeyEvent.KEYCODE_ENTER: case KeyEvent.KEYCODE_NUMPAD_ENTER: case KeyEvent.KEYCODE_BACK: case KeyEvent.KEYCODE_ESCAPE: case KeyEvent.KEYCODE_DEL: case KeyEvent.KEYCODE_HOME: case KeyEvent.KEYCODE_UNKNOWN:
      case KeyEvent.KEYCODE_VOLUME_UP: case KeyEvent.KEYCODE_VOLUME_DOWN: case KeyEvent.KEYCODE_VOLUME_MUTE: case KeyEvent.KEYCODE_MUTE:
      case KeyEvent.KEYCODE_POWER: case KeyEvent.KEYCODE_SLEEP: case KeyEvent.KEYCODE_WAKEUP: case KeyEvent.KEYCODE_TV_POWER: return null;
    }
    // Touche inconnue : la télé fait ce qu'elle fait d'habitude, Salon n'affiche rien.
    if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) android.util.Log.i("Salon", "touche laissée à la télé : " + c + " scan " + e.getScanCode());
    return null;
  }

  /** Avant la page web, qui avale certaines touches sans le dire. */
  @Override public boolean dispatchKeyEvent(KeyEvent e) {
    if (parametres(e.getKeyCode())) { Bouton.calme = android.os.SystemClock.elapsedRealtime() + 5000; if (e.getAction() == KeyEvent.ACTION_UP) surveille(); }
    String a = action(e);
    if (a == null) return super.dispatchKeyEvent(e);
    if (e.getAction() == KeyEvent.ACTION_UP && !e.isCanceled() && web != null) {
      android.util.Log.i("Salon", "touche " + KeyEvent.keyCodeToString(e.getKeyCode()) + " : " + a);
      web.evaluateJavascript("window.toucheTele&&toucheTele(" + a + ")", null);
    }
    return true;
  }
  /** Une installation se termine pendant que Salon est affiché : l'appli apparaît tout de suite. */
  final BroadcastReceiver paquets = new BroadcastReceiver() {
    @Override public void onReceive(Context c, Intent i) { if (visible && !i.getBooleanExtra(Intent.EXTRA_REPLACING, false)) js("majApplis"); }
  };
  void ecoute() {
    IntentFilter f = new IntentFilter(Intent.ACTION_PACKAGE_ADDED);
    f.addAction(Intent.ACTION_PACKAGE_REMOVED);
    f.addDataScheme("package");
    registerReceiver(paquets, f);
  }
  @Override protected void onDestroy() {
    try { unregisterReceiver(paquets); } catch (Exception e) { /* jamais enregistré */ }
    voulu = null; ferme(); if (web != null) { web.destroy(); web = null; } super.onDestroy(); }

  @Override public void surfaceCreated(SurfaceHolder h) { surface = true; joue(); }
  @Override public void surfaceChanged(SurfaceHolder h, int f, int w, int t) { }
  @Override public void surfaceDestroyed(SurfaceHolder h) { surface = false; ferme(); }

  Thread liberation;
  final Runnable relance = new Runnable() { public void run() { if (lecteur == null) joue(); } };
  /** Avant d'ouvrir une appli : rend le décodeur 4K sans bloquer l'écran, pour que l'appli l'ait en entier. */
  void libere() {
    final java.util.concurrent.CountDownLatch fini = new java.util.concurrent.CountDownLatch(1);
    runOnUiThread(new Runnable() {
      public void run() {
        voulu = null; pret = false;
        final MediaPlayer m = lecteur; lecteur = null;
        if (m == null) { fini.countDown(); return; }
        liberation = new Thread(new Runnable() {
          public void run() { try { m.release(); } catch (Exception e) { /* déjà fermé */ } fini.countDown(); }
        });
        liberation.start();
      }
    });
    try { fini.await(600, java.util.concurrent.TimeUnit.MILLISECONDS); } catch (InterruptedException e) { /* on ouvre quand même */ }
  }
  void ferme() {
    pret = false;
    if (lecteur == null) return;
    MediaPlayer m = lecteur; lecteur = null;
    try { m.release(); } catch (Exception e) { /* déjà fermé */ }
  }

  void dit(String nom, String film) { if (web != null) web.evaluateJavascript("window." + nom + "&&" + nom + "('" + film + "')", null); }

  void affiche(MediaPlayer m, String film) {
    if (m != lecteur || pret) return;
    pret = true;
    dit("filmPret", film);
  }

  /** Lit 4k/<voulu>.mp4 : en boucle pour les fonds animés, une seule fois pour une photo (la dernière image reste). */
  void joue() {
    ferme();
    if (voulu == null || !surface || !visible) return;
    if (liberation != null && liberation.isAlive()) { attente.removeCallbacks(relance); attente.postDelayed(relance, 100); return; } // décodeur pas encore rendu : on réessaie, sans bloquer l'écran
    liberation = null;
    final String film = voulu;
    final MediaPlayer m = new MediaPlayer();
    lecteur = m;
    try {
      AssetFileDescriptor a = getAssets().openFd("4k/" + film + ".mp4");
      try { m.setDataSource(a.getFileDescriptor(), a.getStartOffset(), a.getLength()); } finally { a.close(); }
      m.setDisplay(ecran4k.getHolder());
      m.setLooping(film.equals("cascade") || film.equals("aurore"));
      m.setOnInfoListener(new MediaPlayer.OnInfoListener() {
        public boolean onInfo(MediaPlayer x, int quoi, int e) { if (quoi == MediaPlayer.MEDIA_INFO_VIDEO_RENDERING_START) affiche(m, film); return false; }
      });
      m.setOnErrorListener(new MediaPlayer.OnErrorListener() {
        public boolean onError(MediaPlayer x, int quoi, int e) { if (m == lecteur) rate(film); return true; }
      });
      m.setOnPreparedListener(new MediaPlayer.OnPreparedListener() {
        public void onPrepared(MediaPlayer x) { if (m == lecteur) m.start(); }
      });
      m.prepareAsync();
    } catch (Exception e) { rate(film); }
  }

  void rate(String film) { voulu = null; ferme(); dit("filmRate", film); }

  /** Vrai si la télé a une puce qui lit la 4K HEVC 10 bits (le décodeur logiciel d'Android serait trop lent). */
  boolean lit4k() {
    if (decodeur == null) {
      try {
        MediaFormat f = MediaFormat.createVideoFormat("video/hevc", 3840, 2160);
        f.setInteger("profile", 2);
        f.setInteger(MediaFormat.KEY_FRAME_RATE, 30);
        String n = new MediaCodecList(MediaCodecList.REGULAR_CODECS).findDecoderForFormat(f);
        decodeur = n != null && !n.startsWith("OMX.google.") && !n.startsWith("c2.android.");
      } catch (Exception e) { decodeur = false; }
    }
    return decodeur;
  }

  boolean lance(Intent i) {
    if (i == null) return false;
    try { i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); startActivity(i); return true; }
    catch (Exception e) { return false; }
  }

  static final String[][] FONCTIONS = {
    {"Image et écran", "android.settings.DISPLAY_SETTINGS"},
    {"Son", "android.settings.SOUND_SETTINGS"},
    {"Diffusion (Cast)", "android.settings.CAST_SETTINGS"},
    {"Notifications", "com.android.tv.action.OPEN_NOTIFICATIONS_PANEL"},
    {"Écran de veille", "com.android.tv.settings/com.tcl.settings.device.DevicePrefActivity|android.settings.DREAM_SETTINGS"},
    {"Bluetooth (casque, manette)", "com.android.tv.settings/com.tcl.settings.accessories.AccessoriesActivity|com.google.android.intent.action.CONNECT_INPUT|com.android.tv.settings/com.android.tv.settings.accessories.AddAccessoryActivity|android.settings.BLUETOOTH_SETTINGS"},
    {"Wi-Fi", "android.settings.WIFI_SETTINGS"},
    {"Comptes", "android.settings.USER_SETTINGS|android.settings.SYNC_SETTINGS"},
    {"Applis installées", "android.settings.MANAGE_APPLICATIONS_SETTINGS"},
    {"Stockage", "android.settings.INTERNAL_STORAGE_SETTINGS"},
    {"Accessibilité", "android.settings.ACCESSIBILITY_SETTINGS"},
    {"À propos de la télé", "android.settings.DEVICE_INFO_SETTINGS"},
  };
  static final String REGLAGES = "com.android.tv.settings";
  /** Les écrans possibles pour « a|b|c », dans l'ordre, seulement ceux qui existent. Si deux applis répondent, celle de la télé, sans demander. */
  List<Intent> intentsFonction(String ids) {
    List<Intent> l = new ArrayList<Intent>();
    for (String id : ids.split("\\|")) {
      Intent i = id.indexOf('/') > 0 ? new Intent().setComponent(ComponentName.unflattenFromString(id)) : new Intent(id);
      ResolveInfo choix = null;
      for (ResolveInfo r : getPackageManager().queryIntentActivities(i, 0)) {
        if (!r.activityInfo.exported) continue;
        if (choix == null || (r.activityInfo.packageName.equals(REGLAGES) && !choix.activityInfo.packageName.equals(REGLAGES))) choix = r;
      }
      if (choix != null) l.add(i.setComponent(new ComponentName(choix.activityInfo.packageName, choix.activityInfo.name)));
    }
    return l;
  }

  /** Ouvre un écran de réglages dans la pile de Salon : on voit Salon derrière, et Retour y revient. */
  boolean pose(Intent i) {
    try { startActivity(i); return true; } catch (Exception e) { return lance(i); }
  }

  Intent intentDe(String id) {
    PackageManager pm = getPackageManager();
    Intent i = pm.getLeanbackLaunchIntentForPackage(id);
    return i != null ? i : pm.getLaunchIntentForPackage(id);
  }

  /** Accessible seulement à notre page : aucune autre adresse n'est chargée (voir Client). */
  class Pont {
    @JavascriptInterface public String applis() {
      final PackageManager pm = getPackageManager();
      Set<String> vus = new HashSet<String>();
      List<JSONObject> l = new ArrayList<JSONObject>();
      for (String cat : new String[] {Intent.CATEGORY_LEANBACK_LAUNCHER, Intent.CATEGORY_LAUNCHER}) {
        for (ResolveInfo r : pm.queryIntentActivities(new Intent(Intent.ACTION_MAIN).addCategory(cat), 0)) {
          String id = r.activityInfo.packageName;
          if (id.equals(getPackageName()) || !vus.add(id)) continue;
          try {
            JSONObject o = new JSONObject();
            o.put("id", id);
            o.put("nom", String.valueOf(r.activityInfo.applicationInfo.loadLabel(pm)));
            o.put("banniere", banniere(id) != null);
            l.add(o);
          } catch (Exception e) { /* appli illisible : on la saute */ }
        }
      }
      Collections.sort(l, new Comparator<JSONObject>() {
        public int compare(JSONObject a, JSONObject b) { return a.optString("nom").compareToIgnoreCase(b.optString("nom")); }
      });
      return new JSONArray(l).toString();
    }

    /** Le fond affiché : gardé pour la photo du retour et du prochain démarrage. */
    @JavascriptInterface public void fond(final String nom) {
      runOnUiThread(new Runnable() { public void run() { photo(nom); getPreferences(MODE_PRIVATE).edit().putString("fond", nom).apply(); } });
    }
    @JavascriptInterface public void capture(final int n, final boolean dansBarre, final String horloge, final int x, final int y, final int l, final int h) { runOnUiThread(new Runnable() { public void run() { Accueil.this.capture(n, dansBarre, horloge, x, y, l, h); } }); }
    /** En quittant Salon : est-on dans « Toutes les applis », quelle image montre cet endroit (0 aucune, 1 barre, 2 autre), et celle de la barre est-elle juste ? */
    @JavascriptInterface public void place(final boolean bas, final int quelle, final boolean bonne) {
      runOnUiThread(new Runnable() { public void run() { if (!cache) return; enBas = bas; ici = quelle; barreBonne = bonne; prepare(false); } });
    }
    /** La page est affichée avec son fond. */
    @JavascriptInterface public void pret() { runOnUiThread(new Runnable() { public void run() { pagePrete(); } }); }

    /** Demande un fond 4K ("" pour arrêter). Faux : la page garde sa version normale. */
    @JavascriptInterface public boolean film(final String nom) {
      final boolean stop = nom == null || nom.isEmpty();
      if (!stop && (!nom.matches("[a-z]+") || !lit4k())) return false;
      runOnUiThread(new Runnable() {
        public void run() {
          if (stop) { voulu = null; ferme(); return; }
          if (nom.equals(voulu) && lecteur != null) { if (pret) dit("filmPret", nom); return; }
          voulu = nom;
          joue();
        }
      });
      return true;
    }
    @JavascriptInterface public boolean ouvrir(String id) {
      Intent i = intentDe(id);
      if (i == null) return false;
      libere();
      return lance(i);
    }
    @JavascriptInterface public boolean infos(String id) {
      return pose(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", id, null)));
    }
    @JavascriptInterface public boolean magasin(String q) { return lance(new Intent(Intent.ACTION_VIEW, Uri.parse("market://search?c=apps&q=" + Uri.encode(q)))); }
    @JavascriptInterface public boolean fiche(String id) { return lance(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + Uri.encode(id)))); }
    @JavascriptInterface public boolean reglages() { return pose(new Intent(Settings.ACTION_SETTINGS)); }

    /** L'accueil Google TV complet : recommandations, profils, bibliothèque. */
    @JavascriptInterface public boolean google() {
      Bouton.google = true;
      if (lance(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).setPackage(Bouton.GOOGLE))) return true;
      Bouton.google = false;
      return false;
    }
    /** Ce que cette télé sait vraiment faire : on ne propose que les écrans qui existent. */
    @JavascriptInterface public String fonctions() {
      JSONArray l = new JSONArray();
      PackageManager pm = getPackageManager();
      for (String[] f : FONCTIONS) {
        try { if (!intentsFonction(f[1]).isEmpty()) l.put(new JSONObject().put("nom", f[0]).put("id", f[1])); } catch (Exception e) { /* absente */ }
      }
      try {
        for (ApplicationInfo a : pm.getInstalledApplications(0)) {
          String nom = String.valueOf(a.loadLabel(pm));
          if (!(a.packageName + " " + nom).toLowerCase().contains("alexa") || intentDe(a.packageName) == null) continue; // AirPlay et HomeKit marchent seuls : rien à ouvrir
          l.put(new JSONObject().put("nom", nom).put("id", a.packageName).put("appli", true).put("ouvre", true));
        }
      } catch (Exception e) { /* liste illisible */ }
      return l.toString();
    }
    @JavascriptInterface public boolean fonction(String id) {
      for (String[] f : FONCTIONS) if (f[1].equals(id)) for (Intent i : intentsFonction(id)) if (pose(i)) return true;
      return false;
    }

    @JavascriptInterface public String sources() {
      JSONArray l = new JSONArray();
      boolean tnt = false;
      try {
        TvInputManager m = (TvInputManager) getSystemService(Context.TV_INPUT_SERVICE);
        if (m != null) for (TvInputInfo t : m.getTvInputList()) {
          if (t.getType() == TvInputInfo.TYPE_TUNER && !tnt) { tnt = true; l.put(new JSONObject().put("id", "tnt").put("nom", "TV en direct (TNT)")); }
          if (!t.isPassthroughInput() || t.getParentId() != null) continue;
          l.put(new JSONObject().put("id", t.getId()).put("nom", String.valueOf(t.loadLabel(Accueil.this))));
        }
      } catch (Exception e) { /* pas de sources lisibles : la page affiche un message */ }
      return l.toString();
    }
    @JavascriptInterface public boolean source(String id) {
      if ("tnt".equals(id)) {
        if (lance(new Intent(Intent.ACTION_VIEW, TvContract.Channels.CONTENT_URI))) return true;
        for (String app : new String[] {"com.tcl.tv", "com.mediatek.wwtv.tvcenter", "com.google.android.tv", "com.android.tv"}) if (lance(intentDe(app))) return true;
        return false;
      }
      return lance(new Intent(Intent.ACTION_VIEW, TvContract.buildChannelUriForPassthroughInput(id)));
    }
  }

  Drawable banniere(String id) {
    PackageManager pm = getPackageManager();
    try {
      Intent i = pm.getLeanbackLaunchIntentForPackage(id);
      Drawable d = i != null ? pm.getActivityBanner(i) : null;
      return d != null ? d : pm.getApplicationBanner(id);
    } catch (Exception e) { return null; }
  }

  byte[] image(String id) throws Exception {
    Drawable d = banniere(id);
    int w = 640, h = 360;
    if (d == null) { d = getPackageManager().getApplicationIcon(id); w = h = 288; }
    Bitmap bm = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
    d.setBounds(0, 0, w, h);
    d.draw(new Canvas(bm));
    ByteArrayOutputStream o = new ByteArrayOutputStream();
    bm.compress(Bitmap.CompressFormat.PNG, 100, o);
    bm.recycle();
    return o.toByteArray();
  }

  class Client extends WebViewClient {
    @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return !url.startsWith(BASE); }

    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!"salon.local".equals(u.getHost())) return null;
      String p = u.getPath().substring(1);
      try {
        if (p.startsWith("image/")) return new WebResourceResponse("image/png", null, new ByteArrayInputStream(image(p.substring(6))));
        InputStream s = getAssets().open(p);
        String t = p.endsWith(".html") ? "text/html" : p.endsWith(".jpg") ? "image/jpeg" : p.endsWith(".js") ? "text/javascript" : p.endsWith(".mp4") ? "video/mp4" : p.endsWith(".svg") ? "image/svg+xml" : "font/woff2";
        return new WebResourceResponse(t, p.endsWith(".html") ? "utf-8" : null, s);
      } catch (Exception e) {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Introuvable", null, new ByteArrayInputStream(new byte[0]));
      }
    }

    /** Si Android ferme le moteur d'affichage (mémoire pleine), on relance l'écran au lieu de planter. */
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { web = null; v.destroy(); recreate(); return true; }
  }
}
