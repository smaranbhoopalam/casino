import { ArrowUpRight, Trophy } from "lucide-react";
import type { LeaderboardPlayer } from "@/types";
import { formatChips } from "@/lib/utils";

export function Leaderboard({ players }: { players: LeaderboardPlayer[] }) {
  return (
    <section className="section leaderboard-section" id="leaderboard">
      <div className="leaderboard-intro"><div className="eyebrow"><span className="eyebrow-line" /> THE NIGHT&apos;S BIG NAMES</div><h2>Fortune favours<br /><em>the bold.</em></h2><p>Every chip tells a story.<br />Make yours worth remembering.</p><a href="#tables" className="text-link">Find your table <span>↗</span></a><div className="trophy-mark"><Trophy size={90} strokeWidth={0.8} /></div></div>
      <div className="leaderboard-panel"><div className="leaderboard-head"><div><span className="panel-kicker">CAMPUS STANDINGS</span><h3>Top players <span>✦</span></h3></div><span className="season-pill">SEASON 01</span></div>
        {players.map((player) => <div className={`leader-row ${player.rank === 1 ? "leader-first" : ""}`} key={player.rank}><span className="leader-rank">{String(player.rank).padStart(2, "0")}</span><span className={`leader-avatar avatar-${player.rank}`}>{player.initials}</span><strong>{player.name}</strong><span className="leader-change">{player.change}</span><b>{formatChips(player.chips)} <small>CHIPS</small></b></div>)}
        <div className="leaderboard-foot"><span>MOCK LEADERBOARD · DEMO DATA</span><a href="#games" aria-label="Explore games"><ArrowUpRight size={16} /></a></div>
      </div>
    </section>
  );
}
