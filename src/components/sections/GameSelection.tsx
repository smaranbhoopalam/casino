import { ArrowUpRight, Spade, CircleDot, Crown } from "lucide-react";
import type { Game, GameId } from "@/types";
import { Button } from "@/components/ui/Button";

const icons = { blackjack: Spade, roulette: CircleDot, poker: Crown };
export function GameSelection({ games, onPlay }: { games: Game[]; onPlay: (game: GameId) => void }) {
  return (
    <section className="section games-section" id="games">
      <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> CHOOSE YOUR GAME</div><h2>Find your <em>fortune.</em></h2></div><p>Three tables. Three ways to play.<br />Which one feels like your night?</p></div>
      <div className="game-grid">
        {games.map((game, index) => {
          const Icon = icons[game.id];
          return <article className={`game-card game-${game.accent}`} key={game.id}>
            <div className="game-card-top"><span>{game.eyebrow}</span><span>0{index + 1} / 03</span></div>
            <div className={`game-art game-art-${game.id}`}>
              {game.id === "blackjack" ? <><div className="mini-card mini-card-a">A<span>♠</span></div><div className="mini-card mini-card-k">K<span>♥</span></div><div className="game-art-glow" /></> : game.id === "roulette" ? <div className="mini-wheel"><div className="mini-wheel-core">✦</div></div> : <><div className="poker-chip chip-large">F<span>✦</span></div><div className="poker-chip chip-small">♠</div></>}
              <div className="game-icon"><Icon size={17} /></div>
            </div>
            <div className="game-card-content"><h3>{game.name}</h3><p>{game.description}</p><div className="game-card-meta"><span>MINIMUM BET</span><strong>{game.minimumBet} <small>CHIPS</small></strong></div><Button variant="secondary" onClick={() => onPlay(game.id)}>Play now <ArrowUpRight size={16} /></Button></div>
          </article>;
        })}
      </div>
    </section>
  );
}
