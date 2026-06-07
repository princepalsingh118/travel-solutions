import Link from "next/link";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_POPULAR_ROUTES,
  CONTACT_INFO,
} from "@/constants";

const SOCIAL_LINKS = [
  { icon: "social_leaderboard", href: "#", label: "Facebook" },
  { icon: "camera", href: "#", label: "Instagram" },
  { icon: "share", href: "#", label: "Twitter/X" },
];

export function Footer() {
  return (
    <footer
      className="bg-primary-container text-on-primary w-full border-t border-outline-variant/20"
      role="contentinfo"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-gutter py-12 max-w-container-max mx-auto">
        {/* Brand & About */}
        <div className="space-y-6">
          <div className="font-headline-sm text-headline-sm font-bold text-secondary-container">
            Travel Solutions
          </div>
          <p className="text-on-primary/70 font-body-sm text-body-sm leading-relaxed">
            Reliable Delhi to Uttarakhand Taxi Service. Comfortable journeys,
            every time. Experience professional travel with our premium fleet and
            expert drivers.
          </p>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={`Follow us on ${social.label}`}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-fixed transition-all focus:outline-none focus:ring-2 focus:ring-secondary-container"
              >
                <span className="material-symbols-outlined text-sm">
                  {social.icon}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="font-label-lg text-label-lg font-bold text-secondary-container">
            Quick Links
          </h3>
          <nav aria-label="Footer quick links">
            <ul className="flex flex-col gap-2">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-on-primary/70 hover:text-on-primary font-label-sm text-label-sm hover:underline transition-all"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Popular Routes */}
        <div className="space-y-4">
          <h3 className="font-label-lg text-label-lg font-bold text-secondary-container">
            Popular Routes
          </h3>
          <nav aria-label="Popular taxi routes">
            <ul className="flex flex-col gap-2">
              {FOOTER_POPULAR_ROUTES.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-on-primary/70 hover:text-on-primary font-label-sm text-label-sm hover:underline transition-all"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="font-label-lg text-label-lg font-bold text-secondary-container">
            Contact Us
          </h3>
          <address className="not-italic flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-secondary-container"
                aria-hidden="true"
              >
                call
              </span>
              <Link
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                className="text-on-primary/70 font-label-sm text-label-sm hover:text-on-primary transition-colors"
              >
                {CONTACT_INFO.phone}
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-secondary-container"
                aria-hidden="true"
              >
                mail
              </span>
              <Link
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-on-primary/70 font-label-sm text-label-sm hover:text-on-primary transition-colors"
              >
                {CONTACT_INFO.email}
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-secondary-container"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="text-on-primary/70 font-label-sm text-label-sm">
                {CONTACT_INFO.address}
              </span>
            </div>
          </address>
        </div>
      </div>

      {/* Sub Footer */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-on-primary/50 text-body-sm font-body-sm">
            © {new Date().getFullYear()} Travel Solutions. Professional Taxi &
            Travel Services. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-on-primary/50 hover:text-on-primary text-label-sm font-label-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-on-primary/50 hover:text-on-primary text-label-sm font-label-sm transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
