# Piqlo v2 — Native Scaffold Verification Report

## Generation method

Native folders (`ios/`, `android/`) regenerated via official CLI on RN 0.85.2.

```bash
cd /tmp && rm -rf rn-scratch && mkdir rn-scratch && cd rn-scratch
nohup npx --yes @react-native-community/cli@latest init PiqloTemp \
  --version 0.85.2 \
  --skip-install \
  --skip-git-init \
  --pm npm > /tmp/rn-init.log 2>&1
# Then cp -Rf /tmp/rn-scratch/PiqloTemp/. /Users/vicky/dev/Piqlo_v2/Piqlo/
```

CLI version used: `@react-native-community/cli@20.1.3` (latest at time of scaffold).
Template version: `@react-native-community/template@0.85.2` (matches RN core).
React Native: `0.85.2`.
React: `19.2.3`.

## Renames applied

| From | To | Scope |
|---|---|---|
| `PiqloTemp` (file/folder/contents) | `Piqlo` | Universal |
| `piqlotemp` (file/folder/contents) | `piqlo` | Universal |
| `com.piqlotemp` -> intermediate `com.piqlo` -> | `in.piqlo` | iOS bundle id, Android namespace + applicationId, Kotlin package, source folder path |

Kotlin source files declare the package with backticks because `in` is a Kotlin reserved keyword:

```kotlin
package `in`.piqlo
```

The Java source folder structure was moved from `android/app/src/main/java/com/piqlo/` to `android/app/src/main/java/in/piqlo/` to match the namespace.

## Verification grep results

```
grep -r "PiqloTemp\|piqlotemp" ios android   ->   0 matches  (PASS)
grep -r "com\.piqlo"           ios android   ->   0 matches  (PASS)
grep -ri "HelloWorld\|helloworld" ios android ->  0 matches  (PASS, baseline)
```

`in.piqlo` is now present in:
- `android/app/build.gradle` namespace and applicationId
- `android/app/src/main/java/in/piqlo/MainActivity.kt` package declaration
- `android/app/src/main/java/in/piqlo/MainApplication.kt` package declaration

## Files NOT hand-written

Per the hard requirement, every file under `ios/` and `android/` originated from the CLI template output. The following were regenerated, not authored:

- `ios/Piqlo/AppDelegate.swift`
- `ios/Piqlo/Info.plist`
- `ios/Piqlo/PrivacyInfo.xcprivacy`
- `ios/Piqlo/LaunchScreen.storyboard`
- `ios/Piqlo/Images.xcassets/*`
- `ios/Piqlo.xcodeproj/project.pbxproj`
- `ios/Piqlo.xcodeproj/xcshareddata/xcschemes/Piqlo.xcscheme`
- `ios/Podfile`
- `ios/_xcode.env`
- `android/app/build.gradle`
- `android/app/proguard-rules.pro`
- `android/app/debug.keystore`
- `android/app/src/main/AndroidManifest.xml`
- `android/app/src/main/res/**` (mipmap icons, strings, styles)
- `android/app/src/main/java/in/piqlo/MainActivity.kt`
- `android/app/src/main/java/in/piqlo/MainApplication.kt`
- `android/build.gradle`
- `android/gradle.properties`
- `android/gradle/wrapper/*`
- `android/gradlew`, `android/gradlew.bat`
- `android/settings.gradle`
- `Gemfile`

## Customized JS-side files

These root files were authored or customized after copy:

- `package.json` (added the locked stack from `CLAUDE.md`: React Navigation 7, TanStack Query v5, Zustand, MMKV, Reanimated v4, FlashList v2, FastImage, Bottom Sheet, Phosphor, react-hook-form + zod, Razorpay, Firebase Auth, Sentry, Keychain, etc.; added project-specific scripts including `validate`, `pods`, `clean`, `nuke`)

The following CLI-generated root files are kept unchanged for the moment and will be customized only when needed:

- `index.js`
- `metro.config.js`
- `babel.config.js`
- `jest.config.js`
- `App.tsx`
- `tsconfig.json`
- `app.json` (already correctly named "Piqlo")
- `.eslintrc.js`
- `.prettierrc.js`
- `.gitignore`
- `.watchmanconfig`
- `.bundle/config`
- `README.md`

## Pending overlays (TODO before first build)

Per the workflow contract, these app-specific native overlays must be re-applied before first run:

- `react-native-bootsplash` install + native config
- `@react-native-firebase/app` config files (`GoogleService-Info.plist` for iOS, `google-services.json` for Android)
- `@react-native-firebase/auth` install + native config
- `react-native-permissions` Info.plist usage descriptions for Camera, Photos (image picker), Notifications
- Deep-link URL scheme (`piqlo://`) for Razorpay and OAuth flows
- Custom font registration if shipping non-system fonts
- Network security config for `api.piqlo.in`
- Signing-relevant Info.plist keys (NSAppTransportSecurity exceptions if needed)

Each overlay will be applied as a separate, audited step. None are required for the JS-side theme/component work, which can proceed first.

## Next dev steps on the user's Mac

```bash
cd /Users/vicky/dev/Piqlo_v2/Piqlo
npm install
cd ios && bundle install && bundle exec pod install && cd ..
npm run ios     # iOS simulator
npm run android # Android emulator
```

Status: native scaffold ready; JS layer scaffolding starts in `src/`.
