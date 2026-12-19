UNIVERSE for Android
====================
The game is a WebView app: the whole game lives in app/src/main/assets (index.html, bundle.js, music/).

Build the APK (pick one):
1. GitHub, no installs: create a new repository, upload the contents of this folder, open the
   "Actions" tab -> "Build APK" -> Run workflow. Download "Universe-apk" and install app-debug.apk
   (allow "install unknown apps" on the phone).
2. Android Studio: File > Open this folder, then Build > Build APK(s).
3. Command line: install JDK 17, the Android SDK and Gradle 8.9, then run ./build_apk.sh

No build is needed to just play: open index.html from the "Universe-mobile-web" folder over http(s)
(e.g. "python -m http.server" on the PC, then open http://PC-IP:8000 on the phone in Chrome).
