import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, Plus, ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  fetchPortfolioItems,
  loadPortfolioItems,
  type PortfolioCategoryId,
  type PortfolioItem,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { PageHero } from '../components/PageHero';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';

export const PortfolioPage: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | PortfolioCategoryId>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [items, setItems] = useState<PortfolioItem[]>(() => loadPortfolioItems());

  useEffect(() => {
    let active = true;
    fetchPortfolioItems().then((data) => {
      if (active) setItems(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  return (
    <>
      <SeoHead
        titlePt="Portfólio & Capacidades | CHINZA Procurement & Supply Chain"
        titleEn="Portfolio & Capabilities | CHINZA Procurement & Supply Chain"
        descriptionPt="Galeria de capacidades operacionais em fornecimento de equipamentos, procurement, operações logísticas, importação, exportação e distribuição industrial."
        descriptionEn="Gallery of operational capabilities in equipment supply, procurement, logistics operations, import/export, and industrial distribution."
        path="/portfolio"
      />

      <PageHero
        kicker={t('Portfólio Institucional', 'Institutional Portfolio')}
        rotatingTitles={[
          t('Portfólio & Soluções Operacionais', 'Portfolio & Operational Solutions'),
          t('Capacidades Técnicas e Fornecimentos', 'Technical Capabilities & Supplies'),
          t('Rigor e Transparência em Cada Projecto', 'Rigor & Transparency in Every Project'),
        ]}
        subtitle={t(
          'Apresentação das frentes de execução da CHINZA em fornecimento de equipamentos, projectos de procurement, logística, comércio externo e distribuição industrial.',
          'Overview of CHINZA execution capabilities across equipment supply, procurement projects, logistics, foreign trade, and industrial distribution.'
        )}
        image="/src/assets/images/mining_infrastructure_angola_1795176443063.jpg"
        imageAlt={t(
          'Operações industriais e mineiras em Angola',
          'Industrial and mining operations in Angola'
        )}
        action={
          <Link
            to="/gestao"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider border border-white/30 bg-[#0B1728]/50 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {t('Adicionar / Gerir Itens', 'Add / Manage Items')}
          </Link>
        }
      />

      <section className="bg-[#F3F5F7] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Filter Controls */}
          <div className="flex flex-wrap gap-2 bg-white p-2 border border-slate-200">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#0B1728] text-white'
                  : 'text-[#252B33] hover:text-[#0B1728]'
              }`}
            >
              {t('Todas as Categorias', 'All Categories')}
            </button>
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === cat.id
                    ? 'bg-[#0B1728] text-white'
                    : 'text-[#252B33] hover:text-[#0B1728]'
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>

          {/* Grid */}
          {visibleItems.length === 0 ? (
            <div className="bg-white border border-slate-200 p-12 text-center space-y-4">
              <p className="text-base font-medium text-[#0B1728]">
                {t(
                  'Nenhum registo encontrado nesta categoria.',
                  'No items found in this category.'
                )}
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#0B1728] text-white cursor-pointer"
              >
                {t('Mostrar Todas', 'Show All')}
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item) => {
                  const catObj = PORTFOLIO_CATEGORIES.find((c) => c.id === item.category);
                  return (
                    <motion.article
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="group bg-white border border-slate-200 flex flex-col justify-between overflow-hidden hover:border-[#C6A15B] transition-colors"
                    >
                      <div>
                        <div className="h-56 overflow-hidden bg-[#0B1728]">
                          <SafeImage
                            src={item.image}
                            alt={t(item.title)}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="p-6 space-y-3">
                          <p className="text-xs font-semibold text-[#C6A15B]">
                            {catObj ? t(catObj.label) : item.category}
                          </p>
                          <h2 className="text-lg font-bold text-[#0B1728] leading-snug">
                            {t(item.title)}
                          </h2>
                          <p className="text-sm text-[#252B33]/80 leading-relaxed">
                            {t(item.description)}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <span className="text-xs text-[#252B33]/65 truncate">
                          {t(item.scopeNote)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="text-xs font-bold uppercase tracking-wider text-[#0B1728] hover:text-[#C6A15B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t('Ver Detalhe', 'View Detail')}
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Inspection Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            className="fixed inset-0 z-50 bg-[#0B1728]/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white max-w-2xl w-full border border-slate-200 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 sm:h-72 bg-[#0B1728]">
                <SafeImage
                  src={selectedItem.image}
                  alt={t(selectedItem.title)}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label={t('Fechar', 'Close')}
                  className="absolute top-4 right-4 w-10 h-10 bg-[#0B1728]/90 text-white hover:text-[#C6A15B] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <p className="text-xs font-semibold text-[#C6A15B]">
                  {t(
                    PORTFOLIO_CATEGORIES.find((c) => c.id === selectedItem.category)?.label || {
                      pt: selectedItem.category,
                      en: selectedItem.category,
                    }
                  )}
                </p>
                <h2 id="portfolio-modal-title" className="text-2xl font-bold text-[#0B1728]">
                  {t(selectedItem.title)}
                </h2>
                <p className="text-base text-[#252B33]/85 leading-relaxed">
                  {t(selectedItem.description)}
                </p>
                <p className="text-xs text-[#252B33]/65 pt-2 border-t border-slate-100">
                  {t(selectedItem.scopeNote)}
                </p>
                <div className="pt-3 flex justify-end gap-3">
                  <Link
                    to={`/solicitar-cotacao?assunto=${encodeURIComponent(t(selectedItem.title))}`}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors"
                  >
                    {t('Solicitar Solução Semelhante', 'Request Similar Solution')}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBanner />
    </>
  );
};
