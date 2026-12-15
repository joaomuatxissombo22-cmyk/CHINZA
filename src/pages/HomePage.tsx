import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  ShieldCheck,
  Globe,
  Truck,
  Compass,
  Building2,
  Pause,
  Play,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { SECTORS } from '../data/sectors';
import {
  PARTNER_PILLARS,
  fetchPartners,
  loadPartners,
  type PartnerItem,
} from '../data/partners';
import {
  PORTFOLIO_CATEGORIES,
  fetchPortfolioItems,
  loadPortfolioItems,
  type PortfolioCategoryId,
  type PortfolioItem,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';
import { FeedbackSection } from '../components/FeedbackSection';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';

const HERO_INDICATORS = [
  {
    icon: Compass,
    label: { pt: 'Procurement Estratégico', en: 'Strategic Procurement' },
  },
  {
    icon: ShieldCheck,
    label: { pt: 'Fornecimento Industrial', en: 'Industrial Supply' },
  },
  {
    icon: Truck,
    label: { pt: 'Logística Integrada', en: 'Integrated Logistics' },
  },
  {
    icon: Globe,
    label: {
      pt: 'Cobertura Nacional e Internacional',
      en: 'National & International Reach',
    },
  },
];

const DIFFERENTIATORS = [
  {
    number: '01',
    title: { pt: 'Procurement Estratégico', en: 'Strategic Procurement' },
    detail: {
      pt: 'Processos de aquisição orientados por especificações técnicas, competitividade e cumprimento de prazos.',
      en: 'Acquisition processes driven by technical specifications, competitiveness, and schedule compliance.',
    },
  },
  {
    number: '02',
    title: { pt: 'Rede de Fornecedores', en: 'Supplier Network' },
    detail: {
      pt: 'Ligação a fabricantes originais e distribuidores qualificados no mercado nacional e internacional.',
      en: 'Access to original manufacturers and qualified distributors across domestic and international markets.',
    },
  },
  {
    number: '03',
    title: { pt: 'Qualidade e Conformidade', en: 'Quality & Compliance' },
    detail: {
      pt: 'Rigor na verificação documental, especificações técnicas e conformidade dos materiais fornecidos.',
      en: 'Strict verification of documentation, technical specifications, and material compliance.',
    },
  },
  {
    number: '04',
    title: { pt: 'Transparência Comercial', en: 'Commercial Transparency' },
    detail: {
      pt: 'Comunicação clara, propostas comparáveis e integridade em todas as fases da negociação.',
      en: 'Clear communication, comparable proposals, and integrity at every stage of negotiation.',
    },
  },
  {
    number: '05',
    title: { pt: 'Soluções Personalizadas', en: 'Tailored Solutions' },
    detail: {
      pt: 'Adaptação do sourcing e da logística à realidade operacional de cada projecto ou unidade industrial.',
      en: 'Sourcing and logistics adapted to the operational reality of each project or industrial site.',
    },
  },
  {
    number: '06',
    title: { pt: 'Eficiência Operacional', en: 'Operational Efficiency' },
    detail: {
      pt: 'Optimização de tempos de resposta, consolidação de encomendas e coordenação multimodal.',
      en: 'Optimization of response times, order consolidation, and multimodal coordination.',
    },
  },
  {
    number: '07',
    title: { pt: 'Acompanhamento de Fornecimentos', en: 'Supply Tracking' },
    detail: {
      pt: 'Monitorização contínua desde a adjudicação até à entrega final e conferência no destino.',
      en: 'Continuous monitoring from order award through final delivery and site verification.',
    },
  },
  {
    number: '08',
    title: {
      pt: 'Parcerias Nacionais e Internacionais',
      en: 'National & International Partnerships',
    },
    detail: {
      pt: 'Articulação entre o tecido industrial angolano e mercados fornecedores estratégicos globais.',
      en: 'Bridging Angola’s industrial sector with strategic global supply markets.',
    },
  },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: {
      pt: 'Identificação das necessidades do cliente',
      en: 'Identification of client needs',
    },
    detail: {
      pt: 'Levantamento detalhado dos requisitos técnicos, quantidades, normas e prazos operacionais.',
      en: 'Detailed assessment of technical requirements, quantities, standards, and operational deadlines.',
    },
    deliverables: {
      pt: 'Validação de especificações técnicas, códigos de referência OEM, quantidades e condições de entrega no destino.',
      en: 'Validation of technical specifications, OEM reference codes, quantities, and site delivery terms.',
    },
  },
  {
    step: '02',
    title: {
      pt: 'Pesquisa e selecção de fornecedores',
      en: 'Supplier research and selection',
    },
    detail: {
      pt: 'Prospecção e qualificação de fabricantes e distribuidores alinhados às exigências do pedido.',
      en: 'Prospecting and qualification of manufacturers and distributors aligned with request requirements.',
    },
    deliverables: {
      pt: 'Consultas direccionadas a fabricantes autorizados e distribuidores certificados nacionais e internacionais.',
      en: 'Targeted RFQs sent to authorized manufacturers and certified domestic and international distributors.',
    },
  },
  {
    step: '03',
    title: {
      pt: 'Análise técnica e comercial',
      en: 'Technical and commercial analysis',
    },
    detail: {
      pt: 'Comparação rigorosa de especificações, garantias, condições comerciais e prazos de entrega.',
      en: 'Rigorous comparison of specifications, warranties, commercial terms, and lead times.',
    },
    deliverables: {
      pt: 'Mapa comparativo transparente de propostas, prazos de fabrico/embarque, Incoterms e condições comerciais.',
      en: 'Transparent bid comparison matrix covering lead times, Incoterms, warranties, and commercial conditions.',
    },
  },
  {
    step: '04',
    title: {
      pt: 'Aquisição e coordenação logística',
      en: 'Acquisition and logistics coordination',
    },
    detail: {
      pt: 'Formalização da compra, preparação documental, desembaraço aduaneiro e transporte integrado.',
      en: 'Purchase formalization, documentary preparation, customs clearance, and integrated freight.',
    },
    deliverables: {
      pt: 'Emissão de ordens de compra, consolidação de carga, coordenação marítima/aérea e tramitação documental aduaneira.',
      en: 'Purchase order execution, cargo consolidation, ocean/air freight coordination, and customs documentary handling.',
    },
  },
  {
    step: '05',
    title: {
      pt: 'Entrega e acompanhamento',
      en: 'Delivery and follow-up',
    },
    detail: {
      pt: 'Recepção conferida no local designado e acompanhamento pós-entrega para continuidade operacional.',
      en: 'Verified delivery at the designated site and post-delivery follow-up for operational continuity.',
    },
    deliverables: {
      pt: 'Entrega física conferida em Luanda ou províncias, dossier documental completo e suporte pós-fornecimento.',
      en: 'Verified physical handover in Luanda or provinces, complete document dossier, and post-supply support.',
    },
  },
];

