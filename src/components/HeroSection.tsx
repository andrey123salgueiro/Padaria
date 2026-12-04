import { useState } from 'react';
import { ArrowUpRight, Croissant, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';
import { AuroraBackground } from './reactbits/AuroraBackground';
import { BlurText } from './reactbits/BlurText';
import { CircularText } from './reactbits/CircularText';
import { CountUp } from './reactbits/CountUp';
import { Magnet } from './reactbits/Magnet';
import { ShinyText } from './reactbits/ShinyText';
import { SplitText } from './reactbits/SplitText';
import { TiltedCard } from './reactbits/TiltedCard';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="topo" className="relative overflow-hidden bg-[#16120E] text-[#FAF8F5]">
      <AuroraBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pb-16 lg:pt-28">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#D5C9BC]">
                <span>Conjunto Novo Centauro II</span>
                <span aria-hidden="true">·</span>
                <span>Arapongas, PR</span>
                <span aria-hidden="true">·</span>
                <ShinyText text={BUSINESS_INFO.hoursSummary} className="font-semibold" />
              </div>

              <h1 className="font-display max-w-2xl text-[clamp(2.35rem,4.3vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-[#FAF8F5] [text-wrap:balance]">
                <SplitText
                  text="Pão quente, massa macia e sabor de padaria de verdade."
                  immediate
                />
              </h1>

              <BlurText
                text="Na Rua Saíra da Serra, 214, cada fornada sai dourada para acompanhar o café da manhã, o lanche da tarde e a mesa da família."
                className="mt-5 max-w-xl text-base leading-relaxed text-[#D5C9BC] sm:text-lg"
                immediate
              />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Magnet>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C88A36] px-5 py-3 text-sm font-semibold text-[#16120E] transition-colors duration-150 hover:bg-[#D89A45] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B363]"
                >
                  <span>Traçar rota no Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnet>

              <a
                href="#cardapio"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#FAF8F5] underline decoration-[#C88A36]/70 underline-offset-4 transition-colors duration-150 hover:text-[#E5B363] whitespace-nowrap shrink-0"
              >
                <span>Ver cardápio do dia</span>
              </a>
            </div>
          </div>

          {/* Right Featured Visual Showcase (TiltedCard + CircularText) */}
          <div className="relative lg:col-span-6">
            <TiltedCard className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[430px]" maxTilt={4}>
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#231C16]">
                {!heroImgFailed ? (
                  <img
                    src={BUSINESS_INFO.heroImage}
                    alt="Balcão da Padaria Pão Doce com pães franceses crocantes e pães doces com creme e coco"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full origin-bottom scale-[1.24] object-cover object-bottom"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B221A] to-[#16120E] p-8 text-center">
                    <Croissant className="mb-3 h-12 w-12 text-[#C88A36]" aria-hidden="true" />
                    <p className="font-display text-xl text-[#FAF8F5]">Fornada Artesanal</p>
                    <p className="mt-1 text-sm text-[#D5C9BC]">Padaria Pão Doce · Arapongas, PR</p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16120E]/90 via-[#16120E]/20 to-transparent"
                />

                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#E5B363]">
                      Vitrine da manhã · Forno de lastro
                    </p>
                    <p className="mt-1 font-display text-lg font-medium text-[#FAF8F5]">
                      Pão francês crocante e pão doce artesanal
                    </p>
                  </div>

                  <div className="hidden sm:block text-[#E5B363]/90">
                    <CircularText
                      text="PADARIA PÃO DOCE • ARAPONGAS PR • "
                      size={88}
                    />
                  </div>
                </div>
              </div>
            </TiltedCard>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#1B1612] px-5 py-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#D5C9BC]">
              <span>Avaliação no Google</span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold text-[#FAF8F5]">
                <CountUp to={5} decimals={1} decimalSeparator="," />
              </span>
              <span className="inline-flex items-center gap-0.5 text-[#E5B363]" aria-label="5 de 5 estrelas">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              <span className="text-xs text-[#B3A699] tabular-nums">({BUSINESS_INFO.reviewCount} avaliações)</span>
            </div>
          </div>

          <div className="bg-[#1B1612] px-5 py-4">
            <div className="text-xs font-medium text-[#D5C9BC]">Horário de hoje</div>
            <div className="mt-1.5 font-display text-2xl font-semibold text-[#FAF8F5] tabular-nums">
              {BUSINESS_INFO.openingRange}
            </div>
            <p className="mt-0.5 text-xs text-[#B3A699]">Aberto · Fecha às 20:00</p>
          </div>

          <div className="bg-[#1B1612] px-5 py-4">
            <div className="text-xs font-medium text-[#D5C9BC]">Endereço</div>
            <div className="mt-1.5 font-display text-lg font-semibold text-[#FAF8F5]">
              R. Saíra da Serra, 214
            </div>
            <p className="mt-0.5 text-xs text-[#B3A699]">Cj Novo Centauro II · {BUSINESS_INFO.shortPlusCode}</p>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#1B1612] px-5 py-4 transition-colors duration-150 hover:bg-[#241D17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5B363]"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[#D5C9BC]">
              <span>Instagram oficial</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E5B363] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>
            <div className="mt-1.5 font-display text-lg font-semibold text-[#FAF8F5]">
              {BUSINESS_INFO.instagramHandle}
            </div>
            <p className="mt-0.5 text-xs text-[#B3A699]">Fornadas e novidades diárias</p>
          </a>
        </div>
      </div>
    </section>
  );
}
