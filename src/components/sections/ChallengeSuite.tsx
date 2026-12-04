"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useExperience } from "@/context/ExperienceContext";

const interviewQuestions = [
  { q: "Why should we hire you instead of the house mascot?", a: ["I bring the house down — in a good way.", "I work well with a team.", "Your mascot looks like it lost a bet."], kind: ["witty", "safe", "cringe"] },
  { q: "Where do you see yourself in five minutes?", a: ["At the top of the leaderboard.", "Growing with the company.", "Hopefully not in this interview."], kind: ["witty", "safe", "cringe"] },
  { q: "A player says the roulette wheel is rigged. What do you do?", a: ["Offer them a seat and let the wheel speak.", "Listen, investigate and explain the rules.", "Tell them the wheel has better odds than this interview."], kind: ["witty", "safe", "cringe"] },
  { q: "What's your greatest strength?", a: ["Turning a bad hand into a good story.", "Consistency and attention to detail.", "I can lose confidence in under ten seconds."], kind: ["witty", "safe", "cringe"] },
  { q: "How would you handle a crowded table?", a: ["Keep the energy high and the queue moving.", "Follow the table capacity and ask for support.", "Pretend the table is fully booked."], kind: ["witty", "safe", "cringe"] },
  { q: "Any questions for us?", a: ["Does the benefits package include unlimited chips?", "What does success look like in this role?", "Can I interview the interviewer?"], kind: ["witty", "safe", "cringe"] },
];
const reviews = [
  { name: "TheCardShark", roman: "V", ts: 1796385600, comment: "A brilliant night, great tables and a lovely atmosphere.", photo64: btoa("https://api.dicebear.com/9.x/initials/svg?seed=CardShark") },
  { name: "ace.in.the.hole", roman: "IV", ts: 1796299200, comment: "Loved the roulette table. The dealer was quick and friendly.", photo64: btoa("https://api.dicebear.com/9.x/initials/svg?seed=Ace") },
  { name: "VelvetDealer", roman: "III", ts: 1796212800, comment: "The games are fun but the queue at the tables could be shorter.", photo64: btoa("https://api.dicebear.com/9.x/initials/svg?seed=Velvet") },
  { name: "midnightowl", roman: "V", ts: 1796126400, comment: "!werc eht htiw kcab gnimoc .sega ni thgin supmac tseB", photo64: btoa("https://api.dicebear.com/9.x/initials/svg?seed=Midnight") },
];
const roman: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5 };
const roastLines = ["That's not an email, that's a cry for help. Try name@example.com.", "A little more detail, please. Give us at least 3 characters.", "That's a novel, not a name. Keep it under 40 characters.", "That email format is doing its own thing. Try name@example.com.", "That phone number needs 10 digits. No magic numbers.", "That number is outside the table limits. Choose between 1 and 100.", "Time travel isn't enabled. Pick today or a future date."];

