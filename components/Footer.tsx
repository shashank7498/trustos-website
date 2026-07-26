import Link from "next/link";
import { CALENDLY_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="brand" style={{ cursor: "default", marginRight: 0 }}>
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span className="brand-name">TrustOS</span>
          </div>
          <p>
            The trust layer for your AI agents. Clear rules, a person where it
            matters, and a record you can show anyone.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/">How it works</Link>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Book a demo
          </a>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
