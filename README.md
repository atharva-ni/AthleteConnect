# AthleteConnect

A React Native app for athletes. New users take a fitness test to unlock the app, then see their progress, a leaderboard and
upcoming openings such as camps and trials.

**Status:** interface prototype. The camera-based fitness test is a placeholder, and the progress, leaderboard and openings use
sample data.

## Screens

| Screen | Purpose |
|---|---|
| Intro | Explains the eligibility test and what it needs |
| Fitness test | Placeholder for the camera assessment |
| Result | Pass or fail, with a 7-day wait before a retry |
| Home | Progress, tests, leaderboard and openings |

The result is stored on the device, so the app opens on the right screen next time.

## Tech stack

React Native 0.81, TypeScript, React Navigation, AsyncStorage

## Getting started

Requires Node.js 20 or later and the [React Native environment](https://reactnative.dev/docs/set-up-your-environment) for Android or iOS.

```bash
git clone https://github.com/atharva-ni/athlete-connect.git
cd athlete-connect
npm install
npm start            # terminal 1
npm run android      # terminal 2
```

On iOS, run `bundle install` and `bundle exec pod install` in `ios/` first, then `npm run ios`.

## Project structure

```text
App.tsx              navigation and eligibility check
src/screens/         app screens
android/, ios/       native projects
```
