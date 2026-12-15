import React, { useEffect, useMemo, useState } from 'react';
import { Star, Send, CheckCircle2, MessageSquareText, AlertCircle } from 'lucide-react';
import { SERVICES } from '../data/services';
import { fetchFeedbacks, submitFeedback, type FeedbackEntry } from '../data/feedback';
import { useLanguage } from '../i18n/LanguageContext';

interface FeedbackSectionProps {
  background?: 'white' | 'gray';
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  background = 'white',
}) => {
  const { lang, t } = useLanguage();
  const [items, setItems] = useState<FeedbackEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(SERVICES[0].title.pt);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedOk, setSubmittedOk] = useState(false);

  useEffect(() => {
    let active = true;
    fetchFeedbacks().then((data) => {
      if (active) {
        setItems(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const averageRating = useMemo(() => {
    if (items.length === 0) return null;
    const total = items.reduce((acc, item) => acc + item.rating, 0);
    return (total / items.length).toFixed(1);
  }, [items]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedOk(false);

    if (name.trim().length < 2) {
      setErrorMsg(t('Indique o seu nome completo.', 'Please enter your name.'));
      return;
    }
    if (company.trim().length < 2) {
      setErrorMsg(t('Indique a sua empresa ou organização.', 'Please enter your company name.'));
      return;
    }
    if (comment.trim().length < 10) {
      setErrorMsg(
        t(
          'Escreva um comentário com pelo menos 10 caracteres.',
          'Please write a comment of at least 10 characters.'
        )
      );
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitFeedback({
        name,
        company,
        service,
        rating,
        comment,
        website: honeypot,
      });
      setItems((prev) => [created, ...prev]);
      setName('');
      setCompany('');
      setComment('');
      setRating(5);
      setSubmittedOk(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : t('Não foi possível enviar o feedback.', 'Unable to submit feedback.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const bgClass = background === 'gray' ? 'bg-[#F3F5F7]' : 'bg-white';
  const cardBgClass = background === 'gray' ? 'bg-white' : 'bg-[#F3F5F7]';

  return (
    <section id="feedback" className={`${bgClass} py-20 md:py-24 border-t border-slate-200/80`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
            {t('Avaliação & Experiência', 'Client Feedback')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1728] [text-wrap:balance]">
            {t('Feedback dos Clientes & Parceiros', 'Client & Partner Feedback')}
          </h2>
          <p className="text-base text-[#252B33]/80 leading-relaxed">
            {t(
              'A sua opinião contribui para a melhoria contínua dos nossos serviços de procurement, fornecimento industrial e logística.',
              'Your feedback supports the continuous improvement of our procurement, industrial supply, and logistics services.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Submission Form Column */}
          <div className={`lg:col-span-6 ${cardBgClass} border border-slate-200 p-7 sm:p-9 space-y-6`}>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#0B1728]">
                {t('Deixar o Seu Feedback', 'Submit Your Feedback')}
              </h3>
              <p className="text-sm text-[#252B33]/75">
                {t(
                  'Partilhe a sua avaliação sobre o atendimento ou fornecimento prestado pela CHINZA.',
                  'Share your evaluation of the service or supply delivered by CHINZA.'
                )}
              </p>
            </div>

            {submittedOk && (
              <div
                role="status"
                className="flex items-start gap-3 p-4 bg-white border border-[#C6A15B] text-[#0B1728] text-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold">
                    {t('Feedback registado com sucesso!', 'Feedback submitted successfully!')}
                  </p>
                  <p className="text-xs text-[#252B33]/80 mt-0.5">
                    {t(
                      'Obrigado por partilhar a sua experiência com a CHINZA Luanda, Lda.',
                      'Thank you for sharing your experience with CHINZA Luanda, Lda.'
                    )}
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 text-red-900 text-sm"
              >
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="fb-website">Website</label>
                <input
                  id="fb-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Star Rating Selector */}
              <div>
                <span className="block text-sm font-semibold text-[#0B1728] mb-2">
                  {t('Classificação', 'Rating')} <span className="text-[#C6A15B]">*</span>
                </span>
                <div className="flex items-center gap-1.5" role="radiogroup" aria-label={t('Classificação de 1 a 5 estrelas', 'Rating from 1 to 5 stars')}>
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = (hoverRating ?? rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={rating === star}
                        aria-label={`${star} ${star === 1 ? t('estrela', 'star') : t('estrelas', 'stars')}`}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        onClick={() => setRating(star)}
                        className="p-1.5 transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            active
                              ? 'fill-[#C6A15B] text-[#C6A15B]'
                              : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-semibold text-[#0B1728] tabular-nums">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fb-name" className="block text-sm font-semibold text-[#0B1728] mb-1">
                    {t('Nome', 'Name')} <span className="text-[#C6A15B]">*</span>
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('O seu nome', 'Your name')}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#0B1728]"
                  />
                </div>

                <div>
                  <label htmlFor="fb-company" className="block text-sm font-semibold text-[#0B1728] mb-1">
                    {t('Empresa', 'Company')} <span className="text-[#C6A15B]">*</span>
                  </label>
                  <input
                    id="fb-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t('Nome da empresa', 'Company name')}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#0B1728]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fb-service" className="block text-sm font-semibold text-[#0B1728] mb-1">
                  {t('Serviço / Área Avaliada', 'Service / Area')}
                </label>
                <select
                  id="fb-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#0B1728]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title.pt}>
                      {t(s.title)}
                    </option>
                  ))}
                  <option value="Atendimento Geral">
                    {t('Atendimento Geral', 'General Customer Service')}
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="fb-comment" className="block text-sm font-semibold text-[#0B1728] mb-1">
                  {t('Seu Comentário / Feedback', 'Your Comment / Feedback')} <span className="text-[#C6A15B]">*</span>
                </label>
                <textarea
                  id="fb-comment"
                  rows={4}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t(
                    'Escreva aqui a sua avaliação sobre a qualidade, prazo ou atendimento...',
                    'Write your feedback regarding quality, delivery schedule, or support...'
                  )}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#0B1728]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {submitting
                  ? t('A Publicar...', 'Submitting...')
                  : t('Enviar Feedback', 'Submit Feedback')}
              </button>
            </form>
          </div>

          {/* Feedback Display Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-lg font-bold text-[#0B1728]">
                {t('Comentários Registados', 'Submitted Feedback')}
              </h3>
              {averageRating && (
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1728] tabular-nums">
                  <Star className="w-4 h-4 fill-[#C6A15B] text-[#C6A15B]" aria-hidden="true" />
                  <span>{averageRating}/5</span>
                  <span className="text-xs font-normal text-[#252B33]/70">
                    ({items.length})
                  </span>
                </div>
              )}
            </div>

            {loading ? (
              <div className="border border-slate-200 p-8 text-sm text-[#252B33]/70">
                {t('A carregar avaliações...', 'Loading feedback...')}
              </div>
            ) : items.length === 0 ? (
              <div className={`${cardBgClass} border border-slate-200 p-8 sm:p-10 space-y-3`}>
                <MessageSquareText className="w-8 h-8 text-[#C6A15B]" aria-hidden="true" />
                <h4 className="text-base font-bold text-[#0B1728]">
                  {t(
                    'Seja o primeiro a deixar o seu feedback',
                    'Be the first to share your feedback'
                  )}
                </h4>
                <p className="text-sm text-[#252B33]/80 leading-relaxed">
                  {t(
                    'Ainda não existem comentários publicados. Caso já tenha colaborado com a CHINZA Luanda, Lda., utilize o formulário ao lado para registar a sua avaliação.',
                    'No client reviews have been published yet. If you have worked with CHINZA Luanda, Lda., use the form beside this panel to record your feedback.'
                  )}
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[560px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className={`${cardBgClass} border border-slate-200 p-6 space-y-3`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-0.5" aria-label={`${item.rating}/5`}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= item.rating
                                ? 'fill-[#C6A15B] text-[#C6A15B]'
                                : 'text-slate-300'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <time className="text-xs text-[#252B33]/60 tabular-nums">
                        {new Date(item.createdAt).toLocaleDateString(
                          lang === 'pt' ? 'pt-PT' : 'en-GB'
                        )}
                      </time>
                    </div>

                    <p className="text-sm sm:text-base text-[#252B33]/90 leading-relaxed">
                      "{item.comment}"
                    </p>

                    <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center gap-2 text-xs text-[#252B33]/75">
                      <span className="font-bold text-[#0B1728]">{item.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.company}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C6A15B] font-semibold">{item.service}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
