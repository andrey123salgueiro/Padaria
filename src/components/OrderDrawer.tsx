import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import { type BakeryItem, BUSINESS_INFO } from '../data/bakeryData';

export interface BagEntry {
  item: BakeryItem;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: BagEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onClearBag: () => void;
}

function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function OrderDrawer({
  isOpen,
  onClose,
  entries,
  onUpdateQty,
  onClearBag,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [pickupTime, setPickupTime] = useState('17:30');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedSummary, setConfirmedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  if (!isOpen) return null;

  const subtotal = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (entries.length === 0) return;
    if (customerName.trim().length < 2) {
      setErrorMsg('Informe seu nome para preparar o resumo da encomenda.');
      return;
    }

    const lines = entries.map(
      (entry) => `- ${entry.quantity}x ${entry.item.name} (${formatBRL(entry.item.price * entry.quantity)})`
    );
    const summary = `Olá, Padaria Pão Doce! Pedido para retirada no balcão:\nNome: ${customerName.trim()}\nHorário estimado: ${pickupTime}\n${lines.join('\n')}\nTotal estimado: ${formatBRL(subtotal)}`;

    setErrorMsg('');
    setConfirmedSummary(summary);
  };

  const handleCopySummary = async () => {
    if (!confirmedSummary) return;
    try {
      await navigator.clipboard.writeText(confirmedSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#16120E]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de encomenda"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF8F5] text-[#1C1612] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#1C1612]/10 px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1C1612]">
              Sua lista de encomenda
            </h2>
            <p className="text-xs text-[#655B52]">Retirada em R. Saíra da Serra, 214</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="rounded-lg p-2 text-[#655B52] transition-colors hover:bg-[#EFEAE2] hover:text-[#1C1612] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedSummary ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#C88A36]/40 bg-[#F2EFE9] p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1612]">
                  <Check className="h-4 w-4 text-[#9B631B]" aria-hidden="true" />
                  <span>Lista pronta para enviar</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#655B52]">
                  Copie o resumo abaixo e envie para nosso perfil no Instagram ou apresente na hora da retirada.
                </p>
                <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#1C1612]/10 bg-white p-3 font-sans text-xs leading-relaxed text-[#1C1612]">
                  {confirmedSummary}
                </pre>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1C1612] px-4 py-3 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#332922] cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-4 w-4 text-[#E5B363]" aria-hidden="true" />
                      <span>Resumo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar resumo do pedido</span>
                    </>
                  )}
                </button>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1C1612]/15 bg-white px-4 py-3 text-xs font-semibold text-[#1C1612] transition-colors hover:border-[#C88A36]"
                >
                  <span>Abrir {BUSINESS_INFO.instagramHandle} no Instagram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmedSummary(null);
                    onClearBag();
                    onClose();
                  }}
                  className="mt-2 text-xs font-medium text-[#655B52] underline underline-offset-4 hover:text-[#1C1612] cursor-pointer"
                >
                  Limpar lista e voltar ao cardápio
                </button>
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-lg font-medium text-[#1C1612]">
                Sua lista está vazia
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#655B52]">
                Adicione pães doces, pão francês ou bolos do cardápio para organizar sua retirada.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-b border-[#1C1612]/10 pb-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-[#1C1612]">{item.name}</p>
                    <p className="mt-0.5 text-xs text-[#655B52] tabular-nums">
                      {formatBRL(item.price)} / {item.unit}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Diminuir quantidade de ${item.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[#1C1612]/15 bg-white text-[#1C1612] hover:bg-[#EFEAE2] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Aumentar quantidade de ${item.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[#1C1612]/15 bg-white text-[#1C1612] hover:bg-[#EFEAE2] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}

              <form onSubmit={handleConfirm} className="space-y-4 pt-2">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-semibold text-[#1C1612]">
                    Nome para retirada
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome"
                    className="mt-1.5 w-full rounded-lg border border-[#1C1612]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1612] focus:border-[#C88A36] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="order-time" className="block text-xs font-semibold text-[#1C1612]">
                    Horário previsto (até 20:00)
                  </label>
                  <input
                    id="order-time"
                    type="time"
                    min="06:00"
                    max="20:00"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C1612]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1612] tabular-nums focus:border-[#C88A36] focus:outline-none"
                  />
                </div>

                {errorMsg && <p className="text-xs font-medium text-[#A43224]">{errorMsg}</p>}

                <div className="flex items-center justify-between border-t border-[#1C1612]/10 pt-4">
                  <span className="text-sm font-medium text-[#655B52]">Total estimado</span>
                  <span className="font-display text-2xl font-semibold text-[#1C1612] tabular-nums">
                    {formatBRL(subtotal)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClearBag}
                    aria-label="Limpar lista"
                    className="inline-flex items-center justify-center rounded-lg border border-[#1C1612]/15 bg-white p-3 text-[#655B52] hover:text-[#1C1612] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-[#1C1612] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#332922] cursor-pointer"
                  >
                    Gerar resumo do pedido
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
