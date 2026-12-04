import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" />
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> THE TABLE IS SET <span className="eyebrow-star">✦</span> ARE YOU IN?</div>
        <h1>THE NIGHT<br />IS <span>YOURS.</span></h1>
        <p className="hero-description">Step into the ultimate campus casino experience.<br className="desktop-break" /> Where every move makes a memory.</p>
        <div className="hero-ctas"><Button onClick={() => document.querySelector("#tables")?.scrollIntoView({ behavior: "smooth" })}>Explore tables <ArrowRight size={17} /></Button><a className="text-link" href="#games">Discover games <span>↗</span></a></div>
        <div className="hero-footnote"><Sparkles size={14} /> YOUR SEAT AT THE TABLE AWAITS</div>
      </div>
      <div className="hero-art" aria-label="Casino-inspired illustration of a roulette wheel and playing cards">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="roulette-wheel"><div className="wheel-inner"><div className="wheel-hub">F</div><span className="wheel-number n1">17</span><span className="wheel-number n2">28</span><span className="wheel-number n3">9</span><span className="wheel-number n4">34</span><span className="wheel-number n5">5</span><span className="wheel-number n6">21</span><span className="wheel-number n7">12</span><span className="wheel-number n8">30</span></div></div>
        <div className="playing-card card-back"><span>F</span><i>✦</i></div><div className="playing-card card-front"><small>A</small><strong>♠</strong><b>A</b></div>
        <div className="art-caption"><span className="caption-dot" /> THE HOUSE IS OPEN <span>01 / 03</span></div>
        <div className="hero-chip chip-one">✦</div><div className="hero-chip chip-two">F</div>
      </div>
      <a href="#games" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      <div className="hero-index">FC / 001</div>
    </section>
  );
}
