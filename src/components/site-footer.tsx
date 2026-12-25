import Link from "next/link";
import { Github, Mail } from "lucide-react";
import { DATA, configured } from "@/data/resume";

const socialIcons: Record<string, string> = {
  "DEV.to": "devdotto", Medium: "medium", Threads: "threads", Facebook: "facebook",
};

export function SiteFooter() {
  const contacts = [
    { label: "GitHub", href: DATA.github, icon: Github },
    {
      label: "Email Lee Ming",
      href: configured(DATA.email) ? `mailto:${DATA.email}` : "",
      icon: Mail,
    },
  ].filter(({ href }) => configured(href));

  return (
    <footer className="portfolio-footer">
      <div className="footer-bar">
        <p className="footer-copyright">
          © {new Date().getFullYear()} {DATA.name}. All rights reserved.
        </p>
        <div className="footer-socials" aria-label="Contact links">
          {contacts.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(href.startsWith("https:")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <Icon size={24} aria-hidden="true" />
            </a>
          ))}
          {DATA.socialLinks.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} profile (opens in a new tab)`} title={label} >
              <span aria-hidden="true" style={{ display: "block", width: 24, height: 24, backgroundColor: "currentColor", mask: `url(/images/social/${socialIcons[label]}.svg) center / contain no-repeat`, WebkitMask: `url(/images/social/${socialIcons[label]}.svg) center / contain no-repeat` }} />
            </a>
          ))}
        </div>
        <p className="footer-notice">
          Please avoid sharing sensitive personal information in your inquiry or
          attachments.
        </p>
        <Link href="/privacy" className="footer-privacy-link">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
