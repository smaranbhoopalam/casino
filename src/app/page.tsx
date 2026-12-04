"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { GameSelection } from "@/components/sections/GameSelection";
import { LiveTables } from "@/components/sections/LiveTables";
import { Leaderboard } from "@/components/sections/Leaderboard";
import { HowToPlay } from "@/components/sections/HowToPlay";
import { ChallengeSuite } from "@/components/sections/ChallengeSuite";
import { Toast, type ToastMessage } from "@/components/feedback/Toast";
import { games } from "@/data/games";
import { tables } from "@/data/tables";
import { leaderboard } from "@/data/leaderboard";
import type { CasinoTable, GameId } from "@/types";

export default function Home() {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [selectedTable, setSelectedTable] = useState<CasinoTable | null>(null);
  const notify = (title: string, description: string, kind: ToastMessage["kind"] = "info") => setToast({ title, description, kind });
  const selectGame = (gameId: GameId) => {
    const game = games.find((item) => item.id === gameId);
    const matching = tables.filter((table) => table.game === gameId);
    notify(`${game?.name} tables`, `${matching.length} ${matching.length === 1 ? "table is" : "tables are"} available below. Choose one to join.`);
    document.querySelector("#tables")?.scrollIntoView({ behavior: "smooth" });
  };
  const joinTable = (table: CasinoTable) => setSelectedTable(table);

  return (
    <>
      <Navbar onNotify={(title, description) => notify(title, description)} />
      <main>
        <Hero />
        <div className="marquee-strip" aria-label="Fest Casino Night"><div className="marquee-track">{Array.from({ length: 4 }).map((_, i) => <span key={i}>GOOD VIBES <i>✦</i> GREAT GAMES <i>✦</i> YOUR NIGHT, YOUR RULES <i>✦</i> FEST CASINO <i>✦</i></span>)}</div></div>
        <GameSelection games={games} onPlay={selectGame} />
        <LiveTables tables={tables} onSelect={joinTable} />
        <Leaderboard players={leaderboard} />
        <HowToPlay />
        <ChallengeSuite />
      </main>
      <Footer />
      <Toast message={toast} onClose={() => setToast(null)} />
      {selectedTable && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedTable(null); }}>
        <section className="table-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setSelectedTable(null)} aria-label="Close"><X size={18} /></button>
          <div className="modal-emblem">{selectedTable.game === "blackjack" ? "♠" : selectedTable.game === "roulette" ? "◉" : "♣"}</div>
          <div className="eyebrow"><span className="live-dot" /> TABLE AVAILABLE</div>
          <h2 id="modal-title">{selectedTable.name}</h2>
          <p className="modal-copy">Your seat is one step away. This preview uses sample table data; joining a live game will be enabled in a future release.</p>
          <div className="modal-stats"><div><span>PLAYERS</span><strong>{selectedTable.players} / {selectedTable.capacity}</strong></div><div><span>MINIMUM BET</span><strong>{selectedTable.minimumBet} chips</strong></div><div><span>YOUR BALANCE</span><strong>1,000 chips</strong></div></div>
          <button className="button button-primary modal-action" onClick={() => { setSelectedTable(null); notify("You're on the list", `${selectedTable.name} is saved as your selected table. Live joining is coming soon.`, "success"); }}>Confirm table <Check size={17} /></button>
          <span className="modal-disclaimer">VIRTUAL CHIPS ONLY · NO REAL-MONEY GAMBLING</span>
        </section>
      </div>}
    </>
  );
}