export function ChallengeSuite() {
  const { setMood } = useExperience();
  const [comment, setComment] = useState("");
  const [tab, setTab] = useState<"interview" | "ledger" | "form">("interview");
  const [confidence, setConfidence] = useState(100);
  const [patience, setPatience] = useState(100);
  const [round, setRound] = useState(0);
  const [questionOrder, setQuestionOrder] = useState([0, 1, 2, 3, 4, 5]);
  const [seconds, setSeconds] = useState(10);
  const [outcome, setOutcome] = useState<"hired" | "rejected" | null>(null);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [streak, setStreak] = useState(0);
  const [doubleDamage, setDoubleDamage] = useState(false);
  const [superMove, setSuperMove] = useState(false);
  const [difficulty, setDifficulty] = useState("normal");
  const [form, setForm] = useState({ name: "", email: "", phone: "", party: "2", date: "" });
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [runaway, setRunaway] = useState(0);
  const [runawayPosition, setRunawayPosition] = useState({ x: 0, y: 0 });
  const activityTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const question = interviewQuestions[questionOrder[round % questionOrder.length]];
  const average = useMemo(() => reviews.reduce((sum, r) => sum + roman[r.roman], 0) / reviews.length, []);

  const say = useCallback((line: string) => { setComment(line); window.setTimeout(() => setComment((current) => current === line ? "" : current), 3000); }, []);

  useEffect(() => {
    const lines: Record<string, string[]> = {
      click: ["A decisive click. I respect that.", "Careful — every click has a story."],
      scroll: ["Looking for the good stuff? Keep going.", "The floor gets better down there."],
      input: ["Searching for your destiny, one keystroke at a time.", "I hope that's your winning strategy."],
      hover: ["Admiring the details? Excellent taste.", "That one caught your eye, didn't it?"],
      copy: ["Taking a souvenir? Make it a good one.", "Imitation is the sincerest form of flattery."],
      resize: ["Making room for a bigger win?", "New dimensions, same good taste."],
      bottom: ["You made it to the bottom. Have a chip.", "The footer says thanks for staying."],
    };
    let last = 0; let actionIndex: Record<string, number> = {};
    const react = (key: string) => { const now = Date.now(); if (now - last < 2000) return; last = now; const list = lines[key]; const idx = actionIndex[key] || 0; actionIndex[key] = idx + 1; say(list[idx % list.length]); };
    const click = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("button,a")) react("click"); };
    const input = () => react("input"); const hover = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("img,[data-mascot-hover]")) react("hover"); };
    const copy = () => react("copy"); const resize = () => react("resize"); const scroll = () => { if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 20) react("bottom"); else react("scroll"); };
    document.addEventListener("click", click); document.addEventListener("input", input); document.addEventListener("mouseover", hover); document.addEventListener("copy", copy); document.addEventListener("dblclick", () => react("click")); window.addEventListener("resize", resize); window.addEventListener("scroll", scroll, { passive: true });
    const resetIdle = () => { if (activityTimer.current) clearTimeout(activityTimer.current); activityTimer.current = setTimeout(() => { setMood("bored"); say("Hello? Entertain me. I can only polish these chips for so long."); }, 15000); };
    ["mousemove", "keydown", "scroll"].forEach((event) => window.addEventListener(event, resetIdle, { passive: true })); resetIdle();
    const visibility = () => { if (document.visibilityState === "hidden") { sessionStorage.setItem("fest-away", "1"); } else if (sessionStorage.getItem("fest-away")) { sessionStorage.removeItem("fest-away"); setMood("missed-you"); say("You came back! I was beginning to think you'd found another casino."); } };
    document.addEventListener("visibilitychange", visibility);
    return () => { document.removeEventListener("click", click); document.removeEventListener("input", input); document.removeEventListener("mouseover", hover); document.removeEventListener("copy", copy); window.removeEventListener("resize", resize); window.removeEventListener("scroll", scroll); document.removeEventListener("visibilitychange", visibility); ["mousemove", "keydown", "scroll"].forEach((event) => window.removeEventListener(event, resetIdle)); if (activityTimer.current) clearTimeout(activityTimer.current); };
  }, [say, setMood]);

  useEffect(() => { try { const saved = JSON.parse(localStorage.getItem("fest-interview-record") || "{}"); setWins(Number(saved.wins) || 0); setLosses(Number(saved.losses) || 0); } catch {} }, []);
  useEffect(() => { if (tab === "ledger") setMood(average >= 4 ? "happy" : average >= 3 ? "neutral" : "sad"); }, [tab, average, setMood]);
  useEffect(() => { if (outcome || seconds <= 0) return; const timer = setTimeout(() => setSeconds((s) => s - 1), 1000); return () => clearTimeout(timer); }, [seconds, outcome]);
  useEffect(() => { if (seconds === 0 && !outcome) { setConfidence((v) => Math.max(0, v - (difficulty === "hard" ? 20 : 15))); setStreak(0); say("Silence? The interviewer is not impressed."); setSeconds(10); setRound((r) => r + 1); } }, [seconds, outcome, difficulty, say]);
  useEffect(() => { if (confidence <= 0) { setOutcome("rejected"); setLosses((v) => { const next = v + 1; try { localStorage.setItem("fest-interview-record", JSON.stringify({ wins, losses: next })); } catch {} return next; }); setMood("sad"); } else if (patience <= 0) { setOutcome("hired"); setWins((v) => { const next = v + 1; try { localStorage.setItem("fest-interview-record", JSON.stringify({ wins: next, losses })); } catch {} return next; }); setMood("excited"); } }, [confidence, patience]);

  const answer = (index: number) => {
    const kind = question.kind[index]; let c = confidence; let p = patience; let nextStreak = kind === "witty" ? streak + 1 : 0;
    if (kind === "witty") p -= (doubleDamage || nextStreak >= 3 ? 50 : difficulty === "hard" ? 35 : 25);
    if (kind === "safe") p -= 1;
    if (kind === "cringe") c -= difficulty === "easy" ? 10 : 20;
    if (superMove) { p -= 20; setSuperMove(false); }
    setConfidence(Math.max(0, c)); setPatience(Math.max(0, p)); setStreak(nextStreak); setDoubleDamage(nextStreak >= 3); setSeconds(10); setRound((r) => r + 1); setMood(kind === "cringe" ? "sad" : kind === "witty" ? "excited" : "happy");
    say(kind === "witty" ? "The interviewer tries not to laugh. Patience is slipping." : kind === "safe" ? "A sensible answer. Painfully sensible." : "Oof. The interviewer writes something down.");
  };
  const restartInterview = () => { setQuestionOrder((old) => { const next = [...old]; for (let i = next.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [next[i], next[j]] = [next[j], next[i]]; } return next; }); setConfidence(100); setPatience(100); setRound(0); setSeconds(10); setOutcome(null); setStreak(0); setDoubleDamage(false); setSuperMove(false); setMood("happy"); };
  const validate = () => {
    const next: string[] = [];
    if (!form.name.trim()) next.push("empty"); else if (form.name.trim().length < 3) next.push("short"); else if (form.name.trim().length > 40) next.push("long");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.push("email");
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) next.push("phone");
    const party = Number(form.party); if (!Number.isFinite(party) || party < 1 || party > 100) next.push("range");
    if (!form.date || new Date(`${form.date}T00:00:00`) < new Date(new Date().toDateString())) next.push("date");
    setErrors(next); setSubmitted(next.length === 0); setMood(next.length ? "smug" : "happy"); return next.length === 0;
  };
  const errorCopy: Record<string, string> = { empty: roastLines[0], short: roastLines[1], long: roastLines[2], email: roastLines[3], phone: roastLines[4], range: roastLines[5], date: roastLines[6] };
  const errorLabels: Record<string, string> = { empty: "Name is required", short: "Name is too short", long: "Name is too long", email: "Invalid email", phone: "Invalid phone", range: "Party size out of range", date: "Invalid date" };

  return <section className="section challenge-suite" id="experience-drops">
    <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> THE EXTRAORDINARY EXTRAS</div><h2>More than <em>just games.</em></h2></div><p>Eight drops. One unforgettable<br/>campus casino experience.</p></div>
    <div className="challenge-mascot-note" aria-live="polite"><span className="challenge-mascot-face">♛</span><div><strong>FEST MASCOT · {comment ? "COMMENTING" : "ON THE FLOOR"}</strong><p>{comment || "I'll be keeping an eye on the action. Give me something to talk about."}</p></div></div>
    <div className="runaway-wrap"><div><span className="eyebrow">DROP 01 · THE COMMENTATOR</span><h3>Try your luck. <em>Catch the button.</em></h3><p>The main button has commitment issues. Keyboard users can still activate it normally.</p></div><button className="button button-primary runaway-button" style={{ transform: `translate(${runawayPosition.x}px, ${runawayPosition.y}px)` }} onMouseEnter={() => { if (runaway < 3) { setRunaway((v) => v + 1); setMood("annoyed"); setRunawayPosition({ x: (Math.random() - .5) * 150, y: (Math.random() - .5) * 60 }); say("Too slow! Try catching me again."); } else { say("Fine. You win. Happy now?"); setMood("happy"); document.querySelector("#games")?.scrollIntoView({ behavior: "smooth" }); } }} onFocus={() => setRunaway(3)} onClick={() => { setRunaway(3); document.querySelector("#games")?.scrollIntoView({ behavior: "smooth" }); }}>CLAIM YOUR SEAT ↗</button><span className="runaway-count">CHASES: {runaway}/3</span></div>
    <div className="challenge-tabs"><button className={tab === "interview" ? "active" : ""} onClick={() => setTab("interview")}>DROP 03 · INTERVIEW SHOWDOWN</button><button className={tab === "ledger" ? "active" : ""} onClick={() => setTab("ledger")}>DROP 05 · FEEDBACK LEDGER</button><button className={tab === "form" ? "active" : ""} onClick={() => setTab("form")}>DROP 08 · ROAST MY FORM</button></div>
    {tab === "interview" && <div className="challenge-panel"><div className="challenge-panel-head"><div><span className="eyebrow">THE HOUSE IS HIRING · RIVAL INTERVIEWER</span><h3>Hire or <em>fire?</em></h3></div><label>DIFFICULTY <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}><option value="easy">Easy</option><option value="normal">Normal</option><option value="hard">Hard</option></select></label></div>
      <div className="interview-meters"><div><span>CANDIDATE CONFIDENCE</span><strong>{confidence}%</strong><i><b style={{ width: `${confidence}%` }}/></i></div><div><span>INTERVIEWER PATIENCE</span><strong>{patience}%</strong><i><b style={{ width: `${patience}%` }}/></i></div></div>
      {outcome ? <div className="interview-outcome"><span className="eyebrow">THE VERDICT</span><h3>{outcome === "hired" ? "YOU'RE HIRED." : "WE'LL GET BACK TO YOU."}</h3><p>{outcome === "hired" ? "The rival casino has made an offer. The mascot is Employee of the Month." : "A tough room. Your mascot needs another shot."}</p><button className="button button-primary" onClick={restartInterview}>REMATCH ↗</button></div> : <><div className="interview-question"><span>QUESTION {(round % interviewQuestions.length) + 1} / 6</span><h4>{question.q}</h4><b>{seconds}s</b></div><div className="interview-answers">{question.a.map((a, i) => <button key={`${round}-${i}`} onClick={() => answer(i)}>{String.fromCharCode(65 + i)}. {a}</button>)}</div><div className="interview-extras"><button onClick={() => { setSuperMove(true); say("COUNTER-QUESTION armed. Your next answer hits harder."); }}>COUNTER-QUESTION SUPER MOVE</button><span>WITTY STREAK: {streak}/3 {doubleDamage ? "· DOUBLE DAMAGE READY" : ""}</span></div></>}
      <div className="interview-record">SEASON RECORD · {wins} HIRED / {losses} REJECTED · ROUND {round + 1}</div>
    </div>}
    {tab === "ledger" && <div className="challenge-panel"><div className="challenge-panel-head"><div><span className="eyebrow">CAMPUS FEEDBACK</span><h3>The Feedback <em>Ledger.</em></h3></div><div className="average-rating"><strong>{average.toFixed(1)} / 5</strong><span>AVERAGE RATING</span><i><b style={{ width: `${average / 5 * 100}%` }}/></i></div></div><div className="review-list">{[...reviews].sort((a, b) => b.ts - a.ts).map((r) => <article className="review-card" key={r.name}><img src={atob(r.photo64)} alt={`${r.name} avatar`}/><span className="sr-only">Base64 profile URL decoded</span><div><div className="review-top"><strong>{r.name}</strong><span>{new Date(r.ts * 1000).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST</span></div><div className="review-stars">{"★".repeat(roman[r.roman])}{"☆".repeat(5 - roman[r.roman])}</div><p>{r.name === "midnightowl" ? r.comment.split("").reverse().join("") : r.comment}</p></div></article>)}</div><p className="ledger-note">MOCK REVIEW DATA · ROMAN RATINGS CONVERTED · UNIX TIMESTAMPS DISPLAYED IN IST · PROFILE IMAGES DECODED FROM URL DATA</p></div>}
    {tab === "form" && <div className="challenge-panel"><div className="challenge-panel-head"><div><span className="eyebrow">DROP 08 · VALIDATION WITH PERSONALITY</span><h3>Roast my <em>form.</em></h3></div><span className="smug-pill">MASCOT MOOD · {errors.length ? "SMUG" : "HAPPY"}</span></div><form className="roast-form" onSubmit={(e) => { e.preventDefault(); validate(); }} noValidate><label>YOUR NAME<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="At least 3 characters"/></label><label>EMAIL ADDRESS<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" type="text"/></label><label>PHONE NUMBER<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10 digit number"/></label><label>PARTY SIZE<input value={form.party} onChange={(e) => setForm({ ...form, party: e.target.value })} type="number" min="1" max="100"/></label><label>VISIT DATE<input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} type="date"/></label><button className="button button-primary" type="submit">SUBMIT FOR APPROVAL ↗</button></form>{errors.length > 0 && <div className="roast-errors" aria-live="polite">{errors.map((e) => <p key={e}><strong>{errorLabels[e]}:</strong> {errorCopy[e]}</p>)}</div>}{submitted && <div className="form-success">Now THAT is a form. The house approves. Your details passed every check.</div>}</div>}
  </section>;
}
