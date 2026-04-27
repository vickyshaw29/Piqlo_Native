# Firebase Setup (Piqlo v2)

Status: pinned to `@react-native-firebase/app` and `@react-native-firebase/auth` at **v24.0.0** (latest, RN New Architecture native).

## What's already configured in this repo

- `package.json` — `@react-native-firebase/app` and `@react-native-firebase/auth` at `^24.0.0`
- `ios/Podfile` — `use_modular_headers!` inside `target 'Piqlo'` so Firebase's Swift modules can compile against non-modular C/Obj-C interop pods
- `android/build.gradle` — `classpath("com.google.gms:google-services:4.4.4")` added to buildscript
- `android/app/build.gradle` — `apply plugin: "com.google.gms.google-services"` added
- `src/lib/firebase.ts` — initialization helper + `firebaseAuth()` accessor
- iOS deployment target: 15.1 (Firebase v24 requires 15.0+)
- Android compileSdk: 36, minSdk: 24 (Firebase v24 requires compileSdk 34+, minSdk 23+)

## What you need to do (one-time, requires the Firebase Console)

### 1. Create the Firebase project

1. Go to https://console.firebase.google.com and create a project named `Piqlo`.
2. Enable the products you'll use under Build:
   - **Authentication** -> Sign-in method -> Phone (for OTP), Google, Apple
   - Optionally: Firestore, Cloud Messaging, Analytics, Crashlytics

### 2. Register the iOS app

1. In Firebase Console -> Project settings -> Your apps -> Add app -> iOS.
2. Bundle ID: **`in.piqlo`** (matches `ios/Piqlo.xcodeproj` bundle identifier).
3. App nickname: `Piqlo iOS`.
4. Download `GoogleService-Info.plist`.
5. Drop it at: `ios/Piqlo/GoogleService-Info.plist`.
6. Open `ios/Piqlo.xcworkspace` in Xcode -> right-click the `Piqlo` folder in the navigator -> Add Files to "Piqlo" -> select `GoogleService-Info.plist` -> ensure "Copy items if needed" is checked and `Piqlo` target is selected.

### 3. Register the Android app

1. In Firebase Console -> Project settings -> Your apps -> Add app -> Android.
2. Package name: **`in.piqlo`** (matches `android/app/build.gradle` applicationId).
3. App nickname: `Piqlo Android`.
4. SHA-1 (debug): run `cd android && ./gradlew signingReport` and paste the SHA-1 from the `Variant: debug` block. Required for Google Sign-In and phone auth reCAPTCHA fallback.
5. Download `google-services.json`.
6. Drop it at: `android/app/google-services.json`.

### 4. Add both files to `.gitignore` if they contain production secrets

```
ios/Piqlo/GoogleService-Info.plist
android/app/google-services.json
```

(For multi-environment setup, use one file per env via Gradle product flavors / Xcode build configurations. Skipping that until needed.)

### 5. Pod install + build

```bash
cd /Users/vicky/dev/Piqlo_v2/Piqlo
npm install
cd ios && pod install --repo-update && cd ..
rm -rf ~/Library/Developer/Xcode/DerivedData/Piqlo-*
npm run ios
```

`pod install` will pull `Firebase/Auth`, `FirebaseCore`, and the Firebase iOS SDK 12.10.0 underneath. With `use_modular_headers!` enabled, the Swift modules compile cleanly.

## Using Firebase Auth in the app

```ts
import { firebaseAuth } from '@/lib/firebase';
import { signInWithPhoneNumber } from '@react-native-firebase/auth';

const sendOtp = async (phone: string) => {
  const confirmation = await signInWithPhoneNumber(firebaseAuth(), phone);
  return confirmation;
};

const verifyOtp = async (
  confirmation: Awaited<ReturnType<typeof signInWithPhoneNumber>>,
  code: string,
) => {
  const credential = await confirmation.confirm(code);
  return credential?.user ?? null;
};
```

Auto-init: with `GoogleService-Info.plist` present in the iOS bundle and `google-services.json` in `android/app/`, `@react-native-firebase` initializes the default app on first import. The `ensureFirebaseInitialized` helper in `src/lib/firebase.ts` is only needed if you ever want to override config at runtime (rare).

## Common errors

### Build error: "FirebaseAuth depends upon FirebaseAuthInterop ... which do not define modules"

**Fix:** the `use_modular_headers!` line in `ios/Podfile` is missing. Confirm it's the first line inside `target 'Piqlo' do`. Then `cd ios && rm -rf Pods Podfile.lock && pod install --repo-update`.

### Build error: 19+ errors compiling RNFBApp

**Fix:** you're on an old `@react-native-firebase` version (22.x or earlier) that doesn't support RN 0.85's New Architecture. Confirm `package.json` has `@react-native-firebase/app: ^24.0.0`. Then `rm -rf node_modules package-lock.json && npm install && cd ios && rm -rf Pods Podfile.lock && pod install --repo-update`.

### Runtime: "No Firebase App '[DEFAULT]' has been created"

**Fix:** `GoogleService-Info.plist` (iOS) or `google-services.json` (Android) is missing or not bundled with the app target. Re-do step 2 / step 3 above.

### Phone auth reCAPTCHA loop on Android

**Fix:** SHA-1 fingerprint not registered in Firebase Console for the Android app. Run `cd android && ./gradlew signingReport`, copy the debug SHA-1, paste it into Firebase Console -> Project settings -> Your apps -> Android app -> Add fingerprint.

## Next steps

When wiring `OTPVerifyScreen` to real Firebase auth, replace the `setTimeout` mock in `src/screens/auth/OTPVerify/OTPVerify.tsx` with a real call via `signInWithPhoneNumber(firebaseAuth(), phone)` and persist the resulting Firebase ID token to MMKV via the auth store.
