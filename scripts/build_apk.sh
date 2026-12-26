#!/usr/bin/env bash
# ===== ساخت APK برنامه JS Analyze (بدون Gradle) =====
set -euo pipefail

BASE=/home/z/my-project/app/android
BT=/home/z/my-project/downloads_cache/bt34/android-14
AJ=/home/z/my-project/downloads_cache/pf34/android-34/android.jar
ECJ=/home/z/my-project/downloads_cache/ecj.jar
BUILD=$BASE/build
OUT=/home/z/my-project/download

rm -rf "$BUILD"
mkdir -p "$BUILD/classes" "$BUILD/dex" "$BUILD/apk" "$OUT"

echo "== 1) همگام‌سازی assets =="
mkdir -p "$BUILD/assets"
cp -r "$BASE/../index.html" "$BUILD/assets/"
cp -r "$BASE/../css" "$BASE/../js" "$BASE/../vendor" "$BASE/../fonts" "$BASE/../assets" "$BUILD/assets/"

echo "== 2) کامپایل منابع (aapt2) =="
"$BT/aapt2" compile --dir "$BASE/res" -o "$BUILD/res.zip"
"$BT/aapt2" link -o "$BUILD/base.apk" \
  -I "$AJ" \
  --manifest "$BASE/AndroidManifest.xml" \
  -R "$BUILD/res.zip" \
  --auto-add-overlay \
  --min-sdk-version 21 --target-sdk-version 34 \
  --version-code 4 --version-name 1.3

echo "== 3) کامپایل جاوا (ecj) =="
java -jar "$ECJ" -8 -nowarn \
  -cp "$AJ" \
  -d "$BUILD/classes" \
  "$BASE/java/ir/sangbaryar/app/MainActivity.java"

echo "== 4) تبدیل به dex (d8) =="
"$BT/d8" --release --lib "$AJ" --output "$BUILD/dex" $(find "$BUILD/classes" -name '*.class')

echo "== 5) بسته‌بندی APK =="
cd "$BUILD"
cp base.apk unsigned.apk
cd "$BUILD/dex" && zip -q "$BUILD/unsigned.apk" classes.dex
cd "$BUILD" && zip -q -r unsigned.apk assets -x '.*'

echo "== 6) هم‌ترازی (zipalign) =="
"$BT/zipalign" -f -p 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"

echo "== 7) امضا (apksigner) =="
KS=/home/z/my-project/scripts/sangbaryar.keystore
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias sangbaryar \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass sangbaryar2026 -keypass sangbaryar2026 \
    -dname "CN=Sangbaryar, OU=Factory, O=Sangbaryar, L=Tehran, C=IR"
fi
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:sangbaryar2026 --key-pass pass:sangbaryar2026 \
  --out "$OUT/JS-Analyze-1.3.0.apk" "$BUILD/aligned.apk"
"$BT/apksigner" verify --print-certs "$OUT/JS-Analyze-1.3.0.apk" | head -5

echo "== OK =="
ls -la "$OUT/JS-Analyze-1.3.0.apk"
