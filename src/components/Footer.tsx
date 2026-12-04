import { BUSINESS_INFO } from '../data/bakeryData';

export function Footer() {
  return (
    <footer className="border-t border-[#1C1612]/10 bg-[#F2EFE9] py-10 text-[#655B52]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-[#1C1612]">{BUSINESS_INFO.name}</p>
          <p className="mt-1 text-xs">
            {BUSINESS_INFO.address} · {BUSINESS_INFO.hoursSummary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#cardapio" className="hover:text-[#1C1612]">
            Cardápio
          </a>
          <a href="#fornadas" className="hover:text-[#1C1612]">
            Fornadas
          </a>
          <a href="#avaliacoes" className="hover:text-[#1C1612]">
            Avaliações
          </a>
          <a href="#localizacao" className="hover:text-[#1C1612]">
            Localização
          </a>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1C1612] underline decoration-[#C88A36] underline-offset-4 hover:text-[#9B631B]"
          >
            {BUSINESS_INFO.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
