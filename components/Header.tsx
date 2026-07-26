import Link from "next/link";
import { CALENDLY_URL } from "@/lib/constants";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="TrustOS home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-name">TrustOS</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/">How it works</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <a
          className="btn btn-primary"
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a demo
        </a>
      </div>
    </header>
  );
}
