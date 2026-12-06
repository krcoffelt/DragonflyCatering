import Link from "next/link";
import Image from "next/image";
import {
  assets,
  footerLocalLinks,
  footerNav,
  getFullAddress,
  getMapEmbedUrl,
  getMapSearchUrl,
  site,
} from "@/lib/site";
import { analyticsDataAttributes } from "@/lib/analytics";

export function Footer() {
  const address = getFullAddress();
  const mapUrl = getMapSearchUrl();

  return (
    <footer data-sticky-cta-exclude className="bg-charcoal text-warmwhite">
      <div className="vv-container py-20 lg:py-24">
        <div className="mb-16 grid gap-8 border-b border-warmwhite/12 pb-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase text-gold">Dragonfly Catering</p>
            <p className="mt-4 max-w-[760px] font-display text-[42px] leading-[0.92] sm:text-[60px] lg:text-[82px]">
              Food is love. Let us feed your moment.
            </p>
          </div>
          <Link
            href="/contact"
            {...analyticsDataAttributes("cta_click", {
              ctaLabel: site.primaryCta,
              ctaLocation: "footer",
            })}
            className="inline-flex min-h-12 items-center justify-center bg-gold px-5 py-3 text-[14px] font-semibold text-plum transition-colors hover:bg-warmwhite"
          >
            {site.primaryCta} <span className="ml-2" aria-hidden>↗</span>
          </Link>
        </div>
        <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Explore */}
          <div>
            <p className="text-[14px] font-semibold uppercase text-gold">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Gallery", href: "/gallery" },
                { label: "Preferred Venues", href: "/preferred-venues" },
                { label: "Service Areas", href: "/service-areas" },
                { label: "Event Space", href: "/dragonfly-event-space" },
                { label: "Thanksgiving Orders", href: "/thanksgiving" },
                { label: "Gift Cards", href: "/gift-cards" },
                { label: "About", href: "/about" },
                { label: "Sample Menus", href: "/sample-menus" },
                { label: "Journal", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-warmwhite/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[14px] font-semibold uppercase text-gold">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {footerNav[0].links.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-warmwhite/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[14px] font-semibold uppercase text-gold">
              Contact
            </p>
            <div className="mt-5 space-y-4 text-[15px] text-warmwhite/75">
              {site.phoneDisplay && site.phone ? (
                <a
                  href={`tel:${site.phone}`}
                  {...analyticsDataAttributes("phone_click")}
                  className="block transition-colors hover:text-gold"
                >
                  {site.phoneDisplay}
                </a>
              ) : (
                <p>By appointment</p>
              )}
              <p>Consultations & tastings</p>
              <a
                href={`mailto:${site.email}`}
                {...analyticsDataAttributes("email_click")}
                className="block transition-colors hover:text-gold"
              >
                {site.email}
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
                {Object.entries(site.social).map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Dragonfly Catering on ${network}`}
                    className="capitalize text-warmwhite underline decoration-warmwhite/30 underline-offset-4 transition-colors hover:text-gold"
                  >
                    {network}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <p className="text-[14px] font-semibold uppercase text-gold">
              Address
            </p>
            <address className="mt-5 not-italic text-[15px] leading-relaxed text-warmwhite/75">
              {site.fullName}
              <br />
              {address}
            </address>
            <iframe
              title={`${site.fullName} map`}
              src={getMapEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-5 h-[240px] w-full border border-warmwhite/15 bg-warmwhite grayscale md:h-[280px] lg:aspect-[4/3] lg:h-auto"
            />
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex bg-warmwhite px-4 py-2.5 text-[13px] font-semibold text-plum transition-colors hover:bg-gold"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <nav
          aria-label="Local catering"
          className="mt-16 grid gap-8 border-t border-warmwhite/10 pt-12 sm:grid-cols-2"
        >
          {footerLocalLinks.map((group) => (
            <div key={group.heading}>
              <p className="text-[14px] font-semibold uppercase text-gold">
                {group.heading}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-warmwhite/75 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-16 flex flex-col items-center border-t border-warmwhite/10 pt-12">
          <Image
            src={assets.logoFooter}
            alt="Dragonfly Catering logo"
            width={420}
            height={277}
            sizes="97px"
            className="h-16 w-auto invert"
          />
          <p className="mt-8 text-center text-xs text-warmwhite/70 sm:text-warmwhite/45">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="mt-3 text-center text-xs text-warmwhite/70 sm:text-warmwhite/45">
            Website created by{" "}
            <a
              href="https://hometownkc.agency/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-warmwhite/65 underline decoration-warmwhite/25 underline-offset-4 transition-colors hover:text-gold"
            >
              Hometown Marketing Agency
            </a>
          </p>
          <Link
            href="/privacy"
            className="mt-3 text-xs text-warmwhite/55 underline decoration-warmwhite/25 underline-offset-4 transition-colors hover:text-gold"
          >
            Privacy Policy
          </Link>
        </div>
      </div>

      <div className="flex justify-center">
        <a
          href="#top"
          aria-label="Back to top"
          className="mb-0 flex h-12 w-24 items-start justify-center border-t border-x border-warmwhite/15 bg-warmwhite/5 pt-3 text-warmwhite transition-colors hover:text-gold"
        >
          <span aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  );
}
