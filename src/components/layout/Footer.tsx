import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-main">
        <a href="#home" className="brand"><span className="brand-mark"><span>F</span><i>✦</i></span><span className="brand-copy"><strong>FEST <em>CASINO</em></strong><small>THE CAMPUS EDITION</small></span></a>
        <p>Good company. Great games.<br /><span>One unforgettable night.</span></p>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15} /></a>
      </div>
      <div className="footer-bottom"><span>© 2026 FEST CASINO NIGHT</span><span className="footer-edition">MADE FOR THE CAMPUS. BUILT FOR THE MOMENT.</span><strong>Virtual chips only. No real-money gambling.</strong></div>
    </footer>
  );
}
