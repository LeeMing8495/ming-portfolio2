import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Lee Ming’s portfolio handles contact inquiries, bookings, website preferences, and technical information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="detail-shell privacy-page">
      <Link className="text-link" href="/">
        <ArrowLeft size={16} /> Back to portfolio
      </Link>
      <header className="privacy-heading">
        <span className="section-code">
          <ShieldCheck size={17} /> YOUR INFORMATION
        </span>
        <h1>Privacy Policy</h1>
        <p className="detail-lead">
          How your information is used when you browse this portfolio, get in
          touch, or book a call.
        </p>
        <p className="privacy-updated">
          Last updated: <time dateTime="2026-10-23">October 23, 2026</time>
        </p>
      </header>
      <article className="privacy-content" aria-label="Privacy policy details">
        <section>
          <h2>1. Who manages this website</h2>
          <p>
            This is the personal professional portfolio of {DATA.name}, based in{" "}
            {DATA.contact.location}. For questions about this policy or your
            information, email <a href={`mailto:${DATA.email}`}>{DATA.email}</a>
            .
          </p>
        </section>
        <section>
          <h2>2. Information you provide</h2>
          <p>
            When you submit the contact form, it collects your name, email
            address, selected service, timeline, budget range, and message.
            Company, country, and a file attachment are optional. This
            information is used to understand your request, reply to you, and
            discuss potential work.
          </p>
          <p>
            Messages and attachments are sent through Resend to my email inbox.
            Your email address is used as the reply address. The site does not
            maintain a separate database of inquiries. Contacting me does not
            subscribe you to a mailing list.
          </p>
          <p>
            Please include only information relevant to your inquiry. Do not
            submit passwords, payment details, identity documents, or
            confidential information you are not authorized to share.
          </p>
        </section>
        <section>
          <h2>3. Booking a call</h2>
          <p>
            Clicking “Schedule a Call” loads Calendly inside a popup. Calendly
            receives the technical information needed to load its service and
            any booking details you enter, such as your name, email, chosen
            time, and answers to booking questions. Those details are used to
            arrange the meeting and provide booking communications.
          </p>
          <p>
            Calendly may use cookies or similar technologies under its own
            privacy notice. Its booking service loads only after you open the
            popup. You can contact me by email instead. This website does not
            record audio or video.
          </p>
        </section>
        <section>
          <h2>4. Technical information and preferences</h2>
          <p>
            The hosting infrastructure may process your IP address, browser
            information, requested pages, timestamps, and error or security logs
            to deliver and protect the website. The contact form uses a hashed
            network address and a temporary request counter to limit repeated
            submissions; expired counters are cleared as later requests are
            processed or when the server process ends.
          </p>
          <p>
            Your light or dark theme preference is saved in your browser’s local
            storage until you change it or clear site data. Owner-only resume
            administration uses GitHub sign-in and an essential, HTTP-only
            session cookie lasting up to eight hours, plus a ten-minute sign-in
            verification cookie. Only the authorized owner can publish resumes.
            Published PDFs are stored with Vercel Blob and made publicly
            available through this website; drafts remain in the owner’s browser
            until publishing. Pointer positions used for the photo and
            background animations are processed in your browser and are not sent
            to the server.
          </p>
          <p>
            The portfolio does not currently include advertising trackers,
            visitor analytics scripts, or session-replay tools. Embedded
            services may process information separately as described here.
          </p>
        </section>
        <section>
          <h2>5. Service providers and external links</h2>
          <p>
            Service providers process information needed to deliver the features
            you use:
          </p>
          <ul>
            <li>
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resend
              </a>{" "}
              delivers contact-form emails and attachments.
            </li>
            <li>
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google / Gmail
              </a>{" "}
              hosts the inbox receiving inquiries and replies. YouTube hosts
              the featured video. Its embedded player loads only when you click
              play, at which point Google receives technical information needed
              to deliver the video and may process playback activity under its
              privacy policy.
            </li>
            <li>
              <a
                href="https://calendly.com/legal/privacy-notice"
                target="_blank"
                rel="noopener noreferrer"
              >
                Calendly
              </a>{" "}
              provides appointment booking.
            </li>
            <li>
              Hosting providers deliver the pages and process technical
              requests. For deployments hosted on Vercel, see{" "}
              <a
                href="https://vercel.com/legal/privacy-notice"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vercel’s privacy notice
              </a>
              .
            </li>
          </ul>
          <p>
            The GitHub activity section retrieves my contribution statistics
            through the website’s server; it does not connect to your GitHub
            account. Following a GitHub, research, or other external
            link takes you to a service with its own privacy practices.
          </p>
          <p>
            Your inquiry information is not sold or used for targeted
            advertising. Information may also be disclosed when required by
            applicable law or necessary to address abuse or protect legal
            rights. Providers may process information in countries other than
            your own.
          </p>
        </section>
        <section>
          <h2>6. Retention and security</h2>
          <p>
            Inquiry emails, attachments, and booking records may remain in my
            inbox and the relevant providers’ systems for responding to your
            request, managing ongoing work, and meeting applicable recordkeeping
            needs. There is no automatic deletion schedule configured in this
            website. Provider logs and backups have their own retention rules.
          </p>
          <p>
            The site keeps service credentials on the server and applies input
            validation and attachment limits. No internet transmission or
            storage system can be guaranteed completely secure. You may request
            deletion of an inquiry using the contact address above.
          </p>
        </section>
        <section>
          <h2>7. Your choices and requests</h2>
          <p>
            You can browse without submitting an inquiry or opening the booking
            calendar. You can clear your browser’s stored theme preference and
            manage cookies through your browser and any controls provided by
            Calendly.
          </p>
          <p>
            Depending on the laws that apply to you, you may have rights to
            access, correct, delete, or obtain a copy of your information, or to
            object to or restrict certain processing. You may also have the
            right to withdraw consent where processing relies on it and to raise
            a concern with your local data-protection authority.
          </p>
          <p>
            To make a request, email{" "}
            <a href={`mailto:${DATA.email}`}>{DATA.email}</a> and describe what
            you need. I may ask for information needed to verify the request.
            Some records may need to be retained for legal obligations or
            ongoing matters.
          </p>
        </section>
        <section>
          <h2>8. Children’s privacy</h2>
          <p>
            This portfolio is intended for professional inquiries, not services
            directed at children. If you believe a child has submitted personal
            information, contact me so I can review and address it.
          </p>
        </section>
        <section>
          <h2>9. Changes to this policy</h2>
          <p>
            This policy may be updated when the website’s features, service
            providers, or information-handling practices change. The date above
            identifies the latest revision.
          </p>
        </section>
      </article>
    </main>
  );
}
