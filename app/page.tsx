import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { CALENDLY_URL } from "@/lib/constants";

export default function HomePage() {
  return (
    <main className="view is-active" data-screen="home">
      <section className="hero">
        <div className="eyebrow">The trust layer for your AI agents</div>
        <h1>
          Building an AI agent is easy.
          <br />
          <span className="accent">Trusting one isn&apos;t.</span>
        </h1>
        <p className="hero-lead">
          TrustOS sits between your AI agents and the systems they touch. It
          decides what they&apos;re allowed to do, asks a person when something
          matters, and keeps a record you can show anyone.
        </p>
        <div className="cta-row">
          <a
            className="btn btn-primary lg"
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a demo
          </a>
          <Link href="/contact" className="btn btn-secondary">
            Talk to us
          </Link>
        </div>
      </section>

      <Reveal className="diagram">
        <div className="diagram-row">
          <div className="diagram-card">
            <div className="label">YOUR AI AGENTS</div>
            <div className="title">Whatever you built them with</div>
          </div>
          <div className="diagram-line" aria-hidden="true" />
          <div className="halo" aria-hidden="true">
            <div className="halo-ring r1" />
            <div className="halo-ring r2" />
            <div className="halo-ring r3" />
            <div className="halo-core">
              <div className="halo-inner">
                <div className="lock">
                  <div className="lock-body" />
                  <div className="lock-shackle" />
                </div>
                <div className="halo-label">
                  TRUST
                  <br />
                  LAYER
                </div>
              </div>
            </div>
          </div>
          <div className="diagram-line" aria-hidden="true" />
          <div className="diagram-card">
            <div className="label">YOUR REAL SYSTEMS</div>
            <div className="title">Customers, money, data</div>
          </div>
        </div>
      </Reveal>

      <Reveal className="section center">
        <h2 className="tight">One bad action is real damage.</h2>
        <p className="section-lead">
          Agents don&apos;t just answer questions any more. They send the
          message, move the money, change the record. Most teams have no way to
          say what&apos;s allowed — and no way to explain what happened.
        </p>
        <div className="pills">
          <div className="pill">Deletes customer records</div>
          <div className="pill">Shares private data</div>
          <div className="pill">Refunds the wrong person</div>
          <div className="pill">Nobody knows it happened</div>
        </div>
      </Reveal>

      <Reveal className="section">
        <div className="center">
          <div className="eyebrow">What TrustOS does</div>
          <h2 className="tight after-eyebrow">Four simple jobs.</h2>
        </div>
        <div className="grid-4">
          <article className="card">
            <div className="card-num">01</div>
            <h3>Finds every agent</h3>
            <p>
              You get a list of every AI agent running in your company, what each
              one can reach, and who owns it. Most teams see names they
              didn&apos;t expect.
            </p>
          </article>
          <article className="card">
            <div className="card-num">02</div>
            <h3>Holds the rules</h3>
            <p>
              One place to write what agents may and may not do — small refunds
              fine, big ones not, nothing destructive ever. The same rules apply
              everywhere.
            </p>
          </article>
          <article className="card">
            <div className="card-num">03</div>
            <h3>Asks a person</h3>
            <p>
              When something is risky, the action waits and the right person gets
              a message with the full story. They approve or decline in one tap.
            </p>
          </article>
          <article className="card">
            <div className="card-num">04</div>
            <h3>Keeps the receipts</h3>
            <p>
              Every decision is written down and can&apos;t be quietly edited
              later. When someone asks what your agents did last quarter, you
              send a file.
            </p>
          </article>
        </div>
      </Reveal>

      <Reveal className="section">
        <div className="moment">
          <div>
            <div className="eyebrow">A moment that matters</div>
            <h2 className="moment">The agent wants to refund $4,200.</h2>
            <p>
              Small refunds go through on their own. This one is above the limit,
              so it stops and waits. Your team lead sees exactly what the agent
              wants to do and why it paused, and decides.
            </p>
            <p>
              Approve, and it happens once — never twice, even if something
              crashes. Ignore it, and it quietly expires instead of going ahead.
            </p>
          </div>
          <div
            className="approval"
            role="img"
            aria-label="Sample TrustOS approval notification"
          >
            <div className="approval-head">
              <div className="approval-icon" aria-hidden="true">
                <span />
              </div>
              <span className="approval-brand">TrustOS</span>
              <span className="approval-time">just now</span>
            </div>
            <div className="approval-badge">Needs your approval</div>
            <p className="approval-body">
              The refunds agent wants to refund <strong>$4,200.00</strong> on
              order <strong>#8F21K90</strong>, on behalf of Jide in Support.
            </p>
            <p className="approval-meta">
              Paused because refunds over $500 need a human. Card details hidden.
            </p>
            <div className="approval-actions">
              <button type="button" className="btn btn-ok" tabIndex={-1}>
                Approve
              </button>
              <button type="button" className="btn btn-decline" tabIndex={-1}>
                Decline
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="section">
        <div className="center">
          <div className="eyebrow">Getting started</div>
          <h2 className="tight after-eyebrow">You decide how far it goes.</h2>
          <p className="section-lead narrow">
            TrustOS starts out only looking. It can&apos;t stop anything until
            you say so.
          </p>
        </div>
        <div className="grid-3">
          <article className="card steps">
            <div className="eyebrow muted">STEP ONE</div>
            <h3>Look</h3>
            <p>
              We show you what you&apos;re running. Nothing is touched, nothing
              is blocked. Most people find this part uncomfortable enough on its
              own.
            </p>
          </article>
          <article className="card steps">
            <div className="eyebrow muted">STEP TWO</div>
            <h3>Watch</h3>
            <p>
              Your rules run quietly in the background and we tell you what they{" "}
              <em>would</em> have stopped. You tune them against real life before
              they bite.
            </p>
          </article>
          <article className="card steps accented">
            <div className="eyebrow warn">STEP THREE</div>
            <h3>Step in</h3>
            <p>
              When you&apos;re ready, turn it on — one kind of action at a time.
              Risky things stop or wait for a person; everything else carries on
              as before.
            </p>
          </article>
        </div>
      </Reveal>

      <Reveal className="trust-band">
        <div className="wrap">
          <h2>Why teams trust us with this.</h2>
          <div className="trust-grid">
            <div>
              <h3>It runs in your own systems</h3>
              <p>
                Nothing your agents do is sent to us. TrustOS lives inside your
                setup, not in our cloud.
              </p>
            </div>
            <div>
              <h3>Nobody rewrites an agent</h3>
              <p>
                Connecting an agent is a settings change, not a project. It works
                the same whichever tools you built with.
              </p>
            </div>
            <div>
              <h3>Answers are plain, not guesses</h3>
              <p>
                Ask why something was allowed and you get the rule that allowed
                it — not a score you have to interpret.
              </p>
            </div>
            <div>
              <h3>The important part is open</h3>
              <p>
                The piece that sits in the way of your agents is open source, so
                your team can read it and it never depends on us being around.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="section faq">
        <h2>Common questions.</h2>
        <div className="faq-list">
          <div className="faq-item">
            <h3>Will this slow our agents down?</h3>
            <p>
              No. The check happens in a few milliseconds — far less than the
              agent&apos;s own thinking time. We publish the numbers and measure
              them on every release.
            </p>
          </div>
          <div className="faq-item">
            <h3>Doesn&apos;t our cloud provider do this?</h3>
            <p>
              Inside that one cloud, partly. But it can only say yes or no, it
              can&apos;t ask a human, and it stops at its own edges. Most
              companies run agents in more than one place.
            </p>
          </div>
          <div className="faq-item">
            <h3>Won&apos;t people get tired of approving things?</h3>
            <p>
              They would, if everything needed approval. Only genuinely risky
              actions do, and we track how many requests each person gets so the
              noise can be turned down.
            </p>
          </div>
          <div className="faq-item">
            <h3>What if TrustOS itself breaks?</h3>
            <p>
              Harmless things keep working; anything risky stops rather than
              slipping through. We write down exactly what happens in every
              failure and share it before you need it.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="closing">
        <div className="closing-card">
          <h2>Start by seeing what you&apos;re running.</h2>
          <p>
            We&apos;ll show you every agent in your company and what each one can
            reach. It takes about an hour, nothing gets blocked, and the list is
            yours to keep.
          </p>
          <div className="cta-row">
            <a
              className="btn btn-primary lg"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a demo
            </a>
            <Link href="/contact" className="btn btn-secondary ghost">
              Ask a question first
            </Link>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
