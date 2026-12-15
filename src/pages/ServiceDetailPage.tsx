import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, getServiceBySlug } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="text-3xl font-bold text-[#0B1728]">
          {t('Serviço não encontrado', 'Service not found')}
        </h1>
        <p className="text-base text-[#252B33]/80">
          {t(
            'O serviço solicitado não está disponível. Consulte a nossa lista completa de serviços.',
            'The requested service could not be found. Browse our complete list of services.'
          )}
        </p>
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#C6A15B] text-[#0B1728]"
        >
          {t('Ver Todos os Serviços', 'View All Services')}
        </Link>
      </div>
    );
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <SeoHead
        titlePt={`${service.title.pt} | CHINZA Procurement & Supply Chain`}
        titleEn={`${service.title.en} | CHINZA Procurement & Supply Chain`}
        descriptionPt={service.shortDescription.pt}
        descriptionEn={service.shortDescription.en}
        path={`/servicos/${service.slug}`}
      />

      {/* Service Hero */}
      <section className="bg-[#0B1728] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={service.image}
            alt={t(service.title)}
            loading="eager"
            className="w-full h-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1728] via-[#0B1728]/90 to-[#0B1728]/70"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22 space-y-6">
          <Link
            to="/servicos"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C6A15B] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {t('Todos os Serviços', 'All Services')}
          </Link>

          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#C6A15B] text-[#0B1728] flex items-center justify-center">
              <ServiceIcon icon={service.icon} className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold tracking-widest text-[#C6A15B] tabular-nums">
              {t('Serviço', 'Service')} {service.number}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance] max-w-3xl">
            {t(service.title)}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {t(service.shortDescription)}
          </p>
        </div>
      </section>

      {/* Full Description + Representative Image */}
      <section className="bg-white py-18 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Descrição Completa', 'Comprehensive Overview')}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728]">
                  {t('Âmbito e Execução Técnica', 'Scope & Technical Execution')}
                </h2>
              </div>

              <div className="space-y-4 text-base text-[#252B33]/85 leading-relaxed">
                {service.fullDescription.map((para, i) => (
                  <p key={i}>{t(para)}</p>
                ))}
              </div>

              <div className="pt-4 space-y-4">
                <h3 className="text-lg font-bold text-[#0B1728]">
                  {t('Aplicações Industriais', 'Industrial Applications')}
                </h3>
                <ul className="space-y-2.5">
                  {service.applications.map((app, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#252B33]/85"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{t(app)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] border border-slate-200 overflow-hidden">
                <SafeImage
                  src={service.image}
                  alt={t(service.title)}
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Delivery Process */}
      <section className="bg-[#F3F5F7] py-18 md:py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Benefits */}
          <div>
            <div className="max-w-2xl space-y-2 mb-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                {t('Valor Acrescentado', 'Client Value')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728]">
                {t('Benefícios para o Cliente', 'Benefits for Your Operation')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 p-6 flex items-start gap-4"
                >
                  <span className="text-xs font-bold text-[#C6A15B] tabular-nums mt-0.5">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base font-medium text-[#0B1728] leading-relaxed">
                    {t(benefit)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Service Delivery Process */}
          <div>
            <div className="max-w-2xl space-y-2 mb-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                {t('Metodologia de Execução', 'Service Workflow')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728]">
                {t('Processo de Prestação do Serviço', 'Service Delivery Process')}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="bg-white border border-slate-200 p-6 space-y-3"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 bg-[#0B1728] text-[#C6A15B] text-xs font-bold tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0B1728]">{t(step.title)}</h3>
                  <p className="text-sm text-[#252B33]/80 leading-relaxed">
                    {t(step.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Service Quote Request Form */}
      <section className="bg-white py-20" id="solicitar-cotacao-servico">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
              {t('Pedido Comercial', 'Commercial Inquiry')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728]">
              {t(
                `Solicitar Cotação — ${service.title.pt}`,
                `Request Quote — ${service.title.en}`
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#252B33]/80">
              {t(
                'Preencha os dados abaixo para que a nossa equipa técnica e comercial analise o seu pedido.',
                'Complete the form below so our technical and commercial team can review your request.'
              )}
            </p>
          </div>

          <div className="bg-[#F3F5F7] border border-slate-200 p-6 sm:p-10">
            <QuoteForm
              defaultService={service.title.pt}
              defaultSubject={t(
                `Solicitação de Cotação: ${service.title.pt}`,
                `Quotation Request: ${service.title.en}`
              )}
            />
          </div>
        </div>
      </section>

      {/* Other Services Links */}
      <section className="bg-[#0B1728] text-white py-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B] mb-6">
            {t('Outros Serviços CHINZA', 'Other CHINZA Services')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={`/servicos/${other.slug}`}
                className="border border-white/15 p-4 hover:border-[#C6A15B] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-xs font-bold tracking-wide text-white">
                  {t(other.title)}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
