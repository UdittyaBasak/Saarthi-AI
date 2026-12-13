# Saarthi AI

Voice first digital support for older adults. This project contains a bare React Native Android app and a FastAPI service with SQLite storage for local development.

## Project map

- `mobile/` — React Native Community CLI app with Home, AI Assistant, Learn and Reminders screens. Android Studio project: `mobile/android/`.
- `backend/` — FastAPI API, SQLite models and seeded demonstration learning/reminder data.
- `.env.example` — backend and optional AI provider configuration.

The mobile app uses React Native 0.89 and React 19.3. The assistant uses local demo replies when the backend is unavailable. Reminder data is saved in the app, but system notifications and speech playback are not enabled in this build.

## Run the backend (optional)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API documentation is at `http://127.0.0.1:8000/docs`. SQLite is created at `backend/saarthi.db` on first run.

## Install and open the Android app

Install Node.js 22.13 or later, Android Studio, Android SDK Platform 37, Android SDK Build Tools 37, NDK `28.2.13676358`, and JDK 17. In Android Studio, set **Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK** to JDK 17.

From PowerShell:

```powershell
cd "C:\Users\uditt\OneDrive\Desktop\Saarthi AI\mobile"
npm install
```

Start Metro in one PowerShell window:

```powershell
npm start
```

Connect the phone by USB, enable **Developer options → USB debugging**, and accept the debugging prompt on the phone. In a second PowerShell window, run `adb devices` and then `adb reverse tcp:8081 tcp:8081`. In Android Studio choose **Open**, select `mobile/android`, wait for Gradle sync, select the phone in the device list, then press **Run ▶**. You can also install from the terminal with `npx react-native run-android --deviceId <device-id>`.

The project is a normal React Native Android project; it does not use Expo Go, Expo CLI, or EAS.

## Connect the optional backend from a physical phone

The mobile app defaults to demo responses. To use the local API, start the backend with the command above and change `base` in `mobile/services/api.ts` from `http://10.0.2.2:8000` to the computer's Wi-Fi IPv4 address, for example `http://192.168.1.20:8000`. Allow Python through the Windows firewall on private networks if prompted.

## Current capabilities and limits

- Four screens and a shared five destination navigation bar.
- English, Hindi and Bengali language preference selector; UI translations are not yet integrated.
- Demo chat, explanation level selection and local reminder management.
- Seeded literacy courses and progress, with quick access cards marked as coming soon.
- JWT authentication, user data isolation, production AI provider calls, speech recognition and playback, device notifications, complete translations, and a full lesson player still need implementation. The local API is for development and is not production hardened.

## Backend configuration

Copy `.env.example` to `.env` for backend settings. Never commit secrets. Provider credentials are optional.

