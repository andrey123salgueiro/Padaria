import { useState } from 'react';
import { Coffee, Croissant, Plus, ShoppingBag } from 'lucide-react';
import {
  BAKERY_MENU,
  type BakeryItem,
  MENU_CATEGORIES,
  type MenuCategory,
} from '../data/bakeryData';
import { BlurText } from './reactbits/BlurText';
import { PixelCard } from './reactbits/PixelCard';
import { SplitText } from './reactbits/SplitText';
import { TiltedCard } from './reactbits/TiltedCard';

interface MenuShowcaseProps {
  onAddItem: (item: BakeryItem) => void;
  bagQuantities: Record<string, number>;
  onOpenBag: () => void;
}

function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function SecondaryIllustration({ variant }: { variant?: 'coffee' | 'cheese-bread' }) {
  if (variant === 'coffee') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4E7DA] to-[#EAD7C4] p-6">
        <svg
          viewBox="0 0 240 160"
          className="h-32 w-44 text-[#4A362C]"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="120" cy="134" rx="64" ry="12" fill="#D99559" fillOpacity="0.22" />
          <path
            d="M72 64h84v40c0 18-16 28-42 28s-42-10-42-28V64z"
            fill="#FCF7F0"
            stroke="#4A362C"
            strokeWidth="2.5"
          />
          <path
            d="M156 74h12c10 0 18 7 18 17s-8 17-18 17h-12"
            stroke="#4A362C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse cx="114" cy="64" rx="42" ry="9" fill="#6D4B3B" />
          <path
            d="M96 42c-4-9 6-14 2-22M116 40c-4-9 6-14 2-22M134 44c-4-9 6-14 2-22"
            stroke="#D99559"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute bottom-3 right-3 text-[11px] font-medium text-[#735D52]">
          Passado na hora
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F6EAD9] to-[#EDE0CB] p-6">
      <svg
        viewBox="0 0 240 160"
        className="h-32 w-44"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="120" cy="128" rx="74" ry="14" fill="#D99559" fillOpacity="0.2" />
        <circle cx="88" cy="100" r="24" fill="#ECC196" stroke="#4A362C" strokeWidth="2.2" />
        <circle cx="150" cy="102" r="22" fill="#E3B180" stroke="#4A362C" strokeWidth="2.2" />
        <circle cx="118" cy="76" r="26" fill="#F2CEAA" stroke="#4A362C" strokeWidth="2.2" />
        <path
          d="M106 68c6-5 17-5 24 0"
          stroke="#9E5E2D"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M78 96c5-4 13-4 19 0"
          stroke="#9E5E2D"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute bottom-3 right-3 text-[11px] font-medium text-[#735D52]">
        Assado no dia
      </span>
    </div>
  );
}

export function MenuShowcase({ onAddItem, bagQuantities, onOpenBag }: MenuShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    selectedCategory === 'all'
      ? BAKERY_MENU
      : BAKERY_MENU.filter((item) => item.category === selectedCategory);

  const totalBagCount = Object.values(bagQuantities).reduce((acc, qty) => acc + qty, 0);

  return (
    <section id="cardapio" className="border-b border-[#3D2C24]/10 bg-[#FCF7F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8743E]">
              Vitrine do dia
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#3D2C24] [text-wrap:balance]">
              <SplitText text="Da fornada matinal ao café da tarde." />
            </h2>
            <BlurText
              text="Monte sua lista de retirada no balcão ou confira os destaques que saem quentinhos todos os dias."
              className="mt-2.5 text-sm leading-relaxed text-[#735D52] sm:text-base"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Functional Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filtrar itens da padaria"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F2E7D8] p-1"
            >
              {MENU_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559] ${
                      active
                        ? 'bg-[#4A362C] text-[#FCF7F0] shadow-sm'
                        : 'text-[#735D52] hover:text-[#3D2C24]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {totalBagCount > 0 && (
              <button
                type="button"
                onClick={onOpenBag}
                className="inline-flex items-center gap-2 rounded-lg border border-[#3D2C24]/15 bg-white px-4 py-2 text-xs font-semibold text-[#3D2C24] transition-colors duration-150 hover:border-[#D99559] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#B8743E]" aria-hidden="true" />
                <span>Ver sacola ({totalBagCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Product Grid with PixelCard */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleItems.map((item) => {
            const qty = bagQuantities[item.id] ?? 0;
            const hasPhoto = Boolean(item.image) && !failedImages[item.id];

            return (
              <PixelCard
                key={item.id}
                gap={7}
                speed={32}
                colors="#EFE2D0,#E7CEB2,#DFB88D,#D99559"
                noFocus
                className="group flex flex-col rounded-2xl border border-[#3D2C24]/10 bg-[#F5ECE0] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <article className="flex h-full flex-col">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE0CF]">
                    {hasPhoto ? (
                      <TiltedCard className="h-full w-full" maxTilt={3.5}>
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </TiltedCard>
                    ) : item.svgVariant ? (
                      <SecondaryIllustration variant={item.svgVariant} />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EDE0CF] p-6 text-center">
                        {item.category === 'bolos-cafe' ? (
                          <Coffee className="mb-2 h-8 w-8 text-[#B8743E]" aria-hidden="true" />
                        ) : (
                          <Croissant className="mb-2 h-8 w-8 text-[#B8743E]" aria-hidden="true" />
                        )}
                        <span className="font-display text-base font-medium text-[#3D2C24]">
                          {item.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#735D52]">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.availability}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#3D2C24]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#735D52]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#3D2C24]/10 pt-4">
                      <div className="tabular-nums">
                        <span className="text-base font-bold text-[#3D2C24]">
                          {formatBRL(item.price)}
                        </span>
                        <span className="ml-1 text-xs text-[#735D52]">/ {item.unit}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddItem(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#4A362C] px-3.5 py-2 text-xs font-semibold text-[#FCF7F0] transition-colors duration-150 hover:bg-[#D99559] hover:text-[#3D2C24] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{qty > 0 ? `Adicionar (${qty})` : 'Adicionar'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </PixelCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
