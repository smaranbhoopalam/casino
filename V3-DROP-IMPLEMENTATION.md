# FEST CASINO — Drop Suite Update

This update keeps the verified V2 casino foundation, Bouncer, Hostile Takeover and mascot provider, and adds the remaining front-end drop experiences.

## Added
- Drop 1: Global action commentator for clicks, scroll, input, image hover, copy, resize and reaching the footer. It rotates two lines per action, rate-limits comments to one per two seconds and fades them after three seconds. Added the three-dodge Runaway Button; keyboard activation remains available.
- Drop 2: Expanded mascot moods (HAPPY, BORED, MISSED YOU, ANNOYED, SCARED, SAD, EXCITED, NEUTRAL and SMUG), idle detection, tab-away/return detection, mood label and CSS 3D/perspective treatments.
- Drop 3: Six-question Interview Showdown with three answer styles, confidence and patience meters, ten-second timer, timeout penalty, difficulty selection, witty streak/double damage, Counter-Question, hired/rejected endings, rematch and local win/loss record.
- Drop 4: Global CSS theme treatment for 1999, 2010, 2077 and NOW, including backgrounds, surfaces, typography, buttons, borders, marquee, mascot appearance and shared components. The original content remains in place.
- Drop 5: Feedback Ledger with Roman numeral star conversion, Unix-second timestamps displayed in IST, Base64 profile URL decoding, newest-first ordering, average-rating bar and rating-based mascot mood. One backwards mock comment is reversed before display.
- Drop 8: Roast My Form with seven validation cases, individual roast/help messages, SMUG mood on errors and success feedback.

## Important data note
The screenshots provided the Drop 5 transformation requirements but the tiny encoded review payloads were not legible enough to transcribe reliably. The Ledger currently uses clearly illustrative mock review records to demonstrate the transformations. Replace `reviews` in `src/components/sections/ChallengeSuite.tsx` with the exact supplied challenge payload before final judging if the organisers expect exact records.

## Existing features retained
- V1 casino landing page, game selection, live tables, leaderboard and responsive layout.
- Drop 7 Bouncer and Drop 6 Hostile Takeover from V2.
- Mock-only chip balance and no real-money gambling.

## Not included
Supabase, real authentication, persistent wallet transactions, multiplayer game engines, admin/dealer dashboards and production payment infrastructure remain out of scope for this front-end drop pass.
