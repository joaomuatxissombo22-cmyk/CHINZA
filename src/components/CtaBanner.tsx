import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './WhatsAppIcon';

export const CtaBanner: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-br from-[#0B1728] to-[#172B45] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 md:py-24">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
            {COMPANY_INFO.legalName}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance] leading-tight">
            {t(
              'A SUA OPERAÇÃO PRECISA DE UM PARCEIRO DE CONFIANÇA?',
              'DOES YOUR OPERATION NEED A TRUSTED PARTNER?'
            )}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {t(
              'Conte-nos as necessidades da sua empresa. A nossa equipa está preparada para analisar o seu pedido e apresentar uma solução adequada.',
              'Tell us about your company’s requirements. Our team is ready to analyze your request and present a tailored industrial solution.'
            )}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/solicitar-cotacao"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap shrink-0"
            >
              {t('Solicitar Cotação', 'Request Quote')}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY_INFO.primaryPhone.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold border border-white/25 text-white hover:border-[#25D366] hover:text-[#25D366] transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              {t('Falar com a Nossa Equipa', 'Speak with Our Team')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
