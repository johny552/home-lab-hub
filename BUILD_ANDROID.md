# Build and download an Android APK

This repository includes a GitHub Actions workflow that can manually request an Android APK build from Expo Application Services (EAS). It does not build on every push and it does not automatically publish a GitHub Release.

## One-time setup

1. Sign in to the Expo account that should own the app. Configure EAS for this project (`eas build:configure`) and complete an initial Android build so Expo can link the project and create or select Android signing credentials. The app's Expo project ID must then be committed in the Expo app configuration.
2. Create an Expo access token in the Expo account settings. In this GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**, name it `EXPO_TOKEN`, and paste the token into the secret value field. Do not commit the token, put it in workflow YAML, or share it in chat.

## Trigger a test APK

Open **Actions → Android APK (EAS) → Run workflow** and choose the `main` branch. The workflow starts an EAS build with the `preview` profile in `eas.json`. It returns before the cloud build completes (`--no-wait`), so open the build URL printed in that workflow run to follow progress and download the `.apk` from the finished Expo build page.

The APK is for direct installation on Android. It is a demo build of the current HomeLab Hub prototype: the repository/provider forms and terminal are not connected to real services, and the app does not run commands or connect to household computers. The APK is not automatically attached to a GitHub Release; that is a separate publishing step requiring an explicit release workflow.
