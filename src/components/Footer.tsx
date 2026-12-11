import Link from './ui/Link';

const links = [
  { href: '/home', label: 'Home' },
  { href: '/product', label: 'Product' },
  { href: '/mission', label: 'Mission' },
  { href: '/team', label: 'Team' },
  { href: '/terms', label: 'Terms of Service' },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-brand-light text-brand-dark">
      <div className="container py-10 lg:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <Link href="/home" aria-label="4Tn LLC Home">
              <img src="/4tn-logo.png" alt="4Tn LLC logo" className="mb-4 h-10 w-auto object-contain" />
            </Link>
            <p className="text-sm leading-relaxed">
              4Tn LLC is developing the Rapid Frost Remover, a windshield wiper attachment concept designed to help with ice and snow.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-brand-dark hover:text-brand-primary hover:underline">
                {link.label}
              </Link>
            ))}
            <Link href="/preorder" className="text-sm font-semibold text-brand-primary hover:underline">Pre-order</Link>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-gray-200 pt-6 text-xs text-brand-dark/70 sm:flex-row sm:justify-between">
          <p>© 2026 4Tn LLC. All rights reserved.</p>
          <p>Design intentions only — not a verified product. Preliminary estimates subject to change.</p>
        </div>
      </div>
    </footer>
  );
}
