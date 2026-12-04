"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { bouncerRiddle, takeover } from "@/data/experience";

export type MascotMood = "happy" | "scared" | "sad" | "excited" | "bored" | "missed-you" | "annoyed" | "neutral" | "smug";
export type CasinoTheme = "now" | "1999" | "2010" | "2077";
type EventStage = "idle" | "attacking" | "taken-over" | "rescuing";

interface ExperienceContextValue {
  unlocked: boolean;
  mood: MascotMood;
  setMood: (mood: MascotMood) => void;
  theme: CasinoTheme;
  setTheme: (theme: CasinoTheme) => void;
  eventStage: EventStage;
  rescue: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [theme, setTheme] = useState<CasinoTheme>("now");
  const [eventStage, setEventStage] = useState<EventStage>("idle");
  const triggered = useRef(false);
  const eventTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stageTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rescueTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!unlocked || eventStage !== "idle" || triggered.current) return;
    const delay = takeover.attackDelayMinimumMs + Math.floor(Math.random() * (takeover.attackDelayMaximumMs - takeover.attackDelayMinimumMs + 1));
    eventTimer.current = setTimeout(() => {
      triggered.current = true;
      setMood("scared");
      setEventStage("attacking");
      document.body.classList.add("hostile-takeover");
      stageTimer.current = setTimeout(() => setEventStage("taken-over"), takeover.destructionDurationMs);
    }, delay);
    return () => { if (eventTimer.current) clearTimeout(eventTimer.current); };
  }, [unlocked, eventStage]);

  const rescue = useCallback(() => {
    setEventStage("rescuing");
    setMood("excited");
    document.body.classList.add("hostile-rescue");
    rescueTimer.current = setTimeout(() => {
      document.body.classList.remove("hostile-takeover", "hostile-rescue");
      setEventStage("idle");
      setMood("happy");
    }, takeover.rescueDurationMs);
  }, []);

  useEffect(() => () => {
    if (eventTimer.current) clearTimeout(eventTimer.current);
    if (stageTimer.current) clearTimeout(stageTimer.current);
    if (rescueTimer.current) clearTimeout(rescueTimer.current);
    document.body.classList.remove("hostile-takeover", "hostile-rescue");
  }, []);

  const value = useMemo(() => ({ unlocked, mood, setMood, theme, setTheme, eventStage, rescue }), [unlocked, mood, theme, eventStage, rescue]);
  return <ExperienceContext.Provider value={value}><>{children}<ExperienceOverlays onUnlock={() => setUnlocked(true)} /></></ExperienceContext.Provider>;
}

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (!context) throw new Error("useExperience must be used within ExperienceProvider");
  return context;
}

