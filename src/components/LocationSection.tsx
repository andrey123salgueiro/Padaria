import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, Share2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';
import { BlurText } from './reactbits/BlurText';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function LocationSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${BUSINESS_INFO.name} — ${BUSINESS_INFO.address}`);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: BUSINESS_INFO.name,
      text: `${BUSINESS_INFO.name} — ${BUSINESS_INFO.address} (${BUSINESS_INFO.hoursSummary})`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareData.text} · ${BUSINESS_INFO.mapsUrl}`);
      setSharedFeedback(true);
      setTimeout(() => setSharedFeedback(false), 2400);
    } catch {
      setSharedFeedback(true);
      setTimeout(() => setSharedFeedback(false), 2400);
    }
  };

  return (
    <section id="localizacao" className="bg-[#FCF7F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SpotlightCard
          className="rounded-2xl border border-[#3D2C24]/10 bg-[#F5ECE0] p-6 sm:p-10"
          spotlightColor="rgba(217, 149, 89, 0.14)"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8743E]">
                Onde estamos
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#3D2C24] [text-wrap:balance]">
                <SplitText text="Visite a Padaria Pão Doce." />
              </h2>
              <BlurText
                text="Fácil acesso no Conjunto Novo Centauro II, em Arapongas. Passe para tomar um café ou buscar o pão quente da tarde."
                className="mt-3 max-w-xl text-sm leading-relaxed text-[#735D52] sm:text-base"
              />

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#3D2C24]/10 pt-6 text-sm sm:grid-cols-3">
                <div className="sm:col-span-3">
                  <dt className="text-xs font-medium text-[#735D52]">Endereço completo</dt>
                  <dd className="mt-1 font-medium text-[#3D2C24]">{BUSINESS_INFO.address}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#735D52]">Plus Code</dt>
                  <dd className="mt-1 font-medium text-[#3D2C24] tabular-nums">
                    {BUSINESS_INFO.shortPlusCode} · Arapongas
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#735D52]">CEP</dt>
                  <dd className="mt-1 font-medium text-[#3D2C24] tabular-nums">
                    {BUSINESS_INFO.postalCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#735D52]">Atendimento</dt>
                  <dd className="mt-1 font-medium text-[#3D2C24] tabular-nums">
                    {BUSINESS_INFO.hoursSummary}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-6 lg:pl-6">
              <Magnet className="w-full">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4A362C] px-5 py-3.5 text-sm font-semibold text-[#FCF7F0] transition-colors duration-150 hover:bg-[#5E463A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559]"
                >
                  <MapPin className="h-4 w-4 text-[#ECC196]" aria-hidden="true" />
                  <span>Abrir rotas no Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnet>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#3D2C24]/15 bg-[#FCF7F0] px-4 py-3 text-xs font-semibold text-[#3D2C24] transition-colors duration-150 hover:border-[#D99559] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B8743E]" aria-hidden="true" />
                      <span>Endereço copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#735D52]" aria-hidden="true" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#3D2C24]/15 bg-[#FCF7F0] px-4 py-3 text-xs font-semibold text-[#3D2C24] transition-colors duration-150 hover:border-[#D99559] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {sharedFeedback ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B8743E]" aria-hidden="true" />
                      <span>Link copiado</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5 text-[#735D52]" aria-hidden="true" />
                      <span>Compartilhar</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
