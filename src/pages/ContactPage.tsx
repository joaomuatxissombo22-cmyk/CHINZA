import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  ExternalLink,
  Facebook,
  Instagram,
} from 'lucide-react';
import { COMPANY_INFO, getResolvedSocialChannels } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { QuoteForm } from '../components/QuoteForm';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { FeedbackSection } from '../components/FeedbackSection';
import { LocationMap } from '../components/LocationMap';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('servico') || '';
  const defaultSubject = searchParams.get('assunto') || '';

  return (
    <>
      <SeoHead
        titlePt="Contactos & Solicitar Cotação | CHINZA Procurement & Supply Chain"
        titleEn="Contacts & Request Quote | CHINZA Procurement & Supply Chain"
        descriptionPt="Entre em contacto com a CHINZA Luanda, Lda. Rua C, Benfica, Luanda, Angola. Telefone principal +244 922 015 189 | comercial@chinzalda.com."
        descriptionEn="Contact CHINZA Luanda, Lda. Rua C, Benfica, Luanda, Angola. Main phone +244 922 015 189 | comercial@chinzalda.com."
        path="/contactos"
      />

      <PageHero
        kicker={COMPANY_INFO.legalName}
        rotatingTitles={[
          t('Contactos & Pedidos de Cotação', 'Contacts & Quotation Requests'),
          t('Atendimento Comercial em Luanda', 'Commercial Support in Luanda'),
          t('Rua C, Benfica, Luanda, Angola', 'Rua C, Benfica, Luanda, Angola'),
        ]}
        subtitle={t(
          'A nossa equipa comercial e de procurement em Luanda está disponível para analisar especificações técnicas, pedidos de cotação e propostas de parceria.',
          'Our commercial and procurement team in Luanda is ready to review technical specifications, quotation requests, and partnership inquiries.'
        )}
        image="/src/assets/images/logistics_warehouse_angola_1795176443473.jpg"
        imageAlt={t(
          'Centro logístico e coordenação de operações em Luanda, Angola',
          'Logistics hub and operations center in Luanda, Angola'
        )}
      />

      {/* Quick Action Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <a
              href={COMPANY_INFO.primaryPhone.href}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-bold bg-[#0B1728] text-white hover:bg-[#172B45] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              {t('Ligar Agora', 'Call Now')}
            </a>

            <a
              href={COMPANY_INFO.emails[0].href}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-bold bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {t('Enviar Email', 'Send Email')}
            </a>

            <a
              href={COMPANY_INFO.primaryPhone.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-bold border border-[#0B1728]/25 text-[#0B1728] hover:border-[#C6A15B] transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              WhatsApp
            </a>

            <a
              href={COMPANY_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-bold border border-[#0B1728]/25 text-[#0B1728] hover:border-[#C6A15B] transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              {t('Abrir Localização no Google Maps', 'Open Location in Google Maps')}
            </a>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F3F5F7] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Institutional Details Column */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 p-7 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                    {t('Dados Oficiais', 'Official Details')}
                  </p>
                  <h2 className="text-2xl font-bold text-[#0B1728]">
                    {COMPANY_INFO.legalName}
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                    <MapPin className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-bold text-[#0B1728]">
                        {t('Morada', 'Address')}
                      </p>
                      <p className="text-[#252B33]/85">
                        Rua C, Benfica,<br />
                        Luanda, Angola.
                      </p>
                      <a
                        href={COMPANY_INFO.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1728] hover:text-[#C6A15B] pt-1"
                      >
                        {t('Ver no Google Maps', 'View on Google Maps')}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                    <Phone className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="font-bold text-[#0B1728]">
                        {t('Telefones', 'Phone Numbers')}
                      </p>
                      <div className="space-y-1 tabular-nums">
                        {COMPANY_INFO.phones.map((phone) => (
                          <div key={phone.display} className="flex items-center gap-2">
                            <a
                              href={phone.href}
                              className="text-[#252B33] hover:text-[#C6A15B] font-medium transition-colors"
                            >
                              {phone.display}
                            </a>
                            {phone.primary && (
                              <span className="text-xs text-[#C6A15B] font-semibold">
                                · {t('Principal / WhatsApp', 'Primary / WhatsApp')}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                    <Mail className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="font-bold text-[#0B1728]">Emails</p>
                      <div className="space-y-1">
                        {COMPANY_INFO.emails.map((email) => (
                          <a
                            key={email.address}
                            href={email.href}
                            className="block text-[#252B33] hover:text-[#C6A15B] font-medium transition-colors break-all"
                          >
                            {email.address}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-bold text-[#0B1728]">Website</p>
                      <a
                        href={COMPANY_INFO.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#252B33] hover:text-[#C6A15B] font-medium transition-colors"
                      >
                        {COMPANY_INFO.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-7 sm:p-8 space-y-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Redes Sociais & Canais Directos', 'Social & Direct Channels')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {getResolvedSocialChannels()
                    .filter((ch) => ch.id !== 'linkedin')
                    .map((ch) => {
                      if (ch.id === 'whatsapp') {
                        return (
                          <a
                            key={ch.id}
                            href={ch.url || COMPANY_INFO.primaryPhone.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-bold bg-[#25D366]/10 border border-[#25D366]/40 text-[#0B1728] hover:bg-[#25D366] hover:text-white transition-colors"
                          >
                            <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:text-white transition-colors" />
                            {ch.label}
                          </a>
                        );
                      }
                      const Icon = ch.id === 'facebook' ? Facebook : Instagram;
                      if (ch.url) {
                        return (
                          <a
                            key={ch.id}
                            href={ch.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-bold border border-[#0B1728]/20 text-[#0B1728] hover:border-[#C6A15B] transition-colors"
                          >
                            <Icon className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                            {ch.label}
                          </a>
                        );
                      }
                      return (
                        <Link
                          key={ch.id}
                          to="/redes-sociais"
                          className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-bold border border-[#0B1728]/20 text-[#0B1728] hover:border-[#C6A15B] transition-colors"
                        >
                          <Icon className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                          {ch.label}
                        </Link>
                      );
                    })}
                </div>
              </div>
            </aside>

            {/* Contact / Quote Request Form Column */}
            <div className="lg:col-span-7 bg-white border border-slate-200 p-7 sm:p-10">
              <div className="space-y-2 mb-7">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Formulário de Solicitação', 'Request Form')}
                </p>
                <h2 className="text-2xl font-bold text-[#0B1728]">
                  {t('Solicitar Cotação ou Contacto Comercial', 'Request Quote or Commercial Contact')}
                </h2>
                <p className="text-sm text-[#252B33]/75">
                  {t(
                    'Preencha os campos obrigatórios abaixo. Todos os pedidos são encaminhados para a equipa comercial.',
                    'Complete the required fields below. All inquiries are routed to our commercial team.'
                  )}
                </p>
              </div>

              <QuoteForm
                defaultService={defaultService}
                defaultSubject={defaultSubject}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Location Map Section (Rua C, Benfica, Luanda, Angola) */}
      <section className="bg-white py-16 md:py-20 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
              {t('Localização Física · Luanda, Angola', 'Physical Location · Luanda, Angola')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1728]">
              {t('Encontre a CHINZA em Benfica, Luanda', 'Find CHINZA in Benfica, Luanda')}
            </h2>
            <p className="text-sm sm:text-base text-[#252B33]/80 leading-relaxed">
              {t(
                'Utilize o mapa interactivo abaixo para explorar os acessos à nossa sede operacional na Rua C, Benfica, Luanda, ou abra directamente as direcções no Google Maps.',
                'Use the interactive map below to explore access routes to our operational office on Rua C, Benfica, Luanda, or open turn-by-turn directions in Google Maps.'
              )}
            </p>
          </div>

          <LocationMap />
        </div>
      </section>

      <FeedbackSection background="gray" />
    </>
  );
};
