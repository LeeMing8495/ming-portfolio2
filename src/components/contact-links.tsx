import { DATA, configured } from "@/data/resume";
import { Github, Mail, ArrowUpRight } from "lucide-react";
export function ContactLinks() {
  const links = [
    {
      label: "Email",
      href: configured(DATA.email) ? `mailto:${DATA.email}` : "",
      icon: Mail,
    },
    { label: "GitHub", href: DATA.github, icon: Github },
  ].filter((link) => configured(link.href));
  return (
    <div className="contact-links">
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          {...(href.startsWith("https:")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          <Icon size={17} />
          {label}
          <ArrowUpRight size={13} />
        </a>
      ))}
    </div>
  );
}
