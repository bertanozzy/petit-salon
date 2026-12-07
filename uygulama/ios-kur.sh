#!/bin/bash
# Pöti Salon iOS projesini tek komutla hazırlar. Mac'te: bash ios-kur.sh
set -e
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "❌ Node.js yok. https://nodejs.org adresinden LTS sürümünü kur, sonra tekrar çalıştır."; exit 1; }
echo "1/5 Paketler kuruluyor…"; npm install --silent
echo "2/5 Oyunlar kopyalanıyor…"; node hazirla.js
if [ ! -d ios ]; then echo "3/5 iOS projesi oluşturuluyor…"; npx cap add ios --packagemanager SPM; else echo "3/5 iOS projesi zaten var"; fi
npx cap sync ios
APP=ios/App/App
echo "4/5 Yakın oyun eklentisi ekleniyor…"
if ! grep -q "class YakinPlugin" "$APP/AppDelegate.swift"; then
  { echo "import MultipeerConnectivity"; cat "$APP/AppDelegate.swift"; echo; grep -v '^import ' ios-eklenti/YakinPlugin.swift; echo; grep -v '^import ' ios-eklenti/SalonViewController.swift; } > /tmp/ad.swift
  mv /tmp/ad.swift "$APP/AppDelegate.swift"
fi
sed -i '' 's/customClass="CAPBridgeViewController" customModule="Capacitor"/customClass="SalonViewController" customModule="App" customModuleProvider="target"/' "$APP/Base.lproj/Main.storyboard"
P="$APP/Info.plist"; PB=/usr/libexec/PlistBuddy
ek(){ $PB -c "Delete :$1" "$P" 2>/dev/null || true; $PB -c "Add :$1 string $2" "$P"; }
ek NSLocalNetworkUsageDescription "Yakındaki arkadaşlarınla internetsiz oynamak için"
ek NSBluetoothAlwaysUsageDescription "Yakındaki arkadaşlarınla internetsiz oynamak için"
$PB -c "Delete :NSBonjourServices" "$P" 2>/dev/null || true
$PB -c "Add :NSBonjourServices array" "$P"; $PB -c "Add :NSBonjourServices:0 string _poti-salon._tcp" "$P"; $PB -c "Add :NSBonjourServices:1 string _poti-salon._udp" "$P"
# iOS 27 SDK: sahne (scene) yaşam döngüsü zorunlu
$PB -c "Delete :UIMainStoryboardFile" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest dict" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest:UIApplicationSupportsMultipleScenes bool false" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations dict" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication array" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication:0 dict" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication:0:UISceneConfigurationName string Default\ Configuration" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication:0:UISceneDelegateClassName string \$(PRODUCT_MODULE_NAME).SceneDelegate" "$P" 2>/dev/null
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication:0:UISceneStoryboardFile string Main" "$P" 2>/dev/null
if ! grep -q "class SceneDelegate" "$APP/AppDelegate.swift"; then cat ios-eklenti/SceneDelegate.swift.txt >> "$APP/AppDelegate.swift"; fi
if ! grep -q "^import WebKit" "$APP/AppDelegate.swift"; then sed -i "" "1s/^/import WebKit\n/" "$APP/AppDelegate.swift"; fi
# Simge ve açılış ekranı
cp ios-eklenti/AppIcon.png "$APP/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png"
for f in splash-2732x2732.png splash-2732x2732-1.png splash-2732x2732-2.png; do cp ios-eklenti/splash.png "$APP/Assets.xcassets/Splash.imageset/$f"; done
echo "5/5 Xcode açılıyor…"; npx cap open ios
echo "✅ Hazır. Xcode'da: App › Signing & Capabilities › Team = kendi Apple hesabın, sonra telefonunu seçip ▶︎"
