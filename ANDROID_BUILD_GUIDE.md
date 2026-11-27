# Aura Android Build and Installation Guide

## Current Android readiness

- The existing Expo Router app is configured as **Aura**, with the Android ID `com.aura.morningcompanion`, portrait orientation, and the `aura` URL scheme.
- The app uses Expo SDK 51 / React Native 0.74. The project keeps its existing app structure and features.
- Android icon and splash assets are supplied in `mobile/assets/`.
- EAS profiles are in `mobile/eas.json`. The `preview` profile produces an installable APK; `production` produces an Android App Bundle (AAB).
- New installs start with empty personal data and onboarding. Profile, goals, tasks, alarms, memories, routine progress, and mood history use AsyncStorage on that device only; there are no accounts or cloud sync.
- No Gemini key or database credentials are included in the mobile app.

## Prerequisites

- Node.js LTS and npm.
- An Expo account for cloud builds: <https://expo.dev/signup>.
- An HTTPS URL for the deployed backend if the app should use server AI.
- A physical Android phone for installation and device-specific testing.

## Configure the backend URL

Set `EXPO_PUBLIC_API_URL` to the public HTTPS origin of the NestJS service before building. For local configuration, copy `mobile/.env.example` to `mobile/.env` and replace the example URL. For EAS, add the same variable to the appropriate `preview` and/or `production` environment in the Expo dashboard.

For example:

```env
EXPO_PUBLIC_API_URL=https://api.example.com
```

The value is public app configuration, not a secret. Do not put Gemini, JWT, or database credentials in an `EXPO_PUBLIC_*` variable. The client calls `POST /ai/greeting` and `POST /ai/chat`. With no URL, an unreachable backend, or a request error, the built-in local AI fallback remains available. Production builds reject non-HTTPS backend URLs.

The backend must be deployed separately with a reachable NestJS service and PostgreSQL instance. Configure `PORT`, `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`, and `JWT_SECRET` as server-side environment variables. `GEMINI_API_KEY` is optional; the backend AI service has a local fallback when it is omitted. Never commit the backend `.env` file. Use a valid TLS certificate and keep database access private.

The repository currently has no deployed backend URL. Personal data does not require a backend in this local-only version. AI uses the local fallback until a backend is deployed and its HTTPS URL is configured.

Existing installations keep their already-saved local data when upgraded. To remove the old sample profile on an existing phone, open Settings → **Clear Local Data**; Aura clears its stored state and returns to onboarding.

## Build an installable APK

From PowerShell:

```powershell
cd mobile
npx expo install --check
npx expo config --type public
npx eas-cli@latest whoami
$env:EAS_NO_VCS = "1"
npx eas-cli@latest build --platform android --profile preview --non-interactive --wait
```

The project is already linked to the personal Expo account in `mobile/app.json`. Run `npx eas-cli@latest login` if `whoami` does not show your account. `EAS_NO_VCS=1` is used because this workspace is not a Git repository; it lets EAS upload the project without creating Git metadata. For a new unlinked project, run `npx eas-cli@latest project:init` once and select the intended account. The preview profile produces a directly installable APK. EAS prints the build page and APK URL when the build completes.

Other profiles:

```powershell
$env:EAS_NO_VCS = "1"
npx eas-cli@latest build --platform android --profile development --non-interactive
npx eas-cli@latest build --platform android --profile production --non-interactive
```

The development profile requires the Expo development client dependency. The production profile creates an AAB for store distribution; it is not the direct-install APK profile.

## Install on an Android phone

1. Open the APK download URL on the phone and download the file.
2. If Android asks, allow the browser or file manager to **Install unknown apps**. This per-app permission is only needed for sideloading.
3. Open the downloaded APK and select **Install**.
4. Launch **Aura**. The app runs standalone; Expo Go is not required.

## Android permissions and current feature support

| Capability | Current implementation / permission |
|---|---|
| Network | Expo includes Android `INTERNET` permission for API requests. Use HTTPS for deployed API traffic. |
| Local data | AsyncStorage; no storage permission is required. |
| Text-to-speech | `expo-speech` uses Android's installed TTS engine. No microphone permission is required for playback. |
| Speech recognition | The current recognizer uses the browser Web Speech API only. Native Android speech recognition is not installed/configured; the companion reports this and keeps text input available. No microphone permission is requested. |
| Notifications and alarms | There is no notification scheduler or alarm receiver in the current app. No notification, exact-alarm, boot receiver, or full-screen alarm permission is added. |
| Background audio / soundscapes | The procedural soundscape uses Web Audio and is web-only. Native Android background playback is not implemented. |
| Biometrics | No biometric authentication is implemented and no biometric permission is requested. |

Consequently, do not rely on the current app for a scheduled alarm, notification-tap routing, alarm delivery while backgrounded, or persistent audio playback. A production alarm feature needs a native-compatible notification/alarm implementation, Android 12+ exact-alarm handling where applicable, notification channels, runtime notification permission on Android 13+, and testing on target devices. Users may also need to exempt the app from battery optimization; Android/OEM power management can delay background work. This project has not been tested on a physical Android device.

## Checks and limitations

Run the mobile TypeScript and Expo checks from `mobile`:

```powershell
npx tsc --noEmit
npx expo install --check
npx expo config --type public
```

The mobile package currently defines no test script. Run the backend build separately from `backend` with `npm run build`. A successful config or cloud build does not verify physical-device microphone, notification, alarm, battery, navigation, or audio behavior.

The backend currently enables TypeORM schema synchronization. Review that setup and use controlled migrations/schema deployment before connecting production data. Expo SDK 51 is the project's existing SDK; assess an SDK upgrade and current Play Store target-API requirements separately before store publication.

The dependency audit during this preparation reported 57 production-tree advisories (9 low, 19 moderate, 27 high, and 2 critical). Do not treat the APK build as production security approval; review the advisories and plan a supported Expo SDK/dependency upgrade before a public release. A forced bulk audit fix was not applied because it could break the existing Expo SDK compatibility.
