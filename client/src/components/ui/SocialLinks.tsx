import { Instagram, Mail, Youtube } from "lucide-react";
import { SITE_CONFIG } from "../../data/siteConfig";

interface SocialLinksProps {
  includeEmail?: boolean;
  className?: string;
}

export function SocialLinks({ includeEmail = true, className = "" }: SocialLinksProps) {
  return (
    <div className={`social-links ${className}`.trim()}>
      <a
        href={SITE_CONFIG.social.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        className="social-icon-link"
        aria-label={`Instagram (${SITE_CONFIG.social.instagram.handle}) — opens in a new tab`}
        title="Instagram"
      >
        <Instagram size={18} strokeWidth={1.9} aria-hidden="true" />
      </a>
      <a
        href={SITE_CONFIG.social.youtube.url}
        target="_blank"
        rel="noopener noreferrer"
        className="social-icon-link"
        aria-label={`YouTube (${SITE_CONFIG.social.youtube.handle}) — opens in a new tab`}
        title="YouTube"
      >
        <Youtube size={19} strokeWidth={1.9} aria-hidden="true" />
      </a>
      {includeEmail && (
        <a
          href={SITE_CONFIG.emailHref}
          className="social-icon-link"
          aria-label={`Email ${SITE_CONFIG.email}`}
          title={SITE_CONFIG.email}
        >
          <Mail size={18} strokeWidth={1.9} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
