# Saarthi AI

Voice first digital support for older adults. This project contains a bare React Native Android app with its demo backend logic bundled into the app, plus an optional FastAPI service for local development.

## Project map

- `mobile/` — React Native Community CLI app with Home, AI Assistant, Learn and Reminders screens. Android Studio project: `mobile/android/`.
- `backend/` — optional FastAPI API and SQLite models for backend development.
- `.env.example` — backend and optional AI provider configuration.

The mobile app uses React Native 0.89 and React 19.3. Assistant demo replies and reminder data run locally on the device. The Android debug APK includes the JavaScript bundle, so the app does not need Metro or the computer backend after installation. System notifications and speech playback are not enabled in this build.

## Run the backend (optional)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API documentation is at `http://127.0.0.1:8000/docs`. SQLite is created at `backend/saarthi.db` on first run.

## Build a standalone Android app

Install Node.js 22.13 or later, Android Studio, Android SDK Platform 37, Android SDK Build Tools 37, NDK `28.2.13676358`, and JDK 17. In Android Studio, set **Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK** to JDK 17.

From PowerShell, build a debug APK that includes the app bundle:

```powershell
cd mobile
npm install
cd android
.\gradlew.bat assembleDebug
```

The APK is created at `mobile/android/app/build/outputs/apk/debug/app-debug.apk`. Transfer that APK to the phone using any method you prefer, open it on the phone, and install it. If Android asks, allow installs from the app used to open the APK. The installed app runs its demo backend logic on-device; it does not need a USB debugging session, Metro, Wi-Fi access to the computer, or the FastAPI server.

The project is a normal React Native Android project; it does not use Expo Go, Expo CLI, or EAS. If you choose **Run** from Android Studio, a USB-connected device is still an optional install/debug convenience. It is not needed for the app's backend at runtime.

## Current capabilities and limits

- Four screens and a shared five destination navigation bar.
- English, Hindi and Bengali language preference selector; UI translations are not yet integrated.
- Demo chat, explanation level selection and local reminder management.
- Seeded literacy courses and progress, with quick access cards marked as coming soon.
- JWT authentication, user data isolation, production AI provider calls, speech recognition and playback, device notifications, complete translations, and a full lesson player still need implementation. The local API is for development and is not production hardened.

## Backend configuration

Copy `.env.example` to `.env` for backend settings. Never commit secrets. Provider credentials are optional.

