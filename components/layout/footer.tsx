import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Logo } from '@/components/ui/logo';
import { siteConfig } from '@/lib/utils';

const SITE_MAP = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about' },
  { label: 'Strategy', href: '/strategy' },
  { label: 'Current Offerings', href: '/offerings' },
  { label: 'News & Insights', href: '/news' }
];

const IMPORTANT_LINKS = [
  { label: 'Submit Your Application', href: '/contact' },
  { label: 'Frequently Asked Questions', href: '/faq' },
  { label: 'Investor Accreditation', href: '/investor-portal' }
];

const GENERAL_INFO = [
  { label: 'Schedule a Call', href: '/contact' },
  { label: 'Contact us', href: '/contact' },
  { label: 'Biolexa (our brand)', href: '/biolexa' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' }
];

export function Footer() {
  return (
    <footer className="mt-20 bg-ink-50/70 pt-16 pb-8">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm font-serif text-2xl leading-tight text-ink-800">
              From Insight to <span className="italic text-sage-600">Income</span>:
              Invest Smart, Invest Real.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              Curating institutional-grade real estate in the Himalayan
              foothills for India&apos;s next generation of investors.
            </p>
          </div>

          <FooterColumn title="Site map" links={SITE_MAP} />
          <FooterColumn title="Important Links" links={IMPORTANT_LINKS} />
          <FooterColumn title="General Information" links={GENERAL_INFO} />
        </div>

        <div className="mt-12 grid gap-6 border-t border-ink-100 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          <ContactItem
            icon={<MapPin className="h-4 w-4" />}
            label="Registered Office"
            value={`${siteConfig.address.building}, ${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.district}, ${siteConfig.address.state} ${siteConfig.address.pin}`}
          />
          <ContactItem
            icon={<Mail className="h-4 w-4" />}
            label="Email"
            value={siteConfig.email}
            href={`mailto:${siteConfig.email}`}
          />
          <ContactItem
            icon={<Phone className="h-4 w-4" />}
            label="Phone"
            value={siteConfig.phone}
            href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
          />
        </div>

        <div className="mt-10 rounded-xl border border-ink-100 bg-white px-5 py-4 text-xs leading-relaxed text-ink-500">
          <strong className="text-ink-700">BioLexa (Aura)</strong> is a wellness,
          hospitality and lifestyle division of {siteConfig.legalName} and is
          the official display name used by us on{' '}
          <strong className="text-ink-700">WhatsApp Business </strong> and other
          customer-facing channels. Both &quot;Aura Landmark&quot; and
          &quot;BioLexa (Aura)&quot; refer to the same legal entity registered at the
          address above.
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-6 border-t border-ink-100 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
            &nbsp;·&nbsp; Also operating as <strong>Biolexa</strong>.
          </p>
          <div className="flex items-center gap-5 text-sm text-ink-600">
            <Link href={siteConfig.social.facebook} aria-label="Facebook" className="hover:text-ink-800">
              <Facebook className="h-4 w-4" />
            </Link>
            <Link href={siteConfig.social.instagram} aria-label="Instagram" className="hover:text-ink-800">
              <Instagram className="h-4 w-4" />
            </Link>
            <Link href={siteConfig.social.linkedin} aria-label="LinkedIn" className="hover:text-ink-800">
              <Linkedin className="h-4 w-4" />
            </Link>
            <Link href={siteConfig.social.youtube} aria-label="YouTube" className="hover:text-ink-800">
              <Youtube className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="font-serif text-base font-semibold text-ink-800">
        {title}
      </h4>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-ink-500 transition-colors hover:text-ink-800"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const body = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sage-600 shadow-sm">
        {icon}
      </span>
      <div>
        <div className="text-[11px] font-medium uppercase tracking-wider text-ink-400">
          {label}
        </div>
        <div className="mt-0.5 text-sm text-ink-700">{value}</div>
      </div>
    </>
  );
  return href ? (
    <a href={href} className="flex items-start gap-3 hover:text-ink-900">
      {body}
    </a>
  ) : (
    <div className="flex items-start gap-3">{body}</div>
  );
}
