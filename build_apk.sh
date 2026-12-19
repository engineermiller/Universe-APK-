#!/bin/sh
# Needs JDK 17 + Android SDK (ANDROID_HOME) + Gradle 8.9+. Result: app/build/outputs/apk/debug/app-debug.apk
set -e
cd "$(dirname "$0")"
gradle assembleDebug
echo "APK: $(pwd)/app/build/outputs/apk/debug/app-debug.apk"
