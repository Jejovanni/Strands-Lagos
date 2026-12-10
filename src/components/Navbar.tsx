import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#/gallery', label: 'Gallery' },
  { href: '#/about', label: 'About us' },
  { href: '#/contact', label: 'Contact' },
];

export function Navbar({ cartCount, onOpenBag }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setIsMobileMenuOpen(false);
    window.addEventListener('hashchange', closeMenu);
    return () => window.removeEventListener('hashchange', closeMenu);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E4DAD0] bg-[#FAF7F2]/90 backdrop-blur-md transition-colors duration-200 dark:border-[#241F1C] dark:bg-[#0E0C0B]/90">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-6 lg:gap-8 lg:px-10">
        {/* Zone 1: Official Strands Lagos transparent brown logo */}
        <a
          href="#top"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Strands Lagos home"
          className="inline-flex shrink-0 items-center transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734B30] dark:focus-visible:outline-[#C59B76]"
        >
          <img
            src="/assets/strands-logo-brown.png"
            alt="Strands Lagos"
            referrerPolicy="no-referrer"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links (desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B5D52] dark:text-[#A99B8E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors duration-150 hover:text-[#1F1916] dark:hover:text-[#F5EFE8] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Bag action & mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex min-h-[40px] items-center gap-2.5 rounded-md bg-[#1F1916] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF7F2] transition-all duration-150 hover:bg-[#734B30] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:bg-[#F5EFE8] dark:text-[#0E0C0B] dark:hover:bg-[#C59B76] dark:focus-visible:outline-[#C59B76] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-md border border-[#E4DAD0] text-[#1F1916] transition-colors hover:bg-[#F1EAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#734B30] dark:border-[#241F1C] dark:text-[#F5EFE8] dark:hover:bg-[#171412] dark:focus-visible:outline-[#C59B76] md:hidden cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#E4DAD0] bg-[#FAF7F2] px-6 py-4 dark:border-[#241F1C] dark:bg-[#0E0C0B] md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#6B5D52] transition-colors hover:bg-[#F1EAE0] hover:text-[#1F1916] dark:text-[#A99B8E] dark:hover:bg-[#171412] dark:hover:text-[#F5EFE8]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
