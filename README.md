# CyberFit

A local workout timer in Expo. Choose a preset or open a free session, pause for breaks, then save or discard the measured time. Dashboard history and profile totals use the latest 30 saved sessions. No account, wearables, biometrics or AI required.

Use Node 22 and run `npm ci`, then `npm run web` or `npm start`. For a static web build, use `npx expo export --platform web`. Check types with `npx tsc --noEmit`.

Try starting a workout, pausing, waiting and resuming. The recap excludes paused time. Save it, reload and check the profile. Discarding a second workout must not change totals. Search the library for “core” or clear local history with confirmation.

Saved sessions use local AsyncStorage, not encrypted storage or cloud backup. Only the completed sessions you save are recorded. Reloading an active timer discards it. Library cover art requires network access. Android and iOS need separate device QA.
