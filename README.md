# Easy App - Unit Converter

A simple and elegant React Native application for converting units, built with Expo.

## Features
- **Live Conversion**: Instantly converts values as you type.
- **Supported Units**:
  - Meters ↔ Feet
  - Celsius ↔ Fahrenheit
- **Input Validation**: Ensures only valid numeric input is accepted.
- **Premium UI**: Clean, modern interface with responsive design.

## Prerequisites
- Node.js (LTS version recommended)
- npm or yarn

## Dependencies
This project relies on the following key dependencies:
- **Expo**: `~54.0.25`
- **React Native**: `0.81.5`
- **React**: `19.1.0`
- **@react-native-picker/picker**: `^2.11.4`

## Installation

1. Navigate to the project directory:
   ```bash
   cd easy-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the App

Start the development server:

```bash
npx expo start
```

Once the server is running, you can:
- **Android**: Press `a` to run on an Android Emulator or connected device.
- **iOS**: Press `i` to run on an iOS Simulator (macOS only).
- **Web**: Press `w` to run in a web browser.
- **Physical Device**: Scan the QR code with the Expo Go app (Android) or Camera app (iOS).

## Project Structure

```
/easy-app
  /src
    /components
      ConverterForm.js  # Main conversion logic and UI
    /screens
      Home.js           # Home screen layout
  App.js                # Entry point
```
