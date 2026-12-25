#!/usr/bin/env bash
# Installe l'accueil « Salon » sur une Google TV / Android TV, depuis un Mac sur le même Wi-Fi.
#   bash salon.sh installer <ip>        sauvegarde, installe et ouvre Salon (l'accueil d'origine reste actif)
#   bash salon.sh accueil <ip>          Salon répond au bouton Accueil (l'accueil d'origine est désactivé, pas supprimé)
#   bash salon.sh applis <ip>           liste les applis actives de la télé
#   bash salon.sh desactiver <ip> <id>  désactive une appli (réversible, notée dans la liste)
#   bash salon.sh etat <ip>             fiche de la télé : mémoire, place libre, résolution, applis gourmandes
#   bash salon.sh optimiser <ip>        menus plus rapides (réversible) et caches vidés
#   bash salon.sh restaurer <ip>        remet tout ce que ce script a changé
set -euo pipefail
BASE="${SALON_BASE:-https://raw.githubusercontent.com/matheoguz/matheoguz.github.io/claude/sharp-turing-69sxgx/tele}"
D="${SALON_DIR:-$HOME/salon-tele}"; mkdir -p "$D"
PK=fr.salon.accueil
ACTION="${1:-}"; IP="${2:-}"
if [ -z "$ACTION" ] || [ -z "$IP" ]; then sed -n '3,9p' "$0"; exit 1; fi
case "$IP" in *:*) T="$IP";; *) T="$IP:5555";; esac
LISTE="$D/desactivees-${IP%%:*}.txt"; touch "$LISTE"
REGL="$D/reglages-${IP%%:*}.txt"; touch "$REGL"

outil() {
  if command -v adb >/dev/null 2>&1; then ADB=adb; return; fi
  ADB="$D/platform-tools/adb"; [ -x "$ADB" ] && return
  echo "Je télécharge adb, l'outil officiel de Google…"
  curl -fL -o "$D/pt.zip" https://dl.google.com/android/repository/platform-tools-latest-darwin.zip
  unzip -qo "$D/pt.zip" -d "$D"; rm "$D/pt.zip"
}
tv() { "$ADB" -s "$T" "$@" </dev/null; }
connecte() {
  "$ADB" connect "$T" </dev/null || true
  for _ in $(seq 1 30); do
    [ "$(tv get-state 2>/dev/null || true)" = device ] && return
    echo "Accepte « Autoriser le débogage » sur la télé…"; sleep 2; "$ADB" connect "$T" </dev/null >/dev/null 2>&1 || true
  done
  echo "Pas de connexion. Avec « Débogage sans fil », associe d'abord : $ADB pair <ip:port> <code>, puis relance avec <ip:port>."; exit 1
}
actif() { tv shell pm list packages -e | tr -d '\r' | grep -x "package:$1" >/dev/null; }
desactive() {
  case "$1" in "$PK"|android|com.android.systemui|com.android.tv.settings|com.android.settings|com.google.android.gms|com.android.vending|com.google.android.webview|com.android.webview|com.google.android.trichromelibrary*|com.google.android.inputmethod.latin|com.google.android.packageinstaller|com.android.packageinstaller)
    echo "Refusé : $1 est indispensable."; return 1;; esac
  actif "$1" || { echo "$1 : absente ou déjà désactivée."; return 0; }
  grep -qx "$1" "$LISTE" || echo "$1" >> "$LISTE"
  tv shell pm disable-user --user 0 "$1"
}
restaure() {
  local reste=0 p
  while read -r p <&3; do [ -z "$p" ] && continue
    if tv shell pm enable "$p"; then echo "Réactivée : $p"; else reste=1; fi
  done 3< "$LISTE"
  [ $reste = 0 ] && : > "$LISTE"
  return $reste
}
regle() { # réglage global, avec l'ancienne valeur gardée une seule fois
  local v; v="$(tv shell settings get global "$1" | tr -d '\r')"
  grep -q "^$1 " "$REGL" || echo "$1 $v" >> "$REGL"
  tv shell settings put global "$1" "$2"
}
regles_avant() {
  local k v reste=0
  while read -r k v <&3; do [ -z "$k" ] && continue
    if [ "$v" = null ]; then tv shell settings delete global "$k" >/dev/null || reste=1; else tv shell settings put global "$k" "$v" || reste=1; fi
  done 3< "$REGL"
  [ $reste = 0 ] && : > "$REGL"
  return $reste
}
etat() {
  echo "Télé          : $(tv shell getprop ro.product.model | tr -d '\r'), Android $(tv shell getprop ro.build.version.release | tr -d '\r')"
  echo "Mémoire (Mo)  : $(tv shell cat /proc/meminfo | tr -d '\r' | awk '/^MemTotal/{t=$2}/^MemAvailable/{a=$2}END{printf "%d en tout, %d libres",t/1024,a/1024}')"
  echo "Stockage      : $(tv shell df -h /data | tr -d '\r' | awk 'END{print $4" libres sur "$2}')"
  echo "Interface     : $(tv shell wm size | tr -d '\r' | tail -1)"
  echo "Modes d'écran : $(tv shell dumpsys display | tr -d '\r' | grep -oE 'width=[0-9]+, height=[0-9]+, fps=[0-9.]+' | sort -u | tr '\n' ';' || true)"
  echo "Les plus gourmandes en mémoire :"
  tv shell dumpsys meminfo 2>/dev/null | tr -d '\r' | awk '/Total (PSS|RSS) by process/{n=1;next} n&&/^ *$/{exit} n&&n<=12{print "  "$0;n++}' || true
}
accueil_actuel() { tv shell cmd package resolve-activity --brief -a android.intent.action.MAIN -c android.intent.category.HOME | tr -d '\r' | tail -1; }

outil; connecte
case "$ACTION" in
installer)
  S="$D/sauvegarde-$(date +%Y%m%d-%H%M%S)"; mkdir -p "$S"
  tv shell getprop > "$S/tele.txt"; tv shell pm list packages -e > "$S/actives.txt"; tv shell pm list packages -d > "$S/desactivees.txt"; accueil_actuel > "$S/accueil.txt"
  echo "Télé : $(tv shell getprop ro.product.model | tr -d '\r'), Android $(tv shell getprop ro.build.version.release | tr -d '\r'). Sauvegarde : $S"
  A="$(cd "$(dirname "$0")" && pwd)/../salon.apk"
  if [ ! -f "$A" ]; then A="$D/salon.apk"; curl -fL -o "$A" "$BASE/salon.apk"; fi
  tv install -r "$A"; tv shell am start -n "$PK/.Accueil"; sleep 4
  tv exec-out screencap -p > "$S/salon.png" || true
  echo "Salon est ouvert sur la télé (capture : $S/salon.png). Essaie-le. S'il te plaît : bash $0 accueil $IP";;
accueil)
  actif "$PK" || { echo "Installe d'abord Salon."; exit 1; }
  tv shell cmd package set-home-activity "$PK/.Accueil" || true
  tv shell input keyevent KEYCODE_HOME; sleep 2
  case "$(accueil_actuel)" in "$PK"/*) ;; *)
    for p in com.google.android.apps.tv.launcherx com.google.android.tvlauncher com.google.android.tungsten.setupwraith; do desactive "$p"; done
    tv shell cmd package set-home-activity "$PK/.Accueil" || true;; esac
  H="$(accueil_actuel)"
  case "$H" in "$PK"/*) tv shell input keyevent KEYCODE_HOME; echo "C'est bon : le bouton Accueil ouvre Salon. Teste-le aussi depuis une appli.";;
    *) echo "Le bouton Accueil ouvre encore : $H. Je remets tout comme avant."; restaure; exit 1;; esac;;
applis) tv shell pm list packages -e | tr -d '\r' | sed 's/^package://' | sort;;
desactiver) desactive "${3:?identifiant manquant, par exemple com.exemple.pub}";;
etat) etat | tee "$D/etat-${IP%%:*}.txt";;
optimiser)
  for k in window_animation_scale transition_animation_scale animator_duration_scale; do regle "$k" 0.5; done
  tv shell pm trim-caches 99999999999 || true
  echo "Menus accélérés et caches vidés. Pour revenir en arrière : bash $0 restaurer $IP"; etat;;
restaurer) R=0; restaure || R=1; regles_avant || R=1; [ $R = 0 ] || { echo "Une partie n'a pas pu être remise. Relance la même commande."; exit 1; }; tv shell input keyevent KEYCODE_HOME; echo "Tout est remis comme avant. Pour enlever Salon : $ADB -s $T uninstall $PK";;
*) sed -n '3,9p' "$0"; exit 1;;
esac
