# Operational Athlete 2.0

An offline-first, iPhone-friendly workout tracker. This is a progressive web app (PWA), not a signed native iOS app. No build step or JavaScript dependencies are required.

## Start using it

1. Extract this ZIP. Upload its contents to an HTTPS static website host, with `index.html` at the website root. Keep the files together. This download is source ready to host; no live website has been deployed for you.
2. Open the hosted URL in Safari on iPhone while online. Reload once. Settings reports whether the offline cache is active.
3. Use Safari's Share menu to Add to Home Screen, then launch from the new icon. Open once online and test again in airplane mode.
4. In Settings, choose your Base Building start date, enter programming maxes in pounds, bodyweight and pull-up max reps. Blank maxes remain blank: the app does not invent starting weights.
5. Open the next session, record actual reps and weights, and use the rest buttons. Save a draft to return later or complete the workout when finished.
6. Export a JSON backup regularly from Settings. Keep it somewhere separate from the website. Restore it before changing hosting URLs or browsers.

## Included features

- A 26-calendar-week Activation schedule with Base Building, testing, Armor, Operator Blue, deload, Operator Black, testing and Vertex/Breacher sessions.
- Set-by-set actual weight and rep logging, RPE, notes, results and duration; automatic draft saving.
- Strength graphs for individual lifts, best estimated 1RM, accessible chart data and session history. Epley estimates use 2–12 reps; singles use actual load. Only recorded structured lifting sets feed graphs. Free-text extra sets and test results do not.
- Rest countdowns that follow you between screens, with pause/resume and best-effort sound/vibration. Strength rests are 2–5 minutes or longer, SE rests 60–90 seconds between movements and 2–5 minutes between circuits, power rests 3–5 minutes or longer, primer recovery 5–7 minutes.
- Calculated loads rounded to 2.5 lb, a 1RM calculator, weighted pull-up calculations and explicit block progression controls. Weighted pull-up programming max includes bodyweight; entered set loads are added weight. Graph estimates for weighted pull-ups include bodyweight at logging.
- Weekly adherence, phase completion, rescheduling, pause/resume, extra custom sessions and editable conditioning instructions.
- Retro avatar milestone names and palette changes, with 100 XP per completed training session and a rank every 15 sessions. These are cosmetic milestones, not fitness qualifications.
- Local data storage, JSON export/import and migration of existing v1 Base Building logs.

## Schedule and interpretation

| Calendar weeks | Block |
|---|---|
| 1–4 | Base Building |
| 5 | Strength testing |
| 6–8 | Armor |
| 9–14 | Operator Blue, including peak week |
| 15 | Deload |
| 16–21 | Operator Black, including peak week |
| 22 | Power lift testing |
| 23–26 | Vertex, using Breacher power sessions |

The calendar includes testing and an inserted Operator deload, giving 26 weeks. Verify the calendar against your own book: the supplied overview and detailed block numbering differ. Training descriptions are condensed execution notes, not a replacement for the source.

The remaining incomplete conditioning entries—Trail Run, Afterburner, HIC 37 and HIC 39—are editable placeholders. Add your own verified instructions in the session's Edit / add instructions control. No additional source uploads are needed to use the rest of the app.

Peak sessions offer PEAK, AMSAP and AMRAP. The first set is 1×3 at 85%; record extra sets in Results. To skip peaking, use a custom session for the previous week-3 cluster as described on the peak screen. Extra sets recorded only in text are not graphed.

Only one heavy primer set is prescribed per Breacher pairing, followed by its power sets. Stop power work when speed drops. The app permits a partial workout after explicit confirmation and labels it in History. Completed partial sessions count toward attendance and avatar milestones; they do not prove that every prescribed rep was completed. Progression requires your explicit confirmation that the lift's prescribed block reps were completed.

Programming maxes remain separate from estimated records and peak PRs. Increase each deliberately after a successful block; hold the same max when reps are incomplete. The progression panel does not automatically infer readiness from attendance. Changing a max recalculates displayed targets, while recorded actuals stay saved.

## Data, updates and limitations

- Data stays in this browser's storage on this website origin; no account, backend or cloud sync is included. Host providers may keep their own access logs.
- Clearing website data, changing URLs or device/browser storage eviction may remove access to logs. Backups are unencrypted JSON files.
- To update an existing installation, export a backup first and replace the hosted app files at the SAME URL. Reopen/reload to activate the new service worker. The app retains its v1 storage key to preserve existing logs. Restore a backup if needed.
- Timers retain their deadline across navigation and reloads. iOS can suspend web apps in the background or while locked; sounds are not guaranteed native alarms. Keep the app visible when an audible rest cue matters.
- There is no Apple Health/Watch integration, automatic heart-rate capture, native push notification, or automatic background workout detection.
- Strength weights are in pounds. Distance units can be switched between miles and kilometers in Settings, converting existing distance logs.
- This package contains no sample workout history. Browser QA used isolated preview data.

## Validation and development

Tested JavaScript syntax, 182 unique calendar days, phase session counts, peak/deload placement, barbell and weighted pull-up calculations, rendering of all session types, and old-backup date migration. Browser smoke checks covered navigation, weight/rep entry, timer display, workout completion and strength chart rendering. Physical iPhone installation, locked-screen audio and offline behavior still require device verification.

Files: `index.html`, `style.css`, `app.js`, `program.js`, `startup.js`, `sw.js`, `manifest.webmanifest`, and icons. No install/build command. Serve the directory over HTTPS (localhost works for development). Update the cache name in `sw.js` when changing assets. The app has no external runtime dependencies.
