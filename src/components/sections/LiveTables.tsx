import { ArrowUpRight, Users, Clock3 } from "lucide-react";
import type { CasinoTable } from "@/types";
import { getOccupancy } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function LiveTables({ tables, onSelect }: { tables: CasinoTable[]; onSelect: (table: CasinoTable) => void }) {
  return (
    <section className="section tables-section" id="tables">
      <div className="section-heading"><div><div className="eyebrow"><span className="live-dot" /> LIVE FROM THE FLOOR</div><h2>Tables are <em>open.</em></h2></div><div className="live-count"><span className="live-dot" /> 04 TABLES RUNNING</div></div>
      <div className="table-list">
        {tables.map((table, i) => {
          const occupancy = getOccupancy(table.players, table.capacity);
          return <article className="table-row" key={table.id}>
            <div className="table-number">0{i + 1}</div><div className={`table-emblem emblem-${table.game}`}>{table.game === "blackjack" ? "♠" : table.game === "roulette" ? "◉" : "♣"}</div>
            <div className="table-info"><h3>{table.name}</h3><span>{table.game.toUpperCase()}</span></div>
            <div className="table-occupancy"><div className="occupancy-label"><Users size={14} /><strong>{table.players}/{table.capacity}</strong><span>PLAYERS</span></div><div className="occupancy-track"><span style={{ width: `${occupancy}%` }} /></div></div>
            <div className="table-minimum"><span>MIN. BET</span><strong>{table.minimumBet} <small>CHIPS</small></strong></div>
            <div className={`table-status ${table.status === "Filling fast" ? "status-busy" : ""}`}><span />{table.status}</div>
            <Button compact onClick={() => onSelect(table)}>Join table <ArrowUpRight size={15} /></Button>
          </article>;
        })}
      </div>
      <div className="tables-note"><Clock3 size={14} /> Table occupancy is a live-style preview using sample data.</div>
    </section>
  );
}
