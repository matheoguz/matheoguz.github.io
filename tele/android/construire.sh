#!/usr/bin/env bash
# Fabrique tele/salon.apk. Outils : apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java
# Usage : CLE=/chemin/debug.keystore bash tele/android/construire.sh
set -euo pipefail
cd "$(dirname "$0")"
J=/usr/lib/android-sdk/platforms/android-23/android.jar
CLE="${CLE:?indiquer CLE=/chemin/debug.keystore}"
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
mkdir -p "$T/assets" "$T/cls" "$T/stub/android/webkit"
cp -r ../index.html ../police.woff2 ../img ../logos.js "$T/assets/"
cp heure.ttf date.ttf "$T/assets/" # la police de la page, pour l'heure dessinée par Android
cp -r ../fonds/4k "$T/assets/4k"
# Classes apparues avec Android 8, absentes du SDK 23 : compilées comme modèles, jamais mises dans l'appli.
echo 'package android.webkit; public abstract class RenderProcessGoneDetail {}' > "$T/stub/android/webkit/RenderProcessGoneDetail.java"
mkdir "$T/sc" "$T/stub/android/view"
echo 'package android.view; public final class PixelCopy { public interface OnPixelCopyFinishedListener { void onPixelCopyFinished(int r); } public static void request(Window w, android.graphics.Bitmap b, OnPixelCopyFinishedListener l, android.os.Handler h) {} }' > "$T/stub/android/view/PixelCopy.java"
sed 's/^    @Override public boolean onRenderProcessGone/    public boolean onRenderProcessGone/' java/fr/salon/accueil/Accueil.java > "$T/Accueil.java"
javac -nowarn -encoding UTF-8 -source 8 -target 8 -bootclasspath "$J" -d "$T/sc" "$T/stub/android/webkit/RenderProcessGoneDetail.java" "$T/stub/android/view/PixelCopy.java"
javac -nowarn -encoding UTF-8 -source 8 -target 8 -bootclasspath "$J" -cp "$T/sc" -d "$T/cls" "$T/Accueil.java" java/fr/salon/accueil/Bouton.java
aapt package -f -M AndroidManifest.xml -S res -A "$T/assets" -I "$J" -0 jpg -0 mp4 -0 woff2 -0 arsc -F "$T/a.apk"
dalvik-exchange --dex --min-sdk-version=23 --output="$T/classes.dex" "$T/cls"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$CLE" --ks-pass pass:android --key-pass pass:android --out ../salon.apk "$T/b.apk"
rm -f ../salon.apk.idsig
apksigner verify --verbose --min-sdk-version 24 ../salon.apk | head -5
