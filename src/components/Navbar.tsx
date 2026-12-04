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
    <header className="sticky top-0 z-40 w-full border-b border-[#3D2C24]/10 bg-[#FCF7F0]/94 backdrop-blur-md">
      <div
        ref={containerRef}
        className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Menu Button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="header-nav-menu"
            className="inline-flex items-center gap-2 rounded-lg border border-[#3D2C24]/12 bg-[#F3E8DA] px-3.5 py-2 text-xs font-semibold text-[#3D2C24] transition-colors duration-150 hover:bg-[#EAD9C5] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559]"
          >
            {menuOpen ? (
              <X className="h-4 w-4 text-[#3D2C24]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 text-[#3D2C24]" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>

        {/* Center: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="font-display text-lg font-semibold tracking-tight text-[#3D2C24] whitespace-nowrap shrink-0 sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559] rounded-sm"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Right: Primary Action */}
        <div className="flex items-center shrink-0">
          {bagCount > 0 ? (
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 rounded-lg bg-[#4A362C] px-3.5 py-2 text-xs font-semibold text-[#FCF7F0] transition-colors duration-150 hover:bg-[#5E463A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559] cursor-pointer sm:px-4"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#ECC196]" aria-hidden="true" />
              <span>Encomenda ({bagCount})</span>
            </button>
          ) : (
            <a
              href="#localizacao"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4A362C] px-3.5 py-2 text-xs font-semibold text-[#FCF7F0] transition-colors duration-150 hover:bg-[#5E463A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559] sm:px-4"
            >
              <MapPin className="h-3.5 w-3.5 text-[#ECC196]" aria-hidden="true" />
              <span>Como chegar</span>
            </a>
          )}
        </div>

        {/* Left-anchored Dropdown Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="header-nav-menu"
              aria-label="Navegação principal"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-4 top-[calc(100%+6px)] w-64 origin-top-left rounded-xl border border-[#3D2C24]/12 bg-[#FCF7F0] p-2 shadow-[0_16px_36px_rgba(61,44,36,0.14)] sm:left-6 lg:left-8"
            >
              <div className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#3D2C24] transition-colors duration-150 hover:bg-[#F3E8DA]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-2 border-t border-[#3D2C24]/10 pt-2">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-semibold text-[#735D52] transition-colors duration-150 hover:bg-[#F3E8DA] hover:text-[#3D2C24]"
                >
                  <span>Instagram {BUSINESS_INFO.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#B8743E]" aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
