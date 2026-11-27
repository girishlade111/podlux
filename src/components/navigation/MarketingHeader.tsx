"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import { ASSETS } from "@/lib/assets";
import { Button } from "@/components/common/Button";

export function MarketingHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-navbar">
      <div className="container">
        <div className="navbar-layout">
          <Link href="/" className="logo-wrap" aria-label="Podlux Home">
            <img
              src={ASSETS.logoPurple}
              width={150}
              height={29}
              alt="Podlux logo"
            />
          </Link>

          <nav className="nav-menu-desk" aria-label="Primary Navigation">
            {SITE_CONFIG.headerNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`menu-item ${active ? "is-current" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="menu-link">{item.label}</span>
                  <span className="menu-line" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="desk-button-wrap">
            <Button href={SITE_CONFIG.headerCta.href} variant="dark">
              {SITE_CONFIG.headerCta.label}
            </Button>
          </div>

          <button
            type="button"
            className="burger-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-burger" aria-hidden="true">
              <span
                className="burger-line"
                style={
                  menuOpen
                    ? { transform: "translateY(7.5px) rotate(45deg)" }
                    : undefined
                }
              />
              <span
                className="burger-line burger-line--mid"
                style={menuOpen ? { opacity: 0 } : undefined}
              />
              <span
                className="burger-line"
                style={
                  menuOpen
                    ? { transform: "translateY(-7.5px) rotate(-45deg)" }
                    : undefined
                }
              />
            </span>
          </button>

          <div
            id="mobile-nav-drawer"
            className={`tab-menu-wrap ${menuOpen ? "is-open" : ""}`}
            aria-hidden={!menuOpen}
          >
            <nav className="nav-menu-tab" aria-label="Mobile Navigation">
              {SITE_CONFIG.headerNav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`menu-item ${active ? "is-current" : ""}`}
                    aria-current={active ? "page" : undefined}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="menu-link">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <Button
              href={SITE_CONFIG.headerCta.href}
              variant="dark"
            >
              {SITE_CONFIG.headerCta.label}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
