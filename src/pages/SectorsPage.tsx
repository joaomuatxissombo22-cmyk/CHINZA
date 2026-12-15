import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SECTORS } from '../data/sectors';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { PageHero } from '../components/PageHero';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';

export const SectorsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        titlePt="Sectores de Actuação | CHINZA Procurement & Supply Chain"
        titleEn="Industry Sectors | CHINZA Procurement & Supply Chain"
        descriptionPt="Actuação especializada em Petróleo e Gás, Mineração, Energia, Indústria Marítima e Portuária, Construção Civil, Logística e Distribuição Industrial."
        descriptionEn="Specialized operations in Oil & Gas, Mining, Energy, Maritime & Port, Civil Construction, Logistics, and Industrial Distribution."
        path="/sectores"
      />

      <PageHero
        kicker={t('Experiência Multissectorial', 'Cross-Industry Reach')}
        rotatingTitles={[
          t('Sectores de Actuação', 'Industry Sectors'),
          t('Petróleo, Gás, Mineração & Energia', 'Oil & Gas, Mining & Energy'),
          t('Infraestruturas Críticas e Indústria', 'Critical Infrastructure & Industry'),
        ]}
        subtitle={t(
          'Apoiamos operações críticas em sete sectores estratégicos da economia angolana e regional, adaptando sourcing, conformidade e logística a cada realidade.',
          'We support critical operations across seven strategic sectors in Angola and the region, tailoring sourcing, compliance, and logistics to each industry.'
        )}
        image="/src/assets/images/offshore_oil_gas_angola_1795176440931.jpg"
        imageAlt={t(
          'Plataforma offshore de petróleo e gás em águas angolanas',
          'Offshore oil and gas platform in Angolan waters'
        )}
      />

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SECTORS.map((sector, idx) => (
            <Reveal key={sector.id} delay={Math.min(idx * 0.05, 0.2)}>
              <article
                id={sector.id}
                className="border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-stretch scroll-mt-24 hover:border-[#C6A15B]/70 transition-colors"
              >
                <div
                  className={`lg:col-span-5 min-h-[260px] bg-[#0B1728] overflow-hidden ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={sector.image}
                    alt={t(sector.title)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-8 md:p-10 flex flex-col justify-between space-y-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <p className="text-xs font-bold tracking-widest text-[#C6A15B] tabular-nums">
                      0{idx + 1}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728]">
                      {t(sector.title)}
                    </h2>
                    <p className="text-base text-[#252B33]/85 leading-relaxed">
                      {t(sector.summary)}
                    </p>
                    <div className="pt-2 border-t border-slate-100">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1728]/60 mb-1">
                        {t('Foco Operacional', 'Operational Focus')}
                      </p>
                      <p className="text-sm font-medium text-[#0B1728]">{t(sector.scope)}</p>
                    </div>
                  </div>

                  <div>
                    <Link
                      to={`/solicitar-cotacao?assunto=${encodeURIComponent(
                        t(`Fornecimento para Sector: ${sector.title.pt}`, `Supply for Sector: ${sector.title.en}`)
                      )}`}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap"
                    >
                      {t('Solicitar Solução para Este Sector', 'Request Sector Solution')}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
};
