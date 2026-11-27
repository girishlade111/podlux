"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { ASSETS } from "@/lib/assets";

export function SiteFooter({ isNotFoundRoute = false }: { isNotFoundRoute?: boolean }) {
  const pathname = usePathname();

  return (
    <footer
      className="site-footer"
      style={{ backgroundImage: `url("${ASSETS.footerBg}")` }}
    >
      <div className="container">
        <div className="footer-menu-item-list">
          <div className="footer-menu-item footer-menu-item--bordered">
            <div className="footer-menu-box">
              <div className="footer-menu-title">Main Pages</div>
              <div className="footer-menu-list">
                {SITE_CONFIG.footerMainPages.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`menu-item ${active ? "is-current" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="menu-link menu-link--inverse">{item.label}</span>
                      <span className="menu-line menu-line--inverse" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="footer-menu-item footer-menu-item--bordered">
            <div className="footer-menu-box">
              <div className="footer-menu-title">Other Pages</div>
              <div className="footer-menu-list">
                {SITE_CONFIG.footerOtherPages.map((item) => {
                  const active =
                    pathname === item.href || (isNotFoundRoute && item.href === "/404");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`menu-item ${active ? "is-current" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="menu-link menu-link--inverse">{item.label}</span>
                      <span className="menu-line menu-line--inverse" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="footer-menu-item">
            <div className="footer-menu-box">
              <div className="footer-menu-title">Information</div>
              <div className="footer-menu-list">
                <div className="footer-info-link">
                  Email:{" "}
                  <a href={`mailto:${SITE_CONFIG.contactInfo.email}`}>
                    {SITE_CONFIG.contactInfo.email}
                  </a>
                </div>
                <div className="footer-info-link">
                  Phone:{" "}
                  <a href={SITE_CONFIG.contactInfo.phoneHref}>
                    {SITE_CONFIG.contactInfo.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <img
            src={ASSETS.logoFooterWhite}
            width={1179}
            height={221}
            alt="Podlux wordmark"
            className="footer-logo"
          />
        </div>

        <div className="footer-bottom footer-bottom--info">
          <div className="footer-bottom-text">
            <span>&copy; Visioned and Crafted by</span>
            <a
              href={SITE_CONFIG.attribution.studioHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-attr-link"
            >
              {SITE_CONFIG.attribution.studioName}
            </a>
            <span>, Reference Template by</span>
            <a
              href={SITE_CONFIG.attribution.platformHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-attr-link"
            >
              {SITE_CONFIG.attribution.platformName}
            </a>
            <span>&middot; Images designed by</span>
            <a
              href={SITE_CONFIG.attribution.imagesHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-attr-link"
            >
              {SITE_CONFIG.attribution.imagesCredit}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
