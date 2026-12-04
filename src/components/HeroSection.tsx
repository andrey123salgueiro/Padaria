import { ArrowUpRight, Star } from 'lucide-react';
import { BAKERY_MENU, BUSINESS_INFO } from '../data/bakeryData';
import { BlurText } from './reactbits/BlurText';
import { CircularText } from './reactbits/CircularText';
import { CountUp } from './reactbits/CountUp';
import { DriftWall, type DriftTile } from './reactbits/DriftWall';
import { Magnet } from './reactbits/Magnet';
import { ShinyText } from './reactbits/ShinyText';
import { SplitText } from './reactbits/SplitText';

const DRIFT_TILES: DriftTile[] = BAKERY_MENU.filter((item) => Boolean(item.image)).map((item) => ({
  src: item.image!,
  alt: item.name,
}));

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-[#3D2C24]/10 bg-[#F6EAE0] text-[#3D2C24]"
    >
      {/* Interactive 3D DriftWall Background */}
      <div className="absolute inset-0 z-0">
        <DriftWall
          tiles={DRIFT_TILES}
          columns={6}
          tileWidth={210}
          tileHeight={148}
          gap={18}
          radius={16}
          tilt={14}
          turn={-12}
          roll={-2}
          depth={90}
          speed={30}
          variance={0.4}
          parallax={0.55}
          lift={46}
          fade={0.78}
          dim={0.62}
          overlayColor="rgba(246, 234, 224, 0.34)"
        />
      </div>

      {/* Soft Pastel Veil for High-Contrast Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(252,247,240,0.90)_0%,rgba(246,234,224,0.74)_56%,rgba(246,234,224,0.48)_100%)]"
      />

      {/* Foreground Content (pointer-events-none wrapper lets hover reach DriftWall around text) */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pb-20 lg:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#735D52]">
            <span>Conjunto Novo Centauro II</span>
            <span aria-hidden="true">·</span>
            <span>Arapongas, PR</span>
            <span aria-hidden="true">·</span>
            <ShinyText text={BUSINESS_INFO.hoursSummary} className="font-semibold" />
          </div>

          <h1 className="font-display max-w-3xl text-[clamp(2.4rem,4.7vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-[#3D2C24] [text-wrap:balance]">
            <SplitText
              text="Pão quente, massa macia e sabor de padaria de verdade."
              immediate
            />
          </h1>

          <BlurText
            text="Na Rua Saíra da Serra, 214, cada fornada sai dourada para acompanhar o café da manhã, o lanche da tarde e a mesa da família."
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#624E44] sm:text-lg"
            immediate
          />

          <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-5">
            <Magnet>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4A362C] px-6 py-3.5 text-sm font-semibold text-[#FCF7F0] shadow-sm transition-colors duration-150 hover:bg-[#5E463A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559]"
              >
                <span>Traçar rota no Maps</span>
                <ArrowUpRight className="h-4 w-4 text-[#ECC196]" aria-hidden="true" />
              </a>
            </Magnet>

            <a
              href="#cardapio"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FCF7F0]/80 px-4 py-2.5 text-sm font-semibold text-[#3D2C24] underline decoration-[#D99559] underline-offset-4 transition-colors duration-150 hover:bg-[#FCF7F0] hover:text-[#9E5E2D] whitespace-nowrap shrink-0"
            >
              <span>Ver cardápio do dia</span>
            </a>
          </div>

          <div className="mt-8 hidden text-[#9E5E2D]/80 sm:block">
            <CircularText text="PADARIA PÃO DOCE • ARAPONGAS PR • " size={84} />
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip */}
        <div className="pointer-events-auto mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#3D2C24]/12 bg-[#3D2C24]/10 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#FCF7F0]/92 px-5 py-4 backdrop-blur-sm">
            <div className="text-xs font-medium text-[#735D52]">Avaliação no Google</div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold text-[#3D2C24]">
                <CountUp to={5} decimals={1} decimalSeparator="," />
              </span>
              <span className="inline-flex items-center gap-0.5 text-[#D99559]" aria-label="5 de 5 estrelas">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              <span className="text-xs text-[#735D52] tabular-nums">({BUSINESS_INFO.reviewCount} avaliações)</span>
            </div>
          </div>

          <div className="bg-[#FCF7F0]/92 px-5 py-4 backdrop-blur-sm">
            <div className="text-xs font-medium text-[#735D52]">Horário de hoje</div>
            <div className="mt-1.5 font-display text-2xl font-semibold text-[#3D2C24] tabular-nums">
              {BUSINESS_INFO.openingRange}
            </div>
            <p className="mt-0.5 text-xs text-[#735D52]">Aberto · Fecha às 20:00</p>
          </div>

          <div className="bg-[#FCF7F0]/92 px-5 py-4 backdrop-blur-sm">
            <div className="text-xs font-medium text-[#735D52]">Endereço</div>
            <div className="mt-1.5 font-display text-lg font-semibold text-[#3D2C24]">
              R. Saíra da Serra, 214
            </div>
            <p className="mt-0.5 text-xs text-[#735D52]">Cj Novo Centauro II · {BUSINESS_INFO.shortPlusCode}</p>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#FCF7F0]/92 px-5 py-4 backdrop-blur-sm transition-colors duration-150 hover:bg-[#F5ECE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D99559]"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[#735D52]">
              <span>Instagram oficial</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#B8743E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>
            <div className="mt-1.5 font-display text-lg font-semibold text-[#3D2C24]">
              {BUSINESS_INFO.instagramHandle}
            </div>
            <p className="mt-0.5 text-xs text-[#735D52]">Fornadas e novidades diárias</p>
          </a>
        </div>
      </div>
    </section>
  );
}
