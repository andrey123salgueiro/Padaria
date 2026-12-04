import { useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { BUSINESS_INFO, FRIDAY_PEAK_HOURS } from '../data/bakeryData';
import { BlurText } from './reactbits/BlurText';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function PeakHoursSection() {
  const [selectedHourIdx, setSelectedHourIdx] = useState(4); // 18h peak highlighted by default
  const activeSlot = FRIDAY_PEAK_HOURS[selectedHourIdx];

  return (
    <section
      id="fornadas"
      className="border-b border-[#3D2C24]/10 bg-[#F2E3D5] py-16 text-[#3D2C24] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8743E]">
            Fornadas e movimento
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#3D2C24] [text-wrap:balance]">
            <SplitText text="Horários de pico e saídas do forno." />
          </h2>
          <BlurText
            text="Confira os horários de maior procura às sextas-feiras para garantir seu pão francês quentinho ou evitar filas no balcão."
            className="mt-2.5 text-sm leading-relaxed text-[#624E44] sm:text-base"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Interactive Peak Hours Chart (7 cols) */}
          <SpotlightCard
            className="rounded-2xl border border-[#3D2C24]/10 bg-[#FAF3EA] p-6 sm:p-8 lg:col-span-7"
            spotlightColor="rgba(217, 149, 89, 0.16)"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#3D2C24]/10 pb-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#3D2C24]">
                  Horários de pico — Sextas-feiras
                </h3>
                <p className="mt-1 text-xs text-[#735D52]">
                  Selecione um horário abaixo para ver o movimento e a fornada esperada
                </p>
              </div>
              <span className="text-xs font-semibold text-[#B8743E] tabular-nums">
                06:00 · 09:00 · 12:00 · 15:00 · 18:00 · 21:00
              </span>
            </div>

            {/* Interactive Bar Chart */}
            <div className="mt-8 grid grid-cols-6 items-end gap-3 sm:gap-5">
              {FRIDAY_PEAK_HOURS.map((slot, idx) => {
                const isSelected = idx === selectedHourIdx;
                return (
                  <button
                    key={slot.hour}
                    type="button"
                    onClick={() => setSelectedHourIdx(idx)}
                    aria-pressed={isSelected}
                    className="group flex flex-col items-center gap-3 focus-visible:outline-none cursor-pointer"
                  >
                    <div className="flex h-40 w-full items-end justify-center rounded-lg bg-[#F0E3D3] p-1.5 ring-1 ring-[#3D2C24]/8 transition-colors duration-150 group-hover:ring-[#D99559]/60">
                      <div
                        className={`w-full rounded-md transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#D99559]'
                            : 'bg-[#DFC6AD] group-hover:bg-[#CEAC8B]'
                        }`}
                        style={{ height: `${slot.level}%` }}
                      />
                    </div>
                    <span
                      className={`text-xs font-semibold tabular-nums transition-colors ${
                        isSelected ? 'text-[#9E5E2D]' : 'text-[#735D52] group-hover:text-[#3D2C24]'
                      }`}
                    >
                      {slot.hour}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Hour Readout */}
            <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#3D2C24]/10 pt-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B8743E] tabular-nums">
                  <span>{activeSlot.hour}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSlot.label}</span>
                </div>
                <p className="mt-1 text-sm text-[#3D2C24]">{activeSlot.batch}</p>
              </div>
            </div>
          </SpotlightCard>

          {/* Right: Daily Schedule & Instagram (5 cols) */}
          <SpotlightCard
            className="rounded-2xl border border-[#3D2C24]/10 bg-[#FAF3EA] p-6 sm:p-8 lg:col-span-5"
            spotlightColor="rgba(217, 149, 89, 0.16)"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B8743E]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Atendimento diário</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#3D2C24]">
                  {BUSINESS_INFO.hoursSummary}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#624E44]">
                  Atendimento presencial no balcão até as 20h00. Para encomendas de pães doces,
                  roscas ou bolos sob medida, acompanhe e envie mensagem pelo nosso Instagram.
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#3D2C24]/10 pt-5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#735D52]">Funcionamento</dt>
                    <dd className="font-semibold text-[#3D2C24] tabular-nums">06:00 – 20:00</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#735D52]">Bairro</dt>
                    <dd className="font-semibold text-[#3D2C24]">Cj Novo Centauro II</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#735D52]">Código Plus</dt>
                    <dd className="font-semibold text-[#3D2C24] tabular-nums">
                      {BUSINESS_INFO.shortPlusCode}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-2">
                <Magnet className="w-full">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4A362C] px-5 py-3 text-sm font-semibold text-[#FCF7F0] transition-colors duration-150 hover:bg-[#5E463A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559]"
                  >
                    <span>Acompanhar {BUSINESS_INFO.instagramHandle}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#ECC196]" aria-hidden="true" />
                  </a>
                </Magnet>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
