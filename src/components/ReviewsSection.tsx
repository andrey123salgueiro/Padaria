import { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { type CustomerReview, INITIAL_REVIEWS } from '../data/bakeryData';
import { BlurText } from './reactbits/BlurText';
import { CountUp } from './reactbits/CountUp';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function ReviewsSection() {
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const avgScore =
    reviews.reduce((sum, r) => sum + r.overallScore, 0) / Math.max(reviews.length, 1);

  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.overallScore) === stars).length;
    const pct = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0;
    return { stars, count, pct };
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = authorName.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2) {
      setFormError('Informe seu nome para publicar a avaliação.');
      return;
    }
    if (trimmedComment.length < 6) {
      setFormError('Escreva um breve comentário sobre os pães ou o atendimento.');
      return;
    }

    const newReview: CustomerReview = {
      id: `local-${Date.now()}`,
      author: trimmedName,
      timeAgo: 'agora mesmo',
      foodScore: rating,
      serviceScore: rating,
      overallScore: rating,
      comment: trimmedComment,
      verifiedSource: 'Visitante do site',
    };

    setReviews((prev) => [newReview, ...prev]);
    setAuthorName('');
    setComment('');
    setRating(5);
    setFormError('');
    setIsFormOpen(false);
    setSubmittedNotice(true);
  };

  return (
    <section id="avaliacoes" className="border-b border-[#3D2C24]/10 bg-[#FCF7F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8743E]">
              Avaliações de clientes
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#3D2C24] [text-wrap:balance]">
              <SplitText text="Nota máxima na vizinhança." />
            </h2>
            <BlurText
              text="Opiniões reais registradas por clientes que passam todos os dias pela Padaria Pão Doce no Novo Centauro II."
              className="mt-2.5 text-sm leading-relaxed text-[#735D52] sm:text-base"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setIsFormOpen((open) => !open);
              setSubmittedNotice(false);
            }}
            className="inline-flex items-center justify-center rounded-lg border border-[#3D2C24]/15 bg-[#FAF3EA] px-4 py-2.5 text-xs font-semibold text-[#3D2C24] transition-colors duration-150 hover:border-[#D99559] hover:bg-[#F3E8DA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559]"
          >
            {isFormOpen ? 'Fechar formulário' : 'Avaliar'}
          </button>
        </div>

        {submittedNotice && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-[#D99559]/40 bg-[#F5ECE0] px-4 py-3 text-sm text-[#3D2C24]">
            <Check className="h-4 w-4 text-[#B8743E]" aria-hidden="true" />
            <span>Obrigado por compartilhar sua avaliação sobre a Padaria Pão Doce.</span>
          </div>
        )}

        {isFormOpen && (
          <form
            onSubmit={handleSubmitReview}
            noValidate
            className="mt-6 rounded-2xl border border-[#3D2C24]/12 bg-[#F5ECE0] p-6"
          >
            <h3 className="font-display text-lg font-semibold text-[#3D2C24]">
              Enviar avaliação
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="review-name" className="block text-xs font-semibold text-[#3D2C24]">
                  Seu nome
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Ex.: Maria Clara"
                  className="mt-1.5 w-full rounded-lg border border-[#3D2C24]/15 bg-[#FCF7F0] px-3.5 py-2.5 text-sm text-[#3D2C24] placeholder:text-[#735D52]/60 focus:border-[#D99559] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#3D2C24]">Nota geral</span>
                <div className="mt-2 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-label={`${num} estrelas`}
                      className="rounded-md p-1.5 transition-transform hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99559]"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          num <= rating
                            ? 'fill-[#D99559] text-[#D99559]'
                            : 'text-[#735D52]/40'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-medium text-[#735D52] tabular-nums">
                    {rating},0 / 5,0
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="review-comment" className="block text-xs font-semibold text-[#3D2C24]">
                Comentário
              </label>
              <textarea
                id="review-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Conte como foi o pão quente, o café ou o atendimento no balcão..."
                className="mt-1.5 w-full rounded-lg border border-[#3D2C24]/15 bg-[#FCF7F0] px-3.5 py-2.5 text-sm text-[#3D2C24] placeholder:text-[#735D52]/60 focus:border-[#D99559] focus:outline-none"
              />
            </div>

            {formError && <p className="mt-2 text-xs font-medium text-[#A43224]">{formError}</p>}

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="rounded-lg bg-[#4A362C] px-5 py-2.5 text-xs font-semibold text-[#FCF7F0] transition-colors duration-150 hover:bg-[#5E463A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Publicar avaliação
              </button>
            </div>
          </form>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Score Summary Box (4 cols) */}
          <SpotlightCard
            className="rounded-2xl border border-[#3D2C24]/10 bg-[#F5ECE0] p-6 sm:p-8 lg:col-span-4"
            spotlightColor="rgba(217, 149, 89, 0.14)"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl font-semibold text-[#3D2C24]">
                <CountUp to={avgScore} decimals={1} decimalSeparator="," />
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#D99559]" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-medium text-[#735D52] tabular-nums">
                  {reviews.length} {reviews.length === 1 ? 'avaliação' : 'avaliações'}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-2.5">
              {ratingBreakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-3 font-semibold text-[#3D2C24] tabular-nums">
                    {row.stars}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E5D7C5]">
                    <div
                      className="h-full rounded-full bg-[#D99559] transition-all duration-300"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-[#735D52] tabular-nums">{row.count}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Review Cards (8 cols) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {reviews.map((review) => (
              <SpotlightCard
                key={review.id}
                className="rounded-2xl border border-[#3D2C24]/10 bg-[#F5ECE0] p-6"
                spotlightColor="rgba(217, 149, 89, 0.14)"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-[#3D2C24]">
                        {review.author}
                      </h3>
                      <div className="flex items-center gap-0.5 text-[#D99559]" aria-label={`${review.overallScore} estrelas`}>
                        {Array.from({ length: review.overallScore }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                    </div>

                    <p className="mt-1 text-xs text-[#735D52]">
                      {review.timeAgo} · {review.verifiedSource}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#3D2C24]">
                      {review.comment}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-[#3D2C24]/10 pt-3.5 text-xs font-medium text-[#735D52] tabular-nums">
                    <span>Comida: {review.foodScore}/5</span>
                    <span aria-hidden="true">·</span>
                    <span>Serviço: {review.serviceScore}/5</span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
