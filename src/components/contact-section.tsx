import { Mail, Phone, MapPin } from "lucide-react";
import { DATA } from "@/data/resume";
import { ContactForm } from "@/components/contact-form";

export function ContactSection() {
  const ready = Boolean(
    process.env.RESEND_API_KEY &&
    process.env.CONTACT_FROM_EMAIL &&
    process.env.CONTACT_TO_EMAIL,
  );
  return (
    <section
      id="contact"
      className="contact-workspace"
      aria-labelledby="contact-heading"
    >
      <div className="contact-workspace-heading">
        <span className="section-code">07 / CONTACT</span>
        <h2 id="contact-heading">Let’s build something useful.</h2>
        <p>
          Looking for a senior engineer to join your team or help build your next
          product? Let’s talk about full-stack development, backend systems, or
          applied AI.
        </p>
      </div>
      <div className="contact-workspace-grid">
        <aside
          className="contact-status-panel"
          aria-labelledby="contact-status-heading"
        >
          <h3 id="contact-status-heading">
            <span aria-hidden="true" /> CONTACT.STATUS
          </h3>
          <dl>
            <div className="contact-info-row">
              <Mail size={23} aria-hidden="true" />
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${DATA.email}`}>{DATA.email}</a>
                  <p>For project inquiries and introductions.</p>
                </dd>
              </div>
            </div>
            <div className="contact-info-row">
              <Phone size={23} aria-hidden="true" />
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${DATA.contact.phone.replace(/[^+\d]/g, "")}`}>
                    {DATA.contact.phone}
                  </a>
                  <p>Email first to arrange a call.</p>
                </dd>
              </div>
            </div>
            <div className="contact-info-row">
              <MapPin size={23} aria-hidden="true" />
              <div>
                <dt>Location</dt>
                <dd>
                  {DATA.contact.location}
                  <p>{DATA.contact.timezone}</p>
                </dd>
              </div>
            </div>
            <div className="contact-info-detail">
              <dt>Status</dt>
              <dd>
                <span className="contact-availability-dot" aria-hidden="true" />
                {DATA.contact.status}
              </dd>
            </div>
            <div className="contact-info-detail">
              <dt>Preferred contact</dt>
              <dd>
                <a className="contact-preferred" href={`mailto:${DATA.email}`}>
                  Email
                </a>
              </dd>
            </div>
          </dl>
        </aside>
        <ContactForm email={DATA.email} deliveryReady={ready} />
      </div>
    </section>
  );
}
