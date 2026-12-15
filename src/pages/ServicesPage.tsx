import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';

export const ServicesPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        titlePt="Serviços | CHINZA Procurement & Supply Chain"
        titleEn="Services | CHINZA Procurement & Supply Chain"
        descriptionPt="Conheça os serviços da CHINZA: Procurement, Strategic Sourcing, Supply Chain Management, Importação e Exportação, Distribuição Industrial e Logística Integrada."
        descriptionEn="Explore CHINZA services: Procurement, Strategic Sourcing, Supply Chain Management, Import & Export, Industrial Distribution, and Integrated Logistics."
        path="/servicos"
      />

      <PageHero
        kicker={t('Portfólio de Serviços', 'Service Portfolio')}
        rotatingTitles={[
          t('Nossos Serviços', 'Our Services'),
          t('Procurement & Sourcing Global', 'Global Procurement & Sourcing'),
          t('Logística Integrada & Distribuição', 'Integrated Logistics & Distribution'),
        ]}
        subtitle={t(
          'Soluções completas e modulares de procurement, aquisição técnica, comércio externo e logística para operações industriais em Angola.',
          'Complete, modular solutions across procurement, technical sourcing, foreign trade, and logistics for industrial operations in Angola.'
        )}
        image="/src/assets/images/industrial_equipment_angola_1795176442104.jpg"
        imageAlt={t(
          'Armazém técnico de distribuição industrial em Angola',
          'Industrial distribution technical warehouse in Angola'
        )}
      />

      <section className="bg-[#F3F5F7] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={Math.min(idx * 0.05, 0.2)}>
              <article className="bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-[#C6A15B]/70 transition-colors">
                <div className="lg:col-span-5 min-h-[260px] bg-[#0B1728] overflow-hidden">
                  <SafeImage
                    src={service.image}
                    alt={t(service.title)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 bg-[#0B1728] text-[#C6A15B] flex items-center justify-center">
                        <ServiceIcon icon={service.icon} className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-bold tracking-widest text-[#C6A15B] tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1728] tracking-tight">
                      {t(service.title)}
                    </h2>

                    <p className="text-base text-[#252B33]/85 leading-relaxed">
                      {t(service.shortDescription)}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {service.benefits.slice(0, 4).map((b, i) => (
                        <li key={i} className="text-sm text-[#252B33]/80 flex items-start gap-2">
                          <span className="text-[#C6A15B] font-bold" aria-hidden="true">·</span>
                          <span>{t(b)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/servicos/${service.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#0B1728] text-white hover:bg-[#172B45] transition-colors whitespace-nowrap"
                    >
                      {t('Saber Mais', 'Learn More')}
                      <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/solicitar-cotacao?servico=${encodeURIComponent(service.title.pt)}`}
                      className="px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap"
                    >
                      {t('Solicitar Serviço', 'Request Service')}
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
