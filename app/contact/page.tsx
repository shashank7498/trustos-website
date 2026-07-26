import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — TrustOS",
};

export default function ContactPage() {
  return (
    <main className="view is-active" data-screen="contact">
      <section className="subpage contact">
        <h1>Ask us anything.</h1>
        <p className="subpage-lead">
          However technical or blunt you like — you&apos;ll get a straight
          answer from the person building it, including what we haven&apos;t
          built yet.
        </p>
        <ContactForm />
      </section>
      <div className="spacer" aria-hidden="true" />
    </main>
  );
}
