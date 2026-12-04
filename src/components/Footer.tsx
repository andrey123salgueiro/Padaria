import { BUSINESS_INFO } from '../data/bakeryData';

export function Footer() {
  return (
    <footer className="border-t border-[#3D2C24]/10 bg-[#F2E3D5] py-10 text-[#735D52]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-[#3D2C24]">{BUSINESS_INFO.name}</p>
          <p className="mt-1 text-xs">
            {BUSINESS_INFO.address} · {BUSINESS_INFO.hoursSummary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#cardapio" className="hover:text-[#3D2C24]">
            Cardápio
          </a>
          <a href="#fornadas" className="hover:text-[#3D2C24]">
            Fornadas
          </a>
          <a href="#avaliacoes" className="hover:text-[#3D2C24]">
            Avaliações
          </a>
          <a href="#localizacao" className="hover:text-[#3D2C24]">
            Localização
          </a>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#3D2C24] underline decoration-[#D99559] underline-offset-4 hover:text-[#B8743E]"
          >
            {BUSINESS_INFO.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
