This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.


<!-- our shesheild project -->
# SheShield - Women's Safety App

## Project Description

SheShield is an AI-powered women's safety and justice support platform designed to provide immediate assistance and support in emergency situations. The app features a prominent SOS button, AI chatbot guidance, anonymous reporting capabilities, and access to essential support services including medical help, legal aid, and psychological counseling.

## Style Guide

### Brand Colors
- Primary: #FF4081 (Pink - Empowerment & Confidence)
- Secondary: #7C4DFF (Purple - Trust & Support)
- Accent: #FF5252 (Red - Urgency & Action)
- Background: #FFFFFF (White)
- Surface: #F5F5F5 (Light Gray)
- Text: #333333 (Dark Gray)
- Text Secondary: #666666 (Medium Gray)

### Theme and Color Scheme
The design system for SheShield is crafted to balance empowerment, trust, and immediate accessibility. The color palette combines strong, confident colors with a sense of safety and support. Pink and purple tones symbolize femininity and strength, while maintaining a professional and serious approach to personal safety.

### Spacing
- Border Radius: rounded-xl
- Padding: p-4
- Margin: m-3

### Typography
- Primary Font: System default (clean, readable)
- Font Weights: Regular, Medium, Bold
- Text Sizes: Standard mobile hierarchy

## Features

### Core Features
1. *SOS Button*: One-tap emergency alert system that sends instant notifications to trusted contacts and authorities
2. *AI Chatbot (SheBot)*: 24/7 AI-powered guidance for safety tips and step-by-step assistance
3. *Anonymous Reporting*: Secure incident reporting without revealing identity
4. *Support Hub*: One-stop access to medical help, legal aid, and psychological counseling
5. *Evidence Locker*: Secure, encrypted storage for photos, audio, and text evidence
6. *Safehouse Finder*: Locate nearby verified safe houses or shelters

### UI/UX Features
- Clean, intuitive interface designed for users under stress
- Multilingual support capabilities
- Accessibility-first design principles
- Offline emergency SMS functionality
- Real-time location tracking with continuous updates

## Technologies Used
- React Native for cross-platform mobile development
- NativeWind for styling (Tailwind CSS for React Native)
- Lucide React Native for icons
- Expo for development environment

## Installation Instructions

1. Clone the repository: