package fr.salon.accueil;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.media.tv.TvContract;
import android.media.tv.TvInputInfo;
import android.media.tv.TvInputManager;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.view.KeyEvent;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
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
public class Accueil extends Activity {
  static final String BASE = "https://salon.local/";
  WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setBackgroundColor(0xff000000);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.getSettings().setAllowFileAccess(false);
    web.getSettings().setTextZoom(100);
    web.getSettings().setMediaPlaybackRequiresUserGesture(false);
    web.setVerticalScrollBarEnabled(false);
    web.setHorizontalScrollBarEnabled(false);
    web.addJavascriptInterface(new Pont(), "Salon");
    web.setWebViewClient(new Client());
    setContentView(web);
    web.setFocusable(true);
    web.requestFocus();
    web.loadUrl(BASE + "index.html");
  }

  void js(String nom) { if (web != null) web.evaluateJavascript("window." + nom + "&&" + nom + "()", null); }

  @Override protected void onResume() { super.onResume(); if (web != null) { web.onResume(); web.requestFocus(); }; js("revient"); }
  @Override protected void onPause() { if (web != null) { js("coupe"); web.onPause(); } super.onPause(); }
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); js("accueil"); }
  @Override public void onBackPressed() { js("retour"); }
  @Override public boolean onKeyUp(int code, KeyEvent e) {
    if (code == KeyEvent.KEYCODE_MENU) { js("menuTele"); return true; }
    return super.onKeyUp(code, e);
  }
  @Override protected void onDestroy() { if (web != null) { web.destroy(); web = null; } super.onDestroy(); }

  boolean lance(Intent i) {
    if (i == null) return false;
    try { i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); startActivity(i); return true; }
    catch (Exception e) { return false; }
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

    @JavascriptInterface public boolean ouvrir(String id) { return lance(intentDe(id)); }
    @JavascriptInterface public boolean infos(String id) {
      return lance(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", id, null)));
    }
    @JavascriptInterface public boolean magasin(String q) { return lance(new Intent(Intent.ACTION_VIEW, Uri.parse("market://search?c=apps&q=" + Uri.encode(q)))); }
    @JavascriptInterface public boolean reglages() { return lance(new Intent(Settings.ACTION_SETTINGS)); }

    @JavascriptInterface public String sources() {
      JSONArray l = new JSONArray();
      try {
        TvInputManager m = (TvInputManager) getSystemService(Context.TV_INPUT_SERVICE);
        if (m != null) for (TvInputInfo t : m.getTvInputList()) {
          if (!t.isPassthroughInput() || t.getParentId() != null) continue;
          l.put(new JSONObject().put("id", t.getId()).put("nom", String.valueOf(t.loadLabel(Accueil.this))));
        }
      } catch (Exception e) { /* pas de sources lisibles : la page affiche un message */ }
      return l.toString();
    }
    @JavascriptInterface public boolean source(String id) {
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
