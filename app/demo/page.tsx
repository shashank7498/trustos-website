import type { Metadata } from "next";
import { CALENDLY_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a demo — TrustOS",
};

export default function DemoPage() {
  return (
    <main className="view is-active" data-screen="join">
      <section className="subpage">
        <div className="split">
          <div>
            <h1>Book a demo with us.</h1>
            <p className="subpage-lead">
              Pick a time that works. We&apos;ll walk through TrustOS against
              your setup — about an hour, nothing blocked, and you keep the list
              either way.
            </p>
            <div className="steps">
              <div className="step">
                <span className="step-num">01</span>
                <div>
                  <div className="step-title">A short call first</div>
                  <div className="step-body">
                    We explain exactly what we look at and what we never touch.
                    You set the boundaries.
                  </div>
                </div>
              </div>
              <div className="step">
                <span className="step-num">02</span>
                <div>
                  <div className="step-title">
                    Your team runs it, in your systems
                  </div>
                  <div className="step-body">
                    Nothing leaves your network. We can be on the call or stay
                    out of it entirely.
                  </div>
                </div>
              </div>
              <div className="step">
                <span className="step-num">03</span>
                <div>
                  <div className="step-title">You get the picture</div>
                  <div className="step-body">
                    Every agent, what it can reach, who owns it, and which ones
                    nobody is watching. Useful even if we never speak again.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-card demo-card">
            <h2>Setup a demo with us</h2>
            <p>
              Choose a slot on Calendly. Looking only — nothing is blocked and no
              agent is changed.
            </p>
            <a
              className="btn btn-primary block"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open calendar
            </a>
            <p className="form-note">Opens Calendly in a new tab.</p>
          </div>
        </div>
      </section>
      <div className="spacer" aria-hidden="true" />
    </main>
  );
}
