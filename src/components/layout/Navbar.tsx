"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { cn } from "@/utils";
import { NAV_LINKS } from "@/constants";
import { useScrolled } from "@/hooks/ui";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/hooks/ui";

export function Navbar() {
  const scrolled = useScrolled(10);
  const [activeLink, setActiveLink] = useState("Home");
  const { isOpen: isMobileOpen, toggle: toggleMobile, close: closeMobile } = useModal();

  const handleNavClick = useCallback((label: string) => {
    setActiveLink(label);
    closeMobile();
  }, [closeMobile]);

  return (
    <header
      className={cn(
        "w-full top-0 sticky z-50 bg-primary-container transition-shadow duration-300",
        scrolled ? "shadow-elevated" : "shadow-md"
      )}
      role="banner"
    >
      <div className="flex items-center justify-between px-gutter py-4 max-w-container-max mx-auto w-full">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-secondary-container rounded"
          aria-label="Travel Solutions - Home"
        >
          <span className="font-headline-md text-headline-md font-bold text-secondary-container">
            Travel Solutions
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => handleNavClick(link.label)}
              className={cn(
                "font-label-lg text-label-lg transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-container rounded",
                activeLink === link.label
                  ? "text-secondary-container font-bold border-b-2 border-secondary-container pb-1"
                  : "text-on-primary opacity-90 hover:text-secondary-container"
              )}
              aria-current={activeLink === link.label ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="md"
            className="hidden md:inline-flex"
            aria-label="Get a quote for your trip"
          >
            Get Quote
          </Button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded text-on-primary hover:text-secondary-container transition-colors"
            onClick={toggleMobile}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="material-symbols-outlined">
              {isMobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileOpen && (
        <nav
          id="mobile-nav"
          className="md:hidden bg-primary-container border-t border-white/10 px-gutter pb-4"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link.label)}
                className={cn(
                  "py-3 px-2 font-label-lg text-label-lg rounded transition-colors",
                  activeLink === link.label
                    ? "text-secondary-container font-bold"
                    : "text-on-primary opacity-90 hover:text-secondary-container"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="secondary" fullWidth className="mt-3">
              Get Quote
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
