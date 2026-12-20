import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Anees.",
};

export default function ContactPage() {
  return (
    <main className="page-content">
      <header className="page-heading">
        <p className="eyebrow">Let&apos;s talk</p>
        <h1>Contact</h1>
        <p>
          Have a project, an idea, or just want to say hello? I&apos;d be happy
          to hear from you.
        </p>
      </header>

      <section className="contact-card" aria-label="Contact Anees">
        <p>
          Replace the placeholder email below with your preferred contact
          address.
        </p>
        <a className="button" href="mailto:hello@yourdomain.com">
          <Mail size={16} aria-hidden="true" />
          hello@yourdomain.com
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
