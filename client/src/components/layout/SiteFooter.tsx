import { ArrowUpRight, Instagram, Mail, Youtube } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "../../data/siteConfig";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-hero-row footer-reveal">
          <div className="footer-brand-block">
            <a
              href="#top"
              className="footer-brand-mark"
              aria-label={`${SITE_CONFIG.wordmark} — back to top`}
            >
              <span className="footer-brand-monogram" aria-hidden="true">
                {SITE_CONFIG.brandMark}
              </span>
              <span className="footer-brand-wordmark">{SITE_CONFIG.wordmark}</span>
            </a>
            <p className="footer-sub">
              <strong>{SITE_CONFIG.fullName}</strong> · {SITE_CONFIG.nichesLine}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={item.href} className="footer-nav-link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-middle-row footer-reveal">
          <div className="footer-social-grid" aria-label="Official contact and social links">
            <a
              href={SITE_CONFIG.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-card footer-social-card--instagram"
              aria-label={`Instagram (${SITE_CONFIG.social.instagram.handle}) — opens in a new tab`}
            >
              <span className="footer-social-icon" aria-hidden="true">
                <Instagram size={22} strokeWidth={2} />
              </span>
              <span className="footer-social-text">
                <span className="footer-social-title">Instagram</span>
                <span className="footer-social-handle">{SITE_CONFIG.social.instagram.handle}</span>
              </span>
              <ArrowUpRight
                className="footer-social-arrow"
                size={18}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_CONFIG.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-card footer-social-card--youtube"
              aria-label={`YouTube (${SITE_CONFIG.social.youtube.handle}) — opens in a new tab`}
            >
              <span className="footer-social-icon" aria-hidden="true">
                <Youtube size={24} strokeWidth={2} />
              </span>
              <span className="footer-social-text">
                <span className="footer-social-title">YouTube</span>
                <span className="footer-social-handle">{SITE_CONFIG.social.youtube.handle}</span>
              </span>
              <ArrowUpRight
                className="footer-social-arrow"
                size={18}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_CONFIG.emailHref}
              className="footer-social-card footer-social-card--email"
              aria-label={`Email ${SITE_CONFIG.email}`}
            >
              <span className="footer-social-icon" aria-hidden="true">
                <Mail size={22} strokeWidth={2} />
              </span>
              <span className="footer-social-text">
                <span className="footer-social-title">Email</span>
                <span className="footer-social-handle">{SITE_CONFIG.email}</span>
              </span>
              <ArrowUpRight
                className="footer-social-arrow"
                size={18}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="footer-bottom footer-reveal">
          <span>
            &copy; 2027 <strong>{SITE_CONFIG.wordmark}</strong> ({SITE_CONFIG.fullName}). All rights
            reserved.
          </span>
          <span className="footer-tagline">Crafted for honest tech storytelling · India</span>
        </div>
      </div>
    </footer>
  );
}
