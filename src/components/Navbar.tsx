import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from './ui/Link';

const navLinks = [
  { href: '/home', label: 'Home' },
  { href: '/product', label: 'Product' },
  { href: '/mission', label: 'Mission' },
  { href: '/team', label: 'Team' },
  { href: '/terms', label: 'Terms of Service' },
];

export default function Navbar({
  announcementVisible,
  currentPath = '/home',
}: {
  announcementVisible: boolean;
  currentPath?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`fixed left-0 right-0 z-50 border-b border-gray-200/80 bg-white/95 shadow-sm backdrop-blur-md ${announcementVisible ? 'top-12' : 'top-0'}`}>
      <div className="container">
        <div className="flex h-20 items-center justify-between lg:h-24">
          <Link href="/home" className="flex items-center gap-3" aria-label="4Tn LLC Home">
            <img src="/4tn-logo.png" alt="4Tn LLC logo" className="h-10 w-auto object-contain transition-transform hover:scale-105" />
          </Link>

          <div className="hidden items-center gap-2 lg:gap-3 md:flex">
            {navLinks.map((link) => {
              const isActive = link.href === currentPath || (link.href === '/home' && (currentPath === '/' || currentPath === ''));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-all px-3.5 py-2 rounded-xl ${
                    isActive
                      ? 'bg-brand-light text-brand-primary shadow-sm font-bold'
                      : 'text-slate-700 hover:text-brand-primary hover:bg-slate-100/70'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/preorder"
              className={`ml-2 btn-primary px-6 py-2.5 text-sm font-bold shadow-md transition-all ${
                currentPath === '/preorder' ? 'ring-2 ring-brand-primary ring-offset-2' : ''
              }`}
            >
              Pre-order
            </Link>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl text-brand-dark hover:bg-gray-100 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-b border-gray-200 bg-white md:hidden animate-fade-in shadow-xl">
          <div className="container py-5">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = link.href === currentPath || (link.href === '/home' && (currentPath === '/' || currentPath === ''));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-3 px-4 text-base font-semibold rounded-xl transition-colors ${
                      isActive
                        ? 'bg-brand-light text-brand-primary font-bold'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/preorder"
                className="btn-primary mt-3 w-full justify-center py-3 text-base"
                onClick={() => setIsOpen(false)}
              >
                Pre-order
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
