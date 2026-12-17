# CyberFit Interval Deck · launch brief

**For:** People who want to run a custom work/rest workout without signing into a fitness app. This is a timer, not a training plan, wellness claim, or sensor.

**Repeatable demo:** `npm ci && npm run web`, dashboard → **Open Interval Deck** → **Load 13-second demo** → start → pause during work or rest → resume → review the end → save the 9 active seconds. Recent Logs shows an interval session. Reload to see that the saved entry persists. Screenshots should show demo values, not data from a real exerciser.

**LinkedIn draft:** I built a tiny interval timer because I wanted work/rest rounds without an account, a sensor or invented calorie counts. Choose your own rhythm, pause whenever you like, and save only the time you were active. The 13-second demo is for trying the interface, not a workout recommendation. The browser build is what I tested; Android and iOS still need device QA.

**X draft:** Work. Rest. Repeat. CyberFit Interval Deck is a local timer that saves active time without an account or wearable. Try the 13-second demo; watch the recap count 9 seconds of work, not the full 13.

**Validation:** Have three people set up a routine they already know, then tell you whether they can pause between rounds and understand the recap without a tutorial. Measure completion and ask if they use it again. Treat monetization as unproven.

**Before a broader launch:** Confirm the scope of historical tracked logs and asset rights, then share either a reviewed browser build or the code. Do not claim Android/iOS, paid demand, or hosted availability.

## Workout checkpoint

On the browser build an unfinished interval writes completed elapsed time to the current tab's session storage. Reload to recover it **paused** so time away is never counted. Resume, discard or finish it explicitly. A saved session uses the normal local history, separately from the temporary checkpoint. Do not count closing the tab, other devices, or native Expo targets as tested recovery. Use `npx expo export --platform web` then `python tests/interval-recovery.py` with Playwright/Chromium for the local static-web check. The full `dist/` is not cleared for public Pages upload pending the tracked-log and media review.
