TOUR PLANNER 1.0 - APK BUILD

OPTION A (no Android Studio, free, from phone/PC browser):
1. Create a free GitHub account and a new repository.
2. Upload ALL files of this folder (including the hidden .github folder).
3. Open the repository > Actions tab > "Build APK" > wait ~5 minutes.
4. Open the finished run > Artifacts > download Tour-Planner-1.0-apk.
5. Unzip it, copy app-debug.apk to your phone, tap to install
   (allow "Install unknown apps" when asked).

OPTION B (PC with Node 20 + JDK 17 + Android SDK):
   npm install
   npm run build
   APK: android/app/build/outputs/apk/debug/app-debug.apk

NATIVE ALARMS (v1.1)
- Tasks with a date + time are scheduled as exact Android alarms (work with the app closed, survive reboot).
- First launch: allow the Notifications permission. If Android asks about "Alarms & reminders", allow it.
- If alarms are late/missing on Xiaomi/Oppo/Vivo/Samsung: Settings > Apps > Tour Planner > Battery > Unrestricted.
- Alarms are loud heads-up notifications with sound + vibration (not a looping alarm-clock screen).
