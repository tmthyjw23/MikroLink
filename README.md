# MikroLink Mobile App

MikroLink is a React Native + Expo Router application that provides an animated login experience and a tabbed interface for the main product flows (Home, Routes, Chat, Profile). The project targets Android, iOS, and web from a single codebase.

## Tech Stack

- **Expo 54 / React Native 0.81** with the **new architecture** enabled
- **Expo Router 6** for file-based navigation
- **NativeWind 4** (Tailwind classes via `nativewind/babel`)
- **React Native Reanimated 4** for UI animations
- **Floating custom bottom tab bar** with lucide-react-native icons

## Project Structure

```
app/
 ├─ _layout.tsx          # Root stack (index, login, tabs)
 ├─ index.tsx            # Initial route (redirects to /login)
 ├─ login.tsx            # Animated login screen
 └─ (tabs)/              # Tab navigator and tab screens
components/
 ├─ AnimatedButton.tsx
 └─ FloatingTabBar.tsx
assets/images/           # Icons, splash, branding
babel.config.js          # Expo + NativeWind + Reanimated config
tailwind.config.js       # Design tokens for NativeWind
```

## Prerequisites

- Node.js 18+
- npm 9+ (or your preferred package manager)
- Expo CLI (`npm i -g expo` optional but convenient)
- For Android builds: Android Studio + SDK; for iOS builds: Xcode (macOS)

## Installation

```bash
npm install
```

## Running the App

```bash
npm start            # Launch Expo dev server (choose platform from menu)
npm run android      # Build & install on connected Android device/emulator
npm run ios          # Build for iOS simulator (macOS only)
npm run web          # Run in the browser
```

When the bundler boots you’ll see a QR code/URL for Expo Go, emulators, or the browser. The root stack mounts `index` which immediately redirects to `/login`, so you’ll land on the login screen first. Successful login (currently mocked) routes to `/(tabs)/home`.

## Environment & Configuration

- App metadata and Expo config live in `app.json`. Android package name: `com.tmthyjw.MikroLink`.
- Splash screen assets: `assets/images/splash-icon.png`.
- The project enables Expo experiments for typed routes and React Compiler (`app.json > experiments`).
- Babel presets: `babel-preset-expo` + `nativewind/babel`. Reanimated plugin must stay last in the `plugins` array.

## Known Behaviors / Troubleshooting

- **Navigation before mount error**: Make sure the root layout renders a navigator on the first paint. Our `app/index.tsx` uses `<Redirect href="/login" />` instead of calling `router.replace` inside an effect to avoid this issue.
- **NativeWind styles**: Tailwind classes are transformed at build time; ensure the Babel preset remains configured.
- **Reanimated**: Requires the Babel plugin and `react-native-reanimated/plugin` to be last. Remember to `expo prebuild` after changing native modules.

## Testing & Code Quality

- Type checking: `tsc --noEmit`
- Linting: `npm run lint` (uses `eslint-config-expo`)

## Resetting / Cleaning

If you ever need to revert to a blank Expo Router skeleton, run:

```bash
npm run reset-project
```

This moves the current app into `app-example/` and recreates an empty `app/` folder.

---

Feel free to adjust branding, add API integration, or extend the tab screens. See the Expo docs if you need help deploying OTA updates, configuring EAS builds, or adding native modules.
