import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MapPin, Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS = [
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#fornadas', label: 'Fornadas' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#localizacao', label: 'Localização' },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 sm:px-6 lg:px-8">
      <div
        ref={containerRef}
        className="pointer-events-auto relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 rounded-2xl border border-[#1C1612]/12 bg-[#FAF8F5]/94 px-3.5 shadow-[0_12px_32px_rgba(22,18,14,0.18)] backdrop-blur-md sm:px-5"
      >
        {/* Left: Menu Button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="floating-nav-menu"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1C1612]/12 bg-[#EFEAE2]/85 px-3.5 py-2 text-xs font-semibold text-[#1C1612] transition-colors duration-150 hover:bg-[#E6DFD3] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A36]"
          >
            {menuOpen ? (
              <X className="h-4 w-4 text-[#1C1612]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 text-[#1C1612]" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>

        {/* Center: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="font-display text-lg font-semibold tracking-tight text-[#1C1612] whitespace-nowrap shrink-0 sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A36] rounded-sm"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Right: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {bagCount > 0 ? (
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1C1612] px-3.5 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#332922] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A36] cursor-pointer sm:px-4"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#E5B363]" aria-hidden="true" />
              <span>Encomenda ({bagCount})</span>
            </button>
          ) : (
            <a
              href="#localizacao"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1612] px-3.5 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#332922] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A36] sm:px-4"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E5B363]" aria-hidden="true" />
              <span>Como chegar</span>
            </a>
          )}
        </div>

        {/* Left-anchored Floating Menu Popover */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="floating-nav-menu"
              aria-label="Navegação principal"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-[calc(100%+10px)] w-64 origin-top-left rounded-2xl border border-[#1C1612]/12 bg-[#FAF8F5] p-2 shadow-[0_18px_40px_rgba(22,18,14,0.22)]"
            >
              <div className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#1C1612] transition-colors duration-150 hover:bg-[#EFEAE2]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-2 border-t border-[#1C1612]/10 pt-2">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#655B52] transition-colors duration-150 hover:bg-[#EFEAE2] hover:text-[#1C1612]"
                >
                  <span>Instagram {BUSINESS_INFO.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9B631B]" aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
