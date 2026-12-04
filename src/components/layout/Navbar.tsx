"use client";

import { useState } from "react";
import { Menu, X, Coins, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Home", href: "#home" },
  { label: "Games", href: "#games" },
  { label: "Leaderboard", href: "#leaderboard" },
  { label: "About", href: "#about" },
];

export function Navbar({ onNotify }: { onNotify: (title: string, description: string) => void }) {
  const [open, setOpen] = useState(false);
  const notify = (action: string) => onNotify(`${action} coming soon`, "This is a preview. Account features will be connected in a future release.");
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a href="#home" className="brand" aria-label="Fest Casino home">
          <span className="brand-mark"><span>F</span><i>✦</i></span>
          <span className="brand-copy"><strong>FEST <em>CASINO</em></strong><small>THE CAMPUS EDITION</small></span>
        </a>
        <nav className={`desktop-nav ${open ? "mobile-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <div className="mobile-actions">
            <Button variant="secondary" onClick={() => notify("Login")}>Log in</Button>
            <Button onClick={() => notify("Sign up")}>Join the night <span>↗</span></Button>
          </div>
        </nav>
        <div className="nav-actions">
          <div className="chip-balance"><Coins size={16} /><span>1,000</span><small>CHIPS</small><ChevronDown size={13} /></div>
          <Button variant="text" compact onClick={() => notify("Login")}>Log in</Button>
          <Button compact onClick={() => notify("Sign up")}>Sign up <span>↗</span></Button>
        </div>
        <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