function ExperienceOverlays({ onUnlock }: { onUnlock: () => void }) {
  const { unlocked, mood, theme, setTheme, eventStage, rescue } = useExperience();
  const [answer, setAnswer] = useState("");
  const [wrong, setWrong] = useState(0);
  const [lockout, setLockout] = useState(0);
  const [message, setMessage] = useState("The house has standards. Let's see if you do.");
  const [secretFound, setSecretFound] = useState(false);
  const [secret, setSecret] = useState("");
  const [rescueError, setRescueError] = useState("");
  const [moodOpen, setMoodOpen] = useState(false);

  useEffect(() => {
    if (lockout <= 0) return;
    const timer = setTimeout(() => setLockout((current) => Math.max(0, current - 1)), 1000);
    return () => clearTimeout(timer);
  }, [lockout]);

  const submitAnswer = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (answer.trim().toLowerCase().replace(/[.!?]/g, "") === bouncerRiddle.answer) {
      setMessage("That's the currency. You're cleared for the floor.");
      onUnlock();
      return;
    }
    const next = wrong + 1;
    setWrong(next);
    setAnswer("");
    setMessage(bouncerRiddle.wrongAnswers[(next - 1) % bouncerRiddle.wrongAnswers.length]);
    if (next % 3 === 0) setLockout(15);
  };

  const submitSecret = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (secret.trim().toUpperCase() === takeover.rescueCode) {
      setRescueError("");
      rescue();
    } else {
      setRescueError("The house rejects that code. Try the name on the marquee.");
      setSecret("");
    }
  };

  return <>
    {!unlocked && <div className="bouncer-backdrop" role="dialog" aria-modal="true" aria-labelledby="bouncer-title">
      <div className="bouncer-card">
        <div className="bouncer-topline"><span className="eyebrow"><i /> THE BOUNCER · DROP 07</span><span className="bouncer-stamp">PRIVATE FLOOR</span></div>
        <Mascot mood="happy" large />
        <p className="bouncer-kicker">HALT. NOT SO FAST.</p>
        <h1 id="bouncer-title">A little question<br/><em>before the big night.</em></h1>
        <p className="bouncer-copy">{bouncerRiddle.prompt}</p>
        <p className="bouncer-hint">{bouncerRiddle.hint}</p>
        <form onSubmit={submitAnswer} className="bouncer-form">
          <label htmlFor="bouncer-answer">YOUR ANSWER</label>
          <div className="bouncer-input-row"><input id="bouncer-answer" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Name your currency…" disabled={lockout > 0} autoComplete="off"/><button className="button button-primary" disabled={lockout > 0 || !answer.trim()}>LET ME IN <span>↗</span></button></div>
        </form>
        <div className={`bouncer-message ${lockout ? "is-locked" : ""}`} aria-live="polite">{lockout > 0 ? <>Too many wrong answers. Door reopens in <strong>{lockout}s</strong>.</> : message}</div>
        <div className="bouncer-foot"><span>VIRTUAL CHIPS ONLY</span><span>NO REAL-MONEY GAMBLING</span></div>
      </div>
    </div>}

    {unlocked && <>
      <div className="mascot-dock">
        <button className="mascot-dock-button" onClick={() => setMoodOpen((open) => !open)} aria-label="Open casino mascot">
          <Mascot mood={mood}/><span className="mascot-dock-label">HOUSE MASCOT · {mood.toUpperCase().replace("-", " ")}</span>
        </button>
        {moodOpen && <div className="mascot-dock-popover"><strong>{mood === "happy" ? "Good to see you." : mood === "scared" ? "Something's wrong…" : mood === "sad" ? "Don't leave me here." : mood === "bored" ? "Entertain me, please." : mood === "missed-you" ? "I missed you!" : mood === "annoyed" ? "Do NOT test my patience." : mood === "smug" ? "I told you so." : mood === "neutral" ? "All is well." : "You saved the night!"}</strong><p>Your casino companion. More personality coming soon.</p></div>}
      </div>
      <div className="theme-switcher" aria-label="Casino theme selector"><span>THEME</span><select value={theme} onChange={(event) => setTheme(event.target.value as CasinoTheme)} aria-label="Choose casino theme"><option value="now">NOW</option><option value="1999">1999</option><option value="2010">2010</option><option value="2077">2077</option></select></div>
    </>}

    {(eventStage === "attacking" || eventStage === "taken-over" || eventStage === "rescuing") && <div className={`takeover-overlay ${eventStage === "rescuing" ? "takeover-rescuing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="takeover-title">
      <div className="takeover-panel">
        <div className="takeover-brand"><span className="rival-mark">H</span><span><strong>{takeover.rivalName}</strong><small>{takeover.rivalTagline}</small></span><div className="rival-mascot" aria-label="The House rival mascot"><i/><b>♠</b></div><b>UNAUTHORIZED OVERRIDE</b></div>
        {eventStage === "attacking" ? <><p className="takeover-kicker">SECURITY BREACH DETECTED</p><h2 id="takeover-title">Your night.<br/><em>Our rules.</em></h2><p className="takeover-copy">FEST CASINO has been acquired. Please remain calm while we improve your taste.</p><div className="takeover-progress"><i/></div><small className="takeover-status">REWRITING THE FLOOR…</small></> : eventStage === "rescuing" ? <><p className="takeover-kicker">COUNTER-ATTACK ACCEPTED</p><h2 id="takeover-title">Taking our<br/><em>night back.</em></h2><p className="takeover-copy">Restoring the tables. Reversing the damage. Bringing our friend home.</p></> : <>
          <p className="takeover-kicker">A MESSAGE FROM YOUR NEW OWNERS</p><h2 id="takeover-title">{takeover.mascotTaunt.split(" ")[0]} <em>{takeover.mascotTaunt.split(" ").slice(1).join(" ")}</em></h2><p className="takeover-copy">{takeover.taunt}</p>
          <div className="mascot-prison"><div className="cage-bars"/><Mascot mood="scared" large/><div className="mascot-plea">“Psst… there's a way out. Help me!”</div></div>
          {!secretFound ? <button className="secret-chip" onClick={() => setSecretFound(true)} aria-label="Inspect the suspicious casino chip">✦ <span>INSPECT THE CHIP</span> ✦</button> : <form className="rescue-form" onSubmit={submitSecret}><label htmlFor="rescue-code">THE CHIP REVEALS A SECRET CODE</label><div><input id="rescue-code" value={secret} onChange={(event) => setSecret(event.target.value)} placeholder="Type the casino's name…" autoComplete="off"/><button className="button button-primary">FREE THE MASCOT ↗</button></div>{rescueError && <p role="alert">{rescueError}</p>}</form>}
        </>}
      </div>
    </div>}
  </>;
}

function Mascot({ mood, large = false }: { mood: MascotMood; large?: boolean }) {
  const faces: Record<MascotMood, string> = { happy: "⌣", scared: "O", sad: "︵", excited: "✦", bored: "－", "missed-you": "♡", annoyed: "⌢", neutral: "·", smug: "♜" };
  return <div className={`mascot-character mood-${mood} ${large ? "mascot-large" : ""}`} aria-label={`Mascot mood: ${mood}`} role="img"><div className="mascot-hat"><i/></div><div className="mascot-head"><span className="mascot-eye"/><span className="mascot-eye"/><b>{faces[mood]}</b></div><div className="mascot-bow">✦</div></div>;
}
