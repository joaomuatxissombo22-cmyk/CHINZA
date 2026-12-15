import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ExternalLink, Plus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PARTNER_PILLARS, fetchPartners, loadPartners, type PartnerItem } from '../data/partners';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHero } from '../components/PageHero';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';

const QUALIFICATION_CRITERIA = [
  {
    pt: 'Idoneidade jurídica, fiscal e capacidade de fornecimento comprovada.',
    en: 'Verified legal, tax standing, and proven supply capacity.',
  },
  {
    pt: 'Conformidade técnica com especificações industriais e normas aplicáveis.',
    en: 'Technical compliance with industrial specifications and applicable standards.',
  },
  {
    pt: 'Fiabilidade nos prazos de fabrico, preparação documental e expedição.',
    en: 'Reliability in manufacturing lead times, documentary preparation, and dispatch.',
  },
  {
    pt: 'Compromisso com transparência comercial e rastreabilidade de origem.',
    en: 'Commitment to commercial transparency and origin traceability.',
  },
];

export const PartnersPage: React.FC = () => {
  const { t } = useLanguage();
  const [partners, setPartners] = useState<PartnerItem[]>(() => loadPartners());

  useEffect(() => {
    let active = true;
    fetchPartners().then((items) => {
      if (active) setPartners(items);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SeoHead
        titlePt="Parceiros e Fornecedores | CHINZA Procurement & Supply Chain"
        titleEn="Partners & Suppliers | CHINZA Procurement & Supply Chain"
        descriptionPt="Rede de parceiros comerciais, fabricantes OEM e operadores logísticos da CHINZA Luanda, Lda."
        descriptionEn="Network of commercial partners, OEM manufacturers, and logistics operators at CHINZA Luanda, Lda."
        path="/parceiros"
      />

      <PageHero
        kicker={t('Rede de Fornecimento', 'Supply Network')}
        rotatingTitles={[
          t('Parceiros e Fornecedores', 'Partners & Suppliers'),
          t('Fabricantes OEM & Distribuidores', 'OEM Manufacturers & Distributors'),
          t('Ecossistema Global de Abastecimento', 'Global Supply Ecosystem'),
        ]}
        subtitle={t(
          'Estruturamos relações sólidas com fabricantes internacionais, distribuidores técnicos e operadores logísticos para responder com rigor às exigências da indústria.',
          'We build solid relationships with international manufacturers, technical distributors, and logistics operators to reliably meet industry demands.'
        )}
        image="/src/assets/images/maritime_cargo_angola_1795176442586.jpg"
        imageAlt={t(
          'Operação portuária e movimentação de contentores em Angola',
          'Port operation and container handling in Angola'
        )}
        action={
          <Link
            to="/gestao"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider border border-white/30 bg-[#0B1728]/50 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {t('Gerir Logótipos Oficiais', 'Manage Official Logos')}
          </Link>
        }
      />

      {/* Official Partner Logos Grid (if populated) or Structured Ecosystem */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {partners.length > 0 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Parceiros Registados', 'Registered Partners')}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728]">
                  {t('Parceiros Comerciais e Fornecedores', 'Commercial Partners & Suppliers')}
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="border border-slate-200 p-6 flex flex-col items-center justify-between text-center gap-4 min-h-[170px]"
                  >
                    <div className="h-16 flex items-center justify-center">
                      {partner.logoUrl ? (
                        <img
                          src={partner.logoUrl}
                          alt={partner.name}
                          referrerPolicy="no-referrer"
                          className="max-h-14 w-auto object-contain"
                        />
                      ) : (
                        <Building2 className="w-8 h-8 text-[#0B1728]" aria-hidden="true" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-[#0B1728]">{partner.name}</h3>
                      <p className="text-xs text-[#252B33]/70">{partner.category}</p>
                    </div>
                    {partner.websiteUrl && (
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C6A15B] hover:text-[#0B1728]"
                      >
                        {t('Visitar website', 'Visit website')}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4 Network Pillars */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                {t('Estrutura de Parcerias', 'Partnership Architecture')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728]">
                {t('Categorias de Parceiros Estratégicos', 'Strategic Partner Categories')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PARTNER_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.id} delay={idx * 0.06}>
                  <div className="h-full border border-slate-200 bg-[#F3F5F7]/60 p-7 space-y-3 hover:border-[#C6A15B] transition-colors">
                    <span className="text-xs font-bold tracking-widest text-[#C6A15B] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#0B1728]">{t(pillar.title)}</h3>
                    <p className="text-sm sm:text-base text-[#252B33]/85 leading-relaxed">
                      {t(pillar.description)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Qualification & Onboarding Box */}
          <div className="bg-[#F3F5F7] border border-slate-200 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl font-bold text-[#0B1728]">
                {t(
                  'Critérios de Qualificação de Fornecedores',
                  'Supplier Qualification Criteria'
                )}
              </h2>
              <ul className="space-y-2.5">
                {QUALIFICATION_CRITERIA.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#252B33]/85"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-4">
              <p className="text-sm text-[#252B33]/80 lg:text-right">
                {t(
                  'A sua organização fornece equipamentos, materiais industriais ou serviços logísticos? Submeta o seu perfil à nossa equipa de procurement.',
                  'Does your organization supply equipment, industrial materials, or logistics services? Submit your profile to our procurement team.'
                )}
              </p>
              <Link
                to="/solicitar-cotacao?servico=Parceria%20%2F%20Fornecedor"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap"
              >
                {t('Apresentar Empresa como Parceiro', 'Submit Supplier Profile')}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
};
