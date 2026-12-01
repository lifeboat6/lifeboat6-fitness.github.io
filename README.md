# Operational Athlete 3.0 — Full Program + Retro Special Ops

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
- All ten supplied Retro Special Ops avatar images; XP plus qualifying-week promotions; unlockable themes, profile titles and insignia; achievement badges; weekly debriefs, streaks, motivational messages, promotion animations and Veteran legacy tiers.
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

Only one heavy primer set is prescribed per Breacher pairing, followed by its power sets. Stop power work when speed drops. The app permits a partial workout after explicit confirmation and labels it in History. Completed partial sessions count toward attendance and earn half career credit when work was actually recorded; they do not prove that every prescribed rep was completed. Progression requires your explicit confirmation that the lift's prescribed block reps were completed.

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

Files: `index.html`, `style.css`, `app.js`, `program.js`, `career.js`, `startup.js`, `avatars/`, `sw.js`, `manifest.webmanifest`, and icons. No install/build command. Serve the directory over HTTPS (localhost works for development). Update the cache name in `sw.js` when changing assets. The app has no external runtime dependencies.


## Upgrading your GitHub Pages app

1. Export a JSON backup from your existing app before uploading this update.
2. Extract the ZIP and upload every file plus the entire `avatars` folder into the SAME GitHub repository root. Replace matching files. Do not upload the ZIP itself or nest everything in an additional folder.
3. Keep the same GitHub Pages URL. Wait for deployment, open it online, close and reopen the Home Screen app or reload until you see the **Operator** tab. Settings now shows version 3.2.0.
4. Existing full-program logs, dates, maxes and drafts are retained through the same storage key. A backup from the separate Retro build also retains its career preferences and debriefs; missing full-program dates are created from the existing start date. Import replaces current data, so choose the backup with the workout history you intend to retain; it does not combine two independent histories.
5. Do not clear website data to update. All ten avatars and the career script are included in the offline cache.

## Career rules carried over from the supplied Retro build

- Up to 600 XP for scheduled adherence each Monday–Sunday week; +100 for a qualifying week; +50 for following recovery; +50 for a completed weekly debrief. Maximum 800 XP/week.
- Qualifying weeks require at least 80% weighted adherence and participation in strength and aerobic work, plus every other prescribed category. The week must be finished (or all its scheduled sessions resolved).
- Strength, power and testing count as strength; conditioning and easy aerobic sessions count as aerobic. Testing-only weeks and the final conditioning-only Vertex week can earn XP but cannot qualify under that rule. Do not add unnecessary sessions just to earn rewards.
- Full actual reps earn full credit; some actual work earns half. A completed appropriate modified prescription can earn full credit when explicitly selected. Strength credit uses minimum prescribed sets, not optional extra sets, and snapshots target reps for newly completed logs. Testing requires written results. Timed conditioning uses actual duration; untimed conditioning uses recorded duration/results.
- Unscheduled extras have no career XP. Custom sessions can be marked planned and assigned strength, aerobic or mobility categories when scheduled on or before the workout date.
- The original ten rank thresholds are unchanged: Civilian through Veteran, ending at 28,600 XP and 52 qualifying weeks. One Activation cycle does not unlock everything. Continue with planned custom sessions after Vertex; resetting deletes history and career progress.
- Themes and titles are selected from unlocked options in Operator → Armory. Achievements and insignia are displayed on the profile. Weekly debriefs record recovery and your review. Veteran legacy tiers continue through Bronze, Silver, Gold, Onyx and Legendary.
- Historical edits recalculate XP, ranks and unlock eligibility. The earlier full-program app's simple 100-XP-per-session placeholder is replaced by this system, so its displayed rank may change. Existing Retro career settings remain compatible; actual results determine the recalculated rank.

Merge validation: all 182 calendar days retained; credits checked across Base, Armor, both Operator blocks, deload and Breacher; partial/modified/skipped credit, XP cap, old backup migration and cosmetic preferences tested. Browser checks confirmed all ten avatar images load, the Operator screen and Vertex workouts render, and execution-status controls save. Offline asset coverage was checked; physical iPhone/offline/locked-screen operation remains unverified.

## Animated operators — version 3.2.0
Selected effects: breathing A (4.2-second cycle, 3.5% vertical expansion, no sway), rank B (pulsing halo and six rising sparks at every rank), promotion C (growing reveal, glowing frame, promotion banner). The original PNG portraits are animated as a whole. Ladder thumbnails remain still.

Operator includes a Preview promotion animation button. This shows the next rank's artwork without awarding XP, changing your rank, unlocking cosmetics, or consuming your next promotion notification.

Animations pause when hidden and honor iPhone Reduce Motion. Export a backup, replace all extracted files in the same GitHub repository, and confirm Settings shows 3.2.0 after deployment and online refresh. Do not clear website data. Progression regression tests pass; browser/iPhone visual verification remains pending.

## Workout flow — 3.3.0
Start workout begins a separate elapsed-time clock. Pause/resume excludes breaks you explicitly pause; ordinary rests remain included. Only one workout clock runs at a time. Save & exit pauses it. Timestamp-based timing survives refresh and backgrounding; no background process is required. Reviewing a log does not start a clock. Existing drafts start at zero rather than counting days since they were opened.

Completing a workout saves the measured time, fills blank duration from the clock, and preserves manually entered actual minutes. The animated after-action report shows recorded totals, actual career XP difference (including weekly bonuses), updated rank/progress and newly earned badges, titles, themes and insignia. Re-saving unchanged logs awards no duplicate XP. A promotion follows the summary when earned. Reduced Motion disables entrance animations.