const HERO_SLIDES = [
  {
    id: 'procurement-supply',
    image: '/src/assets/images/hero_port_terminal_angola_1795176442813.jpg',
    imageAlt: {
      pt: 'Terminal portuário industrial de Luanda em Angola com navio de carga e gruas',
      en: 'Industrial port terminal in Luanda, Angola with cargo vessel and gantry cranes',
    },
    kicker: {
      pt: 'CHINZA Luanda, Lda. · Luanda, Angola',
      en: 'CHINZA Luanda, Lda. · Luanda, Angola',
    },
    title: {
      pt: 'PROCUREMENT & SUPPLY CHAIN',
      en: 'PROCUREMENT & SUPPLY CHAIN',
    },
    subtitle: {
      pt: 'Conectamos mercados globais às necessidades da indústria, através de soluções estratégicas de fornecimento, sourcing e logística integrada.',
      en: 'Connecting global markets to industry requirements through strategic supply, sourcing, and integrated logistics solutions.',
    },
  },
  {
    id: 'strategic-sourcing',
    image: '/src/assets/images/offshore_oil_gas_angola_1795176440931.jpg',
    imageAlt: {
      pt: 'Plataforma petrolífera offshore em águas profundas de Angola ao entardecer',
      en: 'Offshore oil and gas platform in deep Angolan waters at twilight',
    },
    kicker: {
      pt: 'Petróleo, Gás & Energia · Sourcing Internacional',
      en: 'Oil, Gas & Energy · International Sourcing',
    },
    title: {
      pt: 'STRATEGIC SOURCING GLOBAL',
      en: 'GLOBAL STRATEGIC SOURCING',
    },
    subtitle: {
      pt: 'Pesquisa, avaliação e selecção estratégica de fabricantes OEM e fornecedores qualificados para operações industriais exigentes.',
      en: 'Research, evaluation, and strategic selection of OEM manufacturers and qualified suppliers for demanding industrial operations.',
    },
  },
  {
    id: 'integrated-logistics',
    image: '/src/assets/images/logistics_warehouse_angola_1795176443473.jpg',
    imageAlt: {
      pt: 'Centro logístico e parque de contentores em Luanda, Angola',
      en: 'Logistics hub and container yard in Luanda, Angola',
    },
    kicker: {
      pt: 'Comércio Externo & Transporte Multimodal',
      en: 'Foreign Trade & Multimodal Transport',
    },
    title: {
      pt: 'LOGÍSTICA INTEGRADA EM ANGOLA',
      en: 'INTEGRATED LOGISTICS IN ANGOLA',
    },
    subtitle: {
      pt: 'Coordenação marítima, aérea e rodoviária, armazenagem e acompanhamento aduaneiro desde a origem até ao destino final.',
      en: 'Sea, air, and road freight coordination, warehousing, and customs tracking from origin through final delivery.',
    },
  },
  {
    id: 'industrial-distribution',
    image: '/src/assets/images/industrial_equipment_angola_1795176442104.jpg',
    imageAlt: {
      pt: 'Armazém técnico de distribuição industrial com válvulas e peças OEM em Angola',
      en: 'Technical industrial distribution warehouse with valves and OEM spare parts in Angola',
    },
    kicker: {
      pt: 'Peças OEM, Maquinaria & Componentes Técnicos',
      en: 'OEM Parts, Machinery & Technical Components',
    },
    title: {
      pt: 'DISTRIBUIÇÃO INDUSTRIAL',
      en: 'INDUSTRIAL DISTRIBUTION',
    },
    subtitle: {
      pt: 'Fornecimento de equipamentos, ferramentas, válvulas e sobressalentes técnicos para mineração, construção e indústria.',
      en: 'Supply of equipment, tools, valves, and technical spare parts for mining, construction, and manufacturing.',
    },
  },
];

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | PortfolioCategoryId>('all');
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroManualPause, setHeroManualPause] = useState(false);
  const [activeMethodologyIdx, setActiveMethodologyIdx] = useState(0);

  const [partners, setPartners] = useState<PartnerItem[]>(() => loadPartners());
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() =>
    loadPortfolioItems()
  );

  useEffect(() => {
    let mounted = true;
    fetchPartners().then((items) => {
      if (mounted) setPartners(items);
    });
    fetchPortfolioItems().then((items) => {
      if (mounted) setPortfolioItems(items);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const effectivePaused = heroPaused || heroManualPause;

  useEffect(() => {
    if (effectivePaused) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [effectivePaused]);

  const activeSlide = HERO_SLIDES[heroSlideIdx];
  const handlePrevSlide = () => {
    setHeroSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };
  const handleNextSlide = () => {
    setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const filteredPortfolio = useMemo(() => {
    if (portfolioFilter === 'all') return portfolioItems;
    return portfolioItems.filter((item) => item.category === portfolioFilter);
  }, [portfolioFilter, portfolioItems]);

  const activeStage = METHODOLOGY_STEPS[activeMethodologyIdx];

  return (
    <>
      <SeoHead
        titlePt="CHINZA Procurement & Supply Chain | Soluções Industriais em Angola"
        titleEn="CHINZA Procurement & Supply Chain | Industrial Solutions in Angola"
        descriptionPt="CHINZA Luanda, Lda. — Soluções estratégicas de procurement, strategic sourcing, supply chain management, importação, exportação, distribuição industrial e logística integrada."
        descriptionEn="CHINZA Luanda, Lda. — Strategic procurement, sourcing, supply chain management, import/export, industrial distribution, and integrated logistics solutions."
        path="/"
      />

      {/* 1. DYNAMIC HERO SECTION */}
      <section
        className="relative bg-[#0B1728] text-white overflow-hidden"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className="absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <SafeImage
                src={activeSlide.image}
                alt={t(activeSlide.imageAlt)}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1728]/95 via-[#0B1728]/80 to-[#0B1728]/35 z-[1]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14 md:pt-24 md:pb-20">
          <div className="mb-8 flex items-center justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={`kicker-${activeSlide.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]"
              >
                {t(activeSlide.kicker)}
              </motion.p>
            </AnimatePresence>

            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setHeroManualPause((prev) => !prev)}
                aria-label={
                  heroManualPause
                    ? t('Retomar rotação do destaque', 'Resume hero rotation')
                    : t('Pausar rotação do destaque', 'Pause hero rotation')
                }
                className="w-8 h-8 border border-white/25 bg-[#0B1728]/50 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
              >
                {heroManualPause ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label={t('Slide anterior', 'Previous slide')}
                className="w-8 h-8 border border-white/25 bg-[#0B1728]/50 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label={t('Próximo slide', 'Next slide')}
                className="w-8 h-8 border border-white/25 bg-[#0B1728]/50 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-w-4xl space-y-6">
            <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
              <span className="block">
                {t('EXCELÊNCIA EM', 'EXCELLENCE IN')}
              </span>
              <span className="block relative min-h-[2.2em] sm:min-h-[1.2em] text-[#C6A15B] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeSlide.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    {t(activeSlide.title)}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <div className="min-h-[4.5rem] sm:min-h-[3.75rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`sub-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl font-normal"
                >
                  {t(activeSlide.subtitle)}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/solicitar-cotacao"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Solicitar Cotação', 'Request Quote')}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/servicos"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold border border-white/30 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Conhecer os Serviços', 'Explore Services')}
                </Link>
              </div>

              {/* Interactive Slide Selectors */}
              <div className="flex items-center gap-2" role="tablist" aria-label={t('Destaques Hero', 'Hero Highlights')}>
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={heroSlideIdx === idx}
                    aria-label={t(slide.title)}
                    onClick={() => setHeroSlideIdx(idx)}
                    className={`h-2 transition-all duration-300 cursor-pointer ${
                      heroSlideIdx === idx
                        ? 'w-9 bg-[#C6A15B]'
                        : 'w-4 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-column visual indicators + GPU-animated progress track */}
        <div className="relative z-10 border-t border-white/15 bg-[#0B1728]/85 backdrop-blur-sm">
          {!effectivePaused && (
            <motion.div
              key={`progress-${activeSlide.id}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 5, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-0.5 bg-[#C6A15B]"
              aria-hidden="true"
            />
          )}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {HERO_INDICATORS.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = heroSlideIdx === idx;
                return (
                  <button
                    key={item.label.pt}
                    type="button"
                    onClick={() => setHeroSlideIdx(idx)}
                    className={`py-4 sm:px-5 first:pl-0 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'text-[#C6A15B]' : 'text-white hover:text-[#C6A15B]'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      {t(item.label)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOBRE A CHINZA */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Sobre a CHINZA', 'About CHINZA')}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1728] [text-wrap:balance]">
                  {t(
                    'Uma Parceira Estratégica para a Indústria',
                    'A Strategic Partner for Industry'
                  )}
                </h2>
                <div className="w-16 h-0.5 bg-[#C6A15B]" aria-hidden="true" />
                <div className="space-y-4 text-base text-[#252B33]/85 leading-relaxed">
                  <p>
                    {t(
                      'A CHINZA PROCUREMENT & SUPPLY CHAIN é uma empresa angolana sediada em Luanda, dedicada ao desenvolvimento de soluções integradas de procurement, sourcing estratégico, importação, exportação, distribuição industrial e logística.',
                      'CHINZA PROCUREMENT & SUPPLY CHAIN is an Angolan company headquartered in Luanda, dedicated to developing integrated solutions in procurement, strategic sourcing, import, export, industrial distribution, and logistics.'
                    )}
                  </p>
                  <p>
                    {t(
                      'Apoiamos empresas na identificação de fornecedores, aquisição de produtos e equipamentos, gestão de abastecimento e optimização dos processos logísticos.',
                      'We support organizations in identifying qualified suppliers, acquiring products and industrial equipment, managing supply replenishment, and optimizing logistics workflows.'
                    )}
                  </p>
                  <p>
                    {t(
                      'Com uma abordagem orientada para a eficiência, transparência e qualidade, procuramos estabelecer parcerias comerciais sustentáveis e responder às exigências dos mercados industriais.',
                      'With an approach grounded in efficiency, transparency, and quality, we build sustainable commercial partnerships tailored to the demands of industrial markets.'
                    )}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/quem-somos"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1728] hover:text-[#C6A15B] transition-colors"
                >
                  {t('Conhecer a Nossa Identidade Institucional', 'Explore Our Corporate Profile')}
                  <ArrowRight className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] lg:min-h-[420px] overflow-hidden border border-slate-200">
                <SafeImage
                  src="/src/assets/images/about_procurement_angola_1795176443126.jpg"
                  alt={t(
                    'Profissionais angolanos de procurement a analisar operações e planos logísticos em Luanda',
                    'Angolan procurement professionals reviewing supply and logistics operations in Luanda'
                  )}
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. NOSSOS SERVIÇOS */}
      <section id="servicos" className="bg-[#F3F5F7] py-20 md:py-24 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Nossos Serviços', 'Our Services')}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1728] [text-wrap:balance]">
                  {t(
                    'Soluções Integradas de Abastecimento e Logística',
                    'Integrated Supply & Logistics Solutions'
                  )}
                </h2>
              </div>
              <Link
                to="/servicos"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1728] hover:text-[#C6A15B] transition-colors whitespace-nowrap shrink-0"
              >
                {t('Ver todos os serviços', 'View all services')}
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={Math.min(idx * 0.05, 0.25)}>
                <article className="group h-full bg-white border border-slate-200 flex flex-col justify-between transition-all duration-200 hover:border-[#C6A15B] hover:-translate-y-0.5">
                  <div>
                    <div className="relative h-52 overflow-hidden bg-[#0B1728]">
                      <SafeImage
                        src={service.image}
                        alt={t(service.title)}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1728]/70 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3 left-4 flex items-center gap-2.5 text-white">
                        <span className="w-8 h-8 bg-[#0B1728]/90 border border-[#C6A15B]/70 text-[#C6A15B] flex items-center justify-center">
                          <ServiceIcon icon={service.icon} className="w-4 h-4" />
                        </span>
                        <span className="text-xs font-bold tracking-widest text-[#C6A15B] tabular-nums">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold tracking-tight text-[#0B1728]">
                        {t(service.title)}
                      </h3>
                      <p className="text-sm text-[#252B33]/80 leading-relaxed">
                        {t(service.shortDescription)}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      to={`/servicos/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1728] hover:text-[#C6A15B] transition-colors whitespace-nowrap"
                    >
                      {t('Saber Mais', 'Learn More')}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/solicitar-cotacao?servico=${encodeURIComponent(service.title.pt)}`}
                      className="px-4 py-2 text-xs font-bold bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t('Solicitar Serviço', 'Request Service')}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTORES DE ACTUAÇÃO */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Sectores de Actuação', 'Industry Sectors')}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1728] [text-wrap:balance]">
                  {t(
                    'Preparados para Operações Industriais Exigentes',
                    'Built for Demanding Industrial Operations'
                  )}
                </h2>
              </div>
              <Link
                to="/sectores"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1728] hover:text-[#C6A15B] transition-colors whitespace-nowrap shrink-0"
              >
                {t('Explorar todos os sectores', 'Explore all sectors')}
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {SECTORS.map((sector, index) => {
              const spanClass =
                index === 0
                  ? 'lg:col-span-6 lg:min-h-[300px]'
                  : index === 1
                    ? 'lg:col-span-6 lg:min-h-[300px]'
                    : index < 5
                      ? 'lg:col-span-4 lg:min-h-[250px]'
                      : 'lg:col-span-6 lg:min-h-[240px]';

              return (
                <Link
                  key={sector.id}
                  to={`/sectores#${sector.id}`}
                  className={`group relative overflow-hidden bg-[#0B1728] min-h-[230px] flex flex-col justify-end p-6 ${spanClass}`}
                >
                  <SafeImage
                    src={sector.image}
                    alt={t(sector.title)}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1728]/95 via-[#0B1728]/55 to-[#0B1728]/20"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#C6A15B] transition-colors">
                      {t(sector.title)}
                    </h3>
                    <p className="text-sm text-slate-200 line-clamp-2 max-w-lg">
                      {t(sector.summary)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PORQUÊ ESCOLHER A CHINZA? */}
      <section className="bg-gradient-to-b from-[#0B1728] to-[#172B45] text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                {t('Diferenciais Competitivos', 'Why Choose Us')}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                {t('Porquê Escolher a CHINZA?', 'Why Choose CHINZA?')}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
              {DIFFERENTIATORS.map((item) => (
                <div
                  key={item.number}
                  className="p-6 sm:p-7 border-r border-b border-white/15 space-y-3 hover:bg-white/[0.04] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#C6A15B] tabular-nums">
                      {item.number}
                    </span>
                    <Check className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {t(item.detail)}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. NOSSA METODOLOGIA (Interactive 5-Stage Explorer) */}
      <section className="bg-[#F3F5F7] py-20 md:py-24 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Nossa Metodologia', 'Our Methodology')}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1728] [text-wrap:balance]">
                  {t(
                    'Processo Estruturado em Cinco Etapas',
                    'A Five-Stage Operational Process'
                  )}
                </h2>
              </div>
              <p className="text-xs font-semibold text-[#252B33]/65">
                {t(
                  'Seleccione uma etapa para explorar os entregáveis operacionais',
                  'Select a stage to inspect operational deliverables'
                )}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {METHODOLOGY_STEPS.map((item, idx) => {
              const isActive = idx === activeMethodologyIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveMethodologyIdx(idx)}
                  aria-pressed={isActive}
                  className={`relative text-left border p-6 flex flex-col justify-between transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1728] border-[#C6A15B] text-white'
                      : 'bg-white border-slate-200 text-[#0B1728] hover:border-[#C6A15B]/70'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 text-xs font-bold tabular-nums transition-colors ${
                          isActive
                            ? 'bg-[#C6A15B] text-[#0B1728]'
                            : 'bg-[#0B1728] text-[#C6A15B]'
                        }`}
                      >
                        {item.step}
                      </span>
                      {idx < METHODOLOGY_STEPS.length - 1 && (
                        <ArrowRight
                          className={`hidden md:block w-4 h-4 ${
                            isActive ? 'text-[#C6A15B]' : 'text-[#C6A15B]/70'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3
                      className={`text-base font-bold leading-snug ${
                        isActive ? 'text-white' : 'text-[#0B1728]'
                      }`}
                    >
                      {t(item.title)}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? 'text-slate-300' : 'text-[#252B33]/80'
                      }`}
                    >
                      {t(item.detail)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Stage Deliverables Inspector */}
          <div className="mt-6 bg-white border border-slate-200 p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-3xl">
                  <p className="text-xs font-bold tracking-widest uppercase text-[#C6A15B] tabular-nums">
                    {t('Etapa Activa', 'Active Stage')} {activeStage.step} / 05 ·{' '}
                    {t(activeStage.title)}
                  </p>
                  <p className="text-base text-[#0B1728] font-medium leading-relaxed">
                    {t(activeStage.deliverables)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMethodologyIdx(
                        (prev) => (prev - 1 + METHODOLOGY_STEPS.length) % METHODOLOGY_STEPS.length
                      )
                    }
                    aria-label={t('Etapa anterior', 'Previous stage')}
                    className="w-9 h-9 border border-slate-300 text-[#0B1728] hover:border-[#C6A15B] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMethodologyIdx((prev) => (prev + 1) % METHODOLOGY_STEPS.length)
                    }
                    aria-label={t('Próxima etapa', 'Next stage')}
                    className="w-9 h-9 border border-slate-300 text-[#0B1728] hover:border-[#C6A15B] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <Link
                    to="/solicitar-cotacao"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap"
                  >
                    {t('Iniciar Processo', 'Start Process')}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 7. PARCEIROS E FORNECEDORES */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Parceiros e Fornecedores', 'Partners & Suppliers')}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1728] [text-wrap:balance]">
                  {t(
                    'Ecossistema de Fornecimento Nacional e Internacional',
                    'National & International Supply Ecosystem'
                  )}
                </h2>
              </div>
              <Link
                to="/parceiros"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1728] hover:text-[#C6A15B] transition-colors whitespace-nowrap shrink-0"
              >
                {t('Área de Parceiros', 'Partners Area')}
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {partners.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="border border-slate-200 bg-white p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[140px] hover:border-[#C6A15B]/70 transition-colors"
                >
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
                  <div>
                    <p className="text-sm font-bold text-[#0B1728]">{partner.name}</p>
                    <p className="text-xs text-[#252B33]/70">{partner.category}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {PARTNER_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.id} delay={Math.min(idx * 0.05, 0.2)}>
                  <div className="h-full border border-slate-200 bg-[#F3F5F7]/60 p-6 space-y-2.5 hover:border-[#C6A15B]/70 transition-colors">
                    <h3 className="text-base font-bold text-[#0B1728]">{t(pillar.title)}</h3>
                    <p className="text-sm text-[#252B33]/80 leading-relaxed">
                      {t(pillar.description)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          <Reveal>
            <div className="border border-slate-200 bg-[#F3F5F7] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0B1728]">
                  {t(
                    'Integração de Logótipos e Novos Fornecedores Qualificados',
                    'Official Partner Logos & Supplier Qualification'
                  )}
                </h3>
                <p className="text-sm text-[#252B33]/80">
                  {t(
                    'Apresente a sua empresa para qualificação na rede de fornecedores da CHINZA ou actualize os logótipos oficiais na área de gestão.',
                    'Submit your company for qualification in CHINZA’s supplier network or update official logos via the management area.'
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/solicitar-cotacao?servico=Parceria%20%2F%20Fornecedor"
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#0B1728] text-white hover:bg-[#172B45] transition-colors whitespace-nowrap"
                >
                  {t('Tornar-se Fornecedor', 'Become a Supplier')}
                </Link>
                <Link
                  to="/gestao"
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider border border-[#0B1728]/25 text-[#0B1728] hover:border-[#C6A15B] transition-colors whitespace-nowrap"
                >
                  {t('Gerir Logótipos', 'Manage Logos')}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. PORTFÓLIO */}
      <section className="bg-[#F3F5F7] py-20 md:py-24 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  {t('Portfólio & Capacidades', 'Portfolio & Capabilities')}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1728] [text-wrap:balance]">
                  {t(
                    'Áreas de Execução e Fornecimento Industrial',
                    'Operational Execution & Industrial Supply'
                  )}
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 bg-white p-1 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setPortfolioFilter('all')}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    portfolioFilter === 'all'
                      ? 'bg-[#0B1728] text-white'
                      : 'text-[#252B33] hover:text-[#0B1728]'
                  }`}
                >
                  {t('Todas', 'All')}
                </button>
                {PORTFOLIO_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPortfolioFilter(cat.id)}
                    className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      portfolioFilter === cat.id
                        ? 'bg-[#0B1728] text-white'
                        : 'text-[#252B33] hover:text-[#0B1728]'
                    }`}
                  >
                    {t(cat.label)}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((item) => {
                const catObj = PORTFOLIO_CATEGORIES.find((c) => c.id === item.category);
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white border border-slate-200 overflow-hidden flex flex-col hover:border-[#C6A15B]/70 transition-colors"
                  >
                    <div className="h-52 overflow-hidden bg-[#0B1728]">
                      <SafeImage
                        src={item.image}
                        alt={t(item.title)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold text-[#C6A15B]">
                          {catObj ? t(catObj.label) : item.category}
                        </p>
                        <h3 className="text-lg font-bold text-[#0B1728] leading-snug">
                          {t(item.title)}
                        </h3>
                        <p className="text-sm text-[#252B33]/80 leading-relaxed">
                          {t(item.description)}
                        </p>
                      </div>
                      <p className="pt-3 border-t border-slate-100 text-xs text-[#252B33]/65">
                        {t(item.scopeNote)}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="mt-10 flex justify-end">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1728] hover:text-[#C6A15B] transition-colors"
            >
              {t('Abrir Galeria Completa de Portfólio', 'Open Full Portfolio Gallery')}
              <ArrowRight className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FEEDBACK & AVALIAÇÃO */}
      <FeedbackSection background="white" />

      {/* 10. CHAMADA PARA ACÇÃO */}
      <CtaBanner />
    </>
  );
};
