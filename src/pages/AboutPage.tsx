import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Compass, Eye, HeartHandshake } from 'lucide-react';
import { COMPANY_INFO } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { PageHero } from '../components/PageHero';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';

const CORPORATE_VALUES = [
  {
    number: '01',
    name: { pt: 'Integridade', en: 'Integrity' },
    description: {
      pt: 'Conduzimos cada processo de procurement e negociação comercial com transparência, ética profissional e cumprimento rigoroso dos compromissos assumidos.',
      en: 'We conduct every procurement process and commercial negotiation with transparency, professional ethics, and strict adherence to our commitments.',
    },
  },
  {
    number: '02',
    name: { pt: 'Segurança', en: 'Safety' },
    description: {
      pt: 'Priorizamos o cumprimento de requisitos técnicos, normas de manuseamento e procedimentos de segurança em toda a cadeia de abastecimento e logística.',
      en: 'We prioritize technical requirements, proper handling standards, and safety procedures across the entire supply and logistics chain.',
    },
  },
  {
    number: '03',
    name: { pt: 'Qualidade', en: 'Quality' },
    description: {
      pt: 'Asseguramos rigor na selecção de fornecedores, conformidade das especificações técnicas e conferência documental em todos os fornecimentos.',
      en: 'We ensure rigor in supplier selection, compliance with technical specifications, and documentary verification across all deliveries.',
    },
  },
  {
    number: '04',
    name: { pt: 'Compromisso', en: 'Commitment' },
    description: {
      pt: 'Assumimos os objectivos operacionais dos nossos clientes com sentido de responsabilidade, acompanhamento próximo e foco na continuidade das operações.',
      en: 'We take ownership of our clients’ operational goals with accountability, close tracking, and focus on operational continuity.',
    },
  },
  {
    number: '05',
    name: { pt: 'Inovação', en: 'Innovation' },
    description: {
      pt: 'Procuramos continuamente métodos mais ágeis de sourcing, consolidação logística e gestão documental para optimizar prazos e custos.',
      en: 'We continuously pursue more agile sourcing methods, logistics consolidation, and documentary management to optimize lead times and costs.',
    },
  },
  {
    number: '06',
    name: { pt: 'Parceria', en: 'Partnership' },
    description: {
      pt: 'Construímos relações comerciais duradouras baseadas na confiança mútua entre clientes, fabricantes nacionais e parceiros internacionais.',
      en: 'We build lasting commercial relationships grounded in mutual trust among clients, domestic partners, and international manufacturers.',
    },
  },
];

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        titlePt="Quem Somos | CHINZA Procurement & Supply Chain"
        titleEn="About Us | CHINZA Procurement & Supply Chain"
        descriptionPt="Conheça a CHINZA Luanda, Lda.: missão, visão, valores institucionais e posicionamento em procurement e supply chain em Angola."
        descriptionEn="Learn about CHINZA Luanda, Lda.: mission, vision, core values, and positioning in procurement and supply chain in Angola."
        path="/quem-somos"
      />

      <PageHero
        kicker={`${COMPANY_INFO.legalName} · ${t('Identidade Institucional', 'Corporate Identity')}`}
        rotatingTitles={[
          t('Quem Somos', 'About Us'),
          t('CHINZA Luanda, Lda.', 'CHINZA Luanda, Lda.'),
          t('Parceiro Estratégico em Angola', 'Strategic Partner in Angola'),
        ]}
        subtitle={t(COMPANY_INFO.slogan)}
        image="/src/assets/images/about_procurement_angola_1795176443126.jpg"
        imageAlt={t(
          'Equipa executiva angolana de procurement em Luanda',
          'Angolan procurement executive team in Luanda'
        )}
      />

      {/* Presentation & Institutional Framing */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Apresentação & Enquadramento', 'Company Overview')}
                </p>
                <h2 className="text-3xl font-bold text-[#0B1728] tracking-tight [text-wrap:balance]">
                  {t(
                    'Uma Empresa Angolana com Visão Internacional',
                    'An Angolan Company with an International Outlook'
                  )}
                </h2>
              </div>

              <div className="space-y-4 text-base text-[#252B33]/85 leading-relaxed">
                <p>
                  {t(
                    'A CHINZA PROCUREMENT & SUPPLY CHAIN, operando sob a denominação empresarial CHINZA Luanda, Lda., é uma empresa angolana sediada em Luanda dedicada ao desenvolvimento de soluções estratégicas de procurement, abastecimento industrial, gestão da cadeia de fornecimento e logística integrada.',
                    'CHINZA PROCUREMENT & SUPPLY CHAIN, operating under the corporate entity CHINZA Luanda, Lda., is an Angolan company headquartered in Luanda dedicated to developing strategic procurement, industrial supply, supply chain management, and integrated logistics solutions.'
                  )}
                </p>
                <p>
                  {t(
                    'A nossa actividade nasce da necessidade crescente das organizações que operam em Angola — nomeadamente em sectores de elevada exigência técnica e operacional — contarem com um parceiro estruturado capaz de ligar fornecedores internacionais e nacionais às exigências reais de terreno.',
                    'Our activity addresses the growing need of organizations operating in Angola—particularly across technically and operationally demanding industries—for a structured partner capable of connecting international and local suppliers to real field requirements.'
                  )}
                </p>
                <p>
                  {t(
                    'Através da combinação entre conhecimento do mercado angolano, rigor procedimental em comércio externo e acesso directo a redes internacionais de fabricantes e operadores logísticos, apoiamos os nossos clientes na aquisição eficiente de equipamentos, sobressalentes e serviços essenciais.',
                    'By combining knowledge of the Angolan market, procedural rigor in foreign trade, and direct access to international networks of manufacturers and logistics operators, we support our clients in efficiently acquiring equipment, spare parts, and essential supplies.'
                  )}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[320px] border border-slate-200 overflow-hidden">
                <SafeImage
                  src="/src/assets/images/about_procurement_angola_1795176443126.jpg"
                  alt={t(
                    'Equipa da CHINZA em análise estratégica de procurement em Luanda',
                    'CHINZA team analyzing strategic procurement operations in Luanda'
                  )}
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F3F5F7] py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="bg-white border border-slate-200 p-8 md:p-10 space-y-4 h-full">
                <div className="w-11 h-11 bg-[#0B1728] text-[#C6A15B] flex items-center justify-center">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#0B1728]">
                  {t('Missão', 'Mission')}
                </h2>
                <p className="text-base text-[#252B33]/85 leading-relaxed">
                  {t(
                    'Fornecer soluções estratégicas de procurement, sourcing, distribuição industrial e logística integrada que assegurem eficiência operacional, qualidade técnica e previsibilidade no abastecimento das organizações que operam nos mercados industriais em Angola e além-fronteiras.',
                    'Deliver strategic procurement, sourcing, industrial distribution, and integrated logistics solutions that ensure operational efficiency, technical quality, and supply predictability for organizations operating in industrial markets in Angola and beyond.'
                  )}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="bg-white border border-slate-200 p-8 md:p-10 space-y-4 h-full">
                <div className="w-11 h-11 bg-[#0B1728] text-[#C6A15B] flex items-center justify-center">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#0B1728]">
                  {t('Visão', 'Vision')}
                </h2>
                <p className="text-base text-[#252B33]/85 leading-relaxed">
                  {t(
                    'Consolidar-se como uma empresa angolana de referência internacional em Procurement e Supply Chain Management, reconhecida pela integridade comercial, capacidade de execução e fiabilidade das suas soluções para sectores industriais estratégicos.',
                    'Establish ourselves as an internationally recognized Angolan reference in Procurement and Supply Chain Management, renowned for commercial integrity, execution capability, and reliable solutions for strategic industrial sectors.'
                  )}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                {t('Valores Institucionais', 'Core Values')}
              </p>
              <h2 className="text-3xl font-bold text-[#0B1728] tracking-tight">
                {t('Princípios que Orientam a Nossa Actuação', 'Principles Guiding Our Operations')}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORPORATE_VALUES.map((val, idx) => (
              <Reveal key={val.number} delay={Math.min(idx * 0.05, 0.2)}>
                <div className="border border-slate-200 p-7 space-y-3 h-full hover:border-[#C6A15B]/70 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#C6A15B] tabular-nums">
                      {val.number}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#0B1728]/50" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1728]">{t(val.name)}</h3>
                  <p className="text-sm text-[#252B33]/80 leading-relaxed">
                    {t(val.description)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Commitment & Market Positioning */}
      <section className="bg-[#F3F5F7] py-20 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Reveal>
              <div className="bg-white border border-slate-200 p-8 md:p-10 space-y-4 h-full">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="w-6 h-6 text-[#C6A15B]" aria-hidden="true" />
                  <h2 className="text-2xl font-bold text-[#0B1728]">
                    {t('Compromisso com os Clientes', 'Commitment to Clients')}
                  </h2>
                </div>
                <p className="text-base text-[#252B33]/85 leading-relaxed">
                  {t(
                    'Cada pedido recebido pela CHINZA é tratado com rigor técnico e transparência. Comprometemo-nos a apresentar propostas claras, cumprir as especificações acordadas, manter comunicação activa sobre o estado dos processos e acompanhar cada fornecimento até à entrega final.',
                    'Every inquiry received by CHINZA is handled with technical rigor and transparency. We commit to presenting clear proposals, meeting agreed specifications, maintaining proactive communication on process status, and tracking every supply through final delivery.'
                  )}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="bg-white border border-slate-200 p-8 md:p-10 space-y-4 h-full">
                <h2 className="text-2xl font-bold text-[#0B1728]">
                  {t(
                    'Posicionamento no Mercado Angolano e Internacional',
                    'Positioning in the Angolan and International Market'
                  )}
                </h2>
                <p className="text-base text-[#252B33]/85 leading-relaxed">
                  {t(
                    'A partir de Luanda, actuamos como ponte operacional entre os principais pólos industriais de Angola e os mercados internacionais de fabrico e distribuição. Esta localização estratégica permite-nos articular necessidades locais urgentes com cadeias de fornecimento globais para os sectores de Petróleo e Gás, Mineração, Energia, Construção e Indústria Marítima.',
                    'From Luanda, we act as an operational bridge between Angola’s major industrial hubs and international manufacturing and distribution centers. This strategic positioning enables us to align urgent local requirements with global supply chains across Oil & Gas, Mining, Energy, Construction, and Maritime sectors.'
                  )}
                </p>
                <div className="pt-2">
                  <Link
                    to="/servicos"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1728] hover:text-[#C6A15B] transition-colors"
                  >
                    {t('Conhecer os Nossos Serviços', 'Explore Our Services')}
                    <ArrowRight className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
};
