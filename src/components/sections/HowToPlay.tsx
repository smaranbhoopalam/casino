import { ArrowRight, UserRoundPlus, Coins, Dices } from "lucide-react";
const steps = [
  { number: "01", title: "Create your account.", body: "Join the guest list and make your entrance. Your seat at the table starts here.", Icon: UserRoundPlus },
  { number: "02", title: "Get 1,000 chips.", body: "Your opening stack is on us. No deposits, no cash, just chips to play with.", Icon: Coins },
  { number: "03", title: "Pick a table. Play.", body: "Find your game, meet your table, and make the most of the night.", Icon: Dices },
];
export function HowToPlay() {
  return <section className="section how-section" id="how-to-play"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> FIRST TIME AT THE TABLE?</div><h2>Three steps. <em>One night.</em></h2></div><p>No experience needed.<br />Just bring your game face.</p></div><div className="steps-grid">{steps.map(({ number, title, body, Icon }) => <article className="step-card" key={number}><div className="step-top"><span>{number}</span><Icon size={24} strokeWidth={1.3} /></div><h3>{title}</h3><p>{body}</p><div className="step-line" /></article>)}</div><div className="closing-line"><span>THE NIGHT IS YOUNG.</span><span>MAKE IT COUNT <ArrowRight size={15} /></span></div></section>;
}
