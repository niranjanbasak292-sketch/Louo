
# Ludo Royale: Android Deployment Roadmap

## 1. Technical Implementation
- [ ] **Multiplayer**: Replace local state with Socket.io or Firebase Realtime Database.
- [ ] **Monetization**: Integrate Capacitor-AdMob plugin for real Android ads.
- [ ] **Native Bridge**: Use Capacitor or Cordova to wrap this React app for APK/AAB generation.

## 2. Play Store Readiness Checklist
- [ ] **Package Name**: `com.pixelgames.ludoroyale` (unique, lowercase).
- [ ] **App Icon**: 512x512px PNG with transparent background.
- [ ] **Feature Graphic**: 1024x500px JPG or PNG.
- [ ] **Privacy Policy**: Host a policy document URL (mandatory for Play Store).
- [ ] **Target SDK**: Ensure `targetSdkVersion` is at least 34 (Android 14).
- [ ] **Data Safety**: Disclose all data collection (Firebase Analytics, etc.).

## 3. Monetization Setup (AdMob)
1. Register app in AdMob Console.
2. Create Banner Unit ID (Bottom of dashboard).
3. Create Interstitial Unit ID (Trigger after game finish).
4. Create Rewarded Unit ID (Trigger for "Get More Coins").

## 4. Logic Optimization
- [ ] Implement collision logic (killing opponent pawns).
- [ ] Implement "6 gives another turn" logic (partially done).
- [ ] Implement "Kill gives another turn" logic.
- [ ] Add sound effects for dice roll and pawn movement.
