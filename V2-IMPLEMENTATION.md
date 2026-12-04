# FEST CASINO V2 — Experience layer

## Included

- Drop 7: entry gate with a platform-specific riddle, three rotating rejection lines, and a 15-second lockout after every three incorrect answers.
- Global mascot: reusable mascot rendering with HAPPY, SCARED, SAD, and EXCITED moods.
- Drop 6: a one-time random takeover 30–60 seconds after the visitor clears the gate; an approximately five-second destructive animation; rival brand THE HOUSE; trapped mascot; hidden chip interaction; secret rescue code; and a five-second reverse restoration.
- Global theme selector: NOW, 1999, 2010, and 2077.
- Experience content and timing values are centralized in `src/data/experience.ts`.

## Important implementation details

- All account, wallet, table and game data remain mock-only.
- The bouncer is a client-side experience gate, not authentication or an authorization boundary.
- The takeover triggers once per page session after successful entry. Refreshing the page starts a new session and the gate appears again.
- Rescue flow: select **Inspect the chip**, then enter `FEST`.
- Themes are presentation-only and do not change game logic.
- Reduced-motion preferences are respected for the destruction animation.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.
