import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Trash2,
  Plus,
  Download,
  RotateCcw,
  Building2,
  Briefcase,
  MessageSquareText,
  Star,
  Inbox,
  Share2,
  Check,
  Mail,
  Phone,
} from 'lucide-react';
import {
  fetchPartners,
  createPartner,
  removePartner,
  resetPartners,
  loadPartners,
  type PartnerItem,
} from '../data/partners';
import {
  PORTFOLIO_CATEGORIES,
  fetchPortfolioItems,
  createPortfolioItem,
  removePortfolioItem,
  resetPortfolioItems,
  loadPortfolioItems,
  type PortfolioCategoryId,
  type PortfolioItem,
} from '../data/portfolio';
import {
  fetchFeedbacks,
  deleteFeedback,
  type FeedbackEntry,
} from '../data/feedback';
import {
  fetchQuotes,
  updateQuoteStatus,
  deleteQuote,
  type QuoteRecord,
  type QuoteStatus,
} from '../data/quotes';
import {
  fetchSocialUrls,
  loadSocialUrls,
  updateSocialUrls,
  type SocialOverrides,
} from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';

type ManagementTab = 'partners' | 'portfolio' | 'quotes' | 'social' | 'feedback';

export const ManagementPage: React.FC = () => {
  const { t } = useLanguage();

  const [authorized, setAuthorized] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('key') === 'chinza-admin-2026' || sessionStorage.getItem('chinza_admin_auth') === 'true';
  });
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState(false);

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === '2026' || pinInput.trim() === 'chinza-admin-2026') {
      sessionStorage.setItem('chinza_admin_auth', 'true');
      setAuthorized(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const [activeTab, setActiveTab] = useState<ManagementTab>('partners');
  const [partners, setPartners] = useState<PartnerItem[]>(() => loadPartners());
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => loadPortfolioItems());
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [feedbackItems, setFeedbackItems] = useState<FeedbackEntry[]>([]);
  const [socialForm, setSocialForm] = useState<SocialOverrides>(() => loadSocialUrls());

  const [partnerName, setPartnerName] = useState('');
  const [partnerCategory, setPartnerCategory] = useState('Fabricante OEM');
  const [partnerLogoUrl, setPartnerLogoUrl] = useState('');
  const [partnerWebsiteUrl, setPartnerWebsiteUrl] = useState('');

  const [itemTitlePt, setItemTitlePt] = useState('');
  const [itemCategory, setItemCategory] = useState<PortfolioCategoryId>('equipamentos');
  const [itemDescriptionPt, setItemDescriptionPt] = useState('');
  const [itemImageUrl, setItemImageUrl] = useState('');
  const [itemScopeNote, setItemScopeNote] = useState('Projecto Executado');

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!authorized) {
    return (
      <div className="min-h-[70vh] bg-[#0B1728] text-white flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-[#172B45] border border-white/20 p-8 space-y-6 shadow-2xl">
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-bold text-white">
              {t('Área de Administração Restrita', 'Restricted Administration Area')}
            </h1>
            <p className="text-sm text-slate-300">
              {t(
                'Introduza o PIN ou chave de segurança para gerir logótipos e dados da CHINZA.',
                'Enter security PIN or key to manage CHINZA logos and records.'
              )}
            </p>
          </div>

          <form onSubmit={handleAuthorize} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#C6A15B] mb-1">
                {t('PIN de Segurança / Chave', 'Security PIN / Key')}
              </label>
              <input
                type="password"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full px-4 py-3 bg-[#0B1728] border border-white/30 text-white text-center tracking-widest text-lg"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-400 text-center font-semibold">
                {t('PIN ou chave inválida. Tente novamente.', 'Invalid PIN or key. Please try again.')}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors cursor-pointer"
            >
              {t('Desbloquear Administração', 'Unlock Administration')}
            </button>
          </form>
        </div>
      </div>
    );
  }

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchPartners(),
      fetchPortfolioItems(),
      fetchQuotes(),
      fetchFeedbacks(),
      fetchSocialUrls(),
    ]).then(([pData, portData, qData, fData]) => {
      if (!active) return;
      setPartners(pData);
      setPortfolio(portData);
      setQuotes(qData);
      setFeedbackItems(fData);
      setSocialForm(loadSocialUrls());
    });
    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 4000);
  };

  const handleImageFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      showToast(
        t(
          'A imagem deve ter no máximo 1.5 MB para armazenamento.',
          'Image must be 1.5 MB or smaller for storage.'
        )
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setter(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName.trim() || submitting) return;
    setSubmitting(true);
    try {
      const created = await createPartner({
        name: partnerName.trim(),
        category: partnerCategory.trim() || 'Parceiro Comercial',
        logoUrl: partnerLogoUrl.trim(),
        websiteUrl: partnerWebsiteUrl.trim() || undefined,
      });
      setPartners((prev) => [...prev, created]);
      setPartnerName('');
      setPartnerLogoUrl('');
      setPartnerWebsiteUrl('');
      showToast(
        t(
          'Parceiro guardado e sincronizado no servidor.',
          'Partner saved and synced to the server.'
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemovePartner = async (id: string) => {
    await removePartner(id);
    setPartners((prev) => prev.filter((p) => p.id !== id));
    showToast(t('Parceiro removido.', 'Partner removed.'));
  };

  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemTitlePt.trim() || !itemDescriptionPt.trim() || submitting) return;
    setSubmitting(true);
    try {
      const created = await createPortfolioItem({
        title: itemTitlePt.trim(),
        description: itemDescriptionPt.trim(),
        category: itemCategory,
        image: itemImageUrl.trim() || undefined,
        scopeNote: itemScopeNote.trim() || undefined,
      });
      setPortfolio((prev) => [created, ...prev]);
      setItemTitlePt('');
      setItemDescriptionPt('');
      setItemImageUrl('');
      showToast(
        t(
          'Item adicionado ao portfólio e sincronizado no servidor.',
          'Portfolio item saved and synced to the server.'
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemovePortfolio = async (id: string) => {
    await removePortfolioItem(id);
    setPortfolio((prev) => prev.filter((item) => item.id !== id));
    showToast(t('Item removido do portfólio.', 'Item removed from portfolio.'));
  };

  const handleQuoteStatusChange = async (id: string, status: QuoteStatus) => {
    await updateQuoteStatus(id, status);
    setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    showToast(t('Estado do pedido actualizado.', 'Request status updated.'));
  };

  const handleDeleteQuote = async (id: string) => {
    await deleteQuote(id);
    setQuotes((prev) => prev.filter((q) => q.id !== id));
    showToast(t('Pedido de cotação eliminado.', 'Quotation request deleted.'));
  };

  const handleSaveSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await updateSocialUrls(socialForm);
      showToast(
        t(
          'Ligações de redes sociais actualizadas em todo o site.',
          'Social links updated across the website.'
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemoveFeedback = async (id: string) => {
    await deleteFeedback(id);
    setFeedbackItems((prev) => prev.filter((item) => item.id !== id));
    showToast(t('Feedback removido.', 'Feedback removed.'));
  };

  const handleResetDefaults = async () => {
    const [pDefaults, portDefaults] = await Promise.all([
      resetPartners(),
      resetPortfolioItems(),
    ]);
    setPartners(pDefaults);
    setPortfolio(portDefaults);
    showToast(
      t(
        'Parceiros e portfólio restaurados para a configuração base do projecto.',
        'Partners and portfolio restored to default project configuration.'
      )
    );
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      partners,
      portfolio,
      quotes,
      feedback: feedbackItems,
      social: socialForm,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chinza-conteudo-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: ManagementTab; label: string; count?: number; icon: React.ReactNode }[] = [
    {
      id: 'partners',
      label: t('Parceiros', 'Partners'),
      count: partners.length,
      icon: <Building2 className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'portfolio',
      label: t('Portfólio', 'Portfolio'),
      count: portfolio.length,
      icon: <Briefcase className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'quotes',
      label: t('Pedidos de Cotação', 'Quote Requests'),
      count: quotes.length,
      icon: <Inbox className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'social',
      label: t('Redes Sociais', 'Social Channels'),
      icon: <Share2 className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'feedback',
      label: t('Feedback', 'Feedback'),
      count: feedbackItems.length,
      icon: <MessageSquareText className="w-4 h-4" aria-hidden="true" />,
    },
  ];

  const statusLabel = (s: QuoteStatus) => {
    if (s === 'novo') return t('Novo', 'New');
    if (s === 'em-analise') return t('Em Análise', 'In Review');
    return t('Respondido', 'Responded');
  };

  return (
    <>
      <SeoHead
        titlePt="Gestão Dinâmica de Conteúdos | CHINZA"
        titleEn="Dynamic Content Manager | CHINZA"
        descriptionPt="Painel de administração dinâmica de parceiros, portfólio, pedidos de cotação, canais digitais e feedback da CHINZA Luanda, Lda."
        descriptionEn="Dynamic administration panel for CHINZA Luanda, Lda. partners, portfolio, quote inbox, social channels, and client feedback."
        path="/gestao"
      />

      <PageHero
        kicker={t('Administração Dinâmica', 'Dynamic Administration')}
        rotatingTitles={[
          t('Gestão de Conteúdos & Pedidos', 'Content & Requests Manager'),
          t('Administração Dinâmica no Servidor', 'Live Server Administration'),
          t('Parceiros, Portfólio e Caixa de Cotações', 'Partners, Portfolio & Quotation Inbox'),
        ]}
        subtitle={t(
          'Gerencie parceiros, portfólio, pedidos de cotação recebidos, canais digitais e avaliações de clientes com sincronização em tempo real no servidor.',
          'Manage partners, portfolio items, incoming quote requests, social channels, and client reviews with live server persistence.'
        )}
        image="/src/assets/images/about_procurement_angola_1795176443126.jpg"
        imageAlt={t(
          'Equipa de gestão da CHINZA em Luanda',
          'CHINZA management team in Luanda'
        )}
        action={
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {t('Exportar JSON', 'Export JSON')}
            </button>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider border border-white/30 bg-[#0B1728]/50 text-white hover:border-[#C6A15B] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              {t('Repor Padrão', 'Reset Defaults')}
            </button>
          </div>
        }
      />

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-[#C6A15B] text-[#0B1728] px-4 py-3 text-center text-sm font-semibold"
          >
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Tabs Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-4 text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0B1728]'
                    : 'text-[#252B33]/70 hover:text-[#0B1728]'
                }`}
              >
                <span className={isActive ? 'text-[#C6A15B]' : 'text-slate-400'}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      isActive
                        ? 'bg-[#0B1728] text-[#C6A15B]'
                        : 'bg-slate-100 text-[#0B1728]/70'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
                {isActive && (
                  <motion.span
                    layoutId="gestao-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C6A15B]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <section className="bg-[#F3F5F7] py-14 min-h-[520px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {activeTab === 'partners' && (
              <motion.div
                key="tab-partners"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 bg-white border border-slate-200 p-7 space-y-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <Building2 className="w-5 h-5 text-[#C6A15B]" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#0B1728]">
                      {t('Adicionar Parceiro Oficial', 'Add Official Partner')}
                    </h2>
                  </div>

                  <form onSubmit={handleAddPartner} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        {t('Nome oficial da empresa parceira', 'Official partner company name')}
                      </label>
                      <input
                        type="text"
                        required
                        value={partnerName}
                        onChange={(e) => setPartnerName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                        placeholder={t('Nome oficial do parceiro', 'Official partner name')}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                          {t('Categoria', 'Category')}
                        </label>
                        <input
                          type="text"
                          value={partnerCategory}
                          onChange={(e) => setPartnerCategory(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                          Website (opcional)
                        </label>
                        <input
                          type="url"
                          value={partnerWebsiteUrl}
                          onChange={(e) => setPartnerWebsiteUrl(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                          placeholder="https://..."
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        {t('Logótipo (URL ou Carregar Ficheiro)', 'Logo (URL or Upload File)')}
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={partnerLogoUrl}
                          onChange={(e) => setPartnerLogoUrl(e.target.value)}
                          className="flex-1 px-3.5 py-2.5 text-sm border border-slate-300"
                          placeholder="/partners/logo.png"
                        />
                        <label className="px-4 py-2.5 text-xs font-bold bg-[#F3F5F7] border border-slate-300 text-[#0B1728] cursor-pointer text-center whitespace-nowrap">
                          {t('Carregar Imagem', 'Upload Image')}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageFileUpload(e, setPartnerLogoUrl)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#0B1728] text-white hover:bg-[#172B45] disabled:opacity-60 cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                      {t('Adicionar Parceiro', 'Add Partner')}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 bg-white border border-slate-200 p-7 space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1728]">
                    {t('Parceiros Registados no Servidor', 'Server-Synced Partners')} ({partners.length})
                  </h3>
                  {partners.length === 0 ? (
                    <p className="text-sm text-[#252B33]/70 py-6">
                      {t(
                        'Nenhum logótipo oficial adicionado ainda. Utilize o formulário ao lado para publicar parceiros oficiais na página inicial e em Parceiros.',
                        'No official partner logos added yet. Use the form to publish official partners across the homepage and Partners page.'
                      )}
                    </p>
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {partners.map((p) => (
                        <li key={p.id} className="py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            {p.logoUrl ? (
                              <img
                                src={p.logoUrl}
                                alt={p.name}
                                className="w-12 h-12 object-contain border border-slate-200 p-1 shrink-0"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-[#F3F5F7] flex items-center justify-center shrink-0">
                                <Building2 className="w-5 h-5 text-[#0B1728]" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#0B1728] truncate">{p.name}</p>
                              <p className="text-xs text-[#252B33]/70">{p.category}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemovePartner(p.id)}
                            aria-label={t('Remover parceiro', 'Remove partner')}
                            className="p-2 text-red-700 hover:bg-red-50 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'portfolio' && (
              <motion.div
                key="tab-portfolio"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 bg-white border border-slate-200 p-7 space-y-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <Briefcase className="w-5 h-5 text-[#C6A15B]" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#0B1728]">
                      {t('Adicionar Item ao Portfólio', 'Add Portfolio Item')}
                    </h2>
                  </div>

                  <form onSubmit={handleAddPortfolio} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        {t('Título do projecto / fornecimento', 'Project / supply title')}
                      </label>
                      <input
                        type="text"
                        required
                        value={itemTitlePt}
                        onChange={(e) => setItemTitlePt(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                        placeholder={t('Título descritivo', 'Descriptive title')}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                          {t('Categoria', 'Category')}
                        </label>
                        <select
                          value={itemCategory}
                          onChange={(e) => setItemCategory(e.target.value as PortfolioCategoryId)}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white"
                        >
                          {PORTFOLIO_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {t(cat.label)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                          {t('Nota de Enquadramento', 'Scope Note')}
                        </label>
                        <input
                          type="text"
                          value={itemScopeNote}
                          onChange={(e) => setItemScopeNote(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        {t('Descrição', 'Description')}
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={itemDescriptionPt}
                        onChange={(e) => setItemDescriptionPt(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                        placeholder={t('Descrição técnica da operação ou fornecimento...', 'Technical description...')}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        {t('Imagem (URL ou Carregar Ficheiro)', 'Image (URL or Upload File)')}
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={itemImageUrl}
                          onChange={(e) => setItemImageUrl(e.target.value)}
                          className="flex-1 px-3.5 py-2.5 text-sm border border-slate-300"
                          placeholder="/portfolio/imagem.jpg"
                        />
                        <label className="px-4 py-2.5 text-xs font-bold bg-[#F3F5F7] border border-slate-300 text-[#0B1728] cursor-pointer text-center whitespace-nowrap">
                          {t('Carregar Imagem', 'Upload Image')}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageFileUpload(e, setItemImageUrl)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#0B1728] text-white hover:bg-[#172B45] disabled:opacity-60 cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                      {t('Adicionar ao Portfólio', 'Add to Portfolio')}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 bg-white border border-slate-200 p-7 space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1728]">
                    {t('Registos Activos no Portfólio', 'Active Portfolio Items')} ({portfolio.length})
                  </h3>
                  <ul className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
                    {portfolio.map((item) => (
                      <li key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-14 h-11 shrink-0 overflow-hidden bg-[#0B1728]">
                            <SafeImage
                              src={item.image}
                              alt={t(item.title)}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#0B1728] truncate">
                              {t(item.title)}
                            </p>
                            <p className="text-xs text-[#252B33]/70">
                              {item.category} · {t(item.scopeNote)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemovePortfolio(item.id)}
                          aria-label={t('Remover item', 'Remove item')}
                          className="p-2 text-red-700 hover:bg-red-50 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'quotes' && (
              <motion.div
                key="tab-quotes"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="bg-white border border-slate-200 p-7 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <Inbox className="w-5 h-5 text-[#C6A15B]" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#0B1728]">
                      {t('Caixa de Pedidos de Cotação', 'Quotation Requests Inbox')} ({quotes.length})
                    </h2>
                  </div>
                </div>

                {quotes.length === 0 ? (
                  <p className="text-sm text-[#252B33]/75 py-8 text-center">
                    {t(
                      'Ainda não existem pedidos submetidos através do formulário de cotação. Todos os novos pedidos aparecerão aqui automaticamente.',
                      'No quote requests submitted yet. All incoming inquiries from the quote form will appear here automatically.'
                    )}
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {quotes.map((q) => (
                      <li key={q.id} className="py-5 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-bold text-[#C6A15B] tabular-nums">
                                {q.referenceId}
                              </span>
                              <span className="font-bold text-[#0B1728]">{q.fullName}</span>
                              <span className="text-[#252B33]/70">· {q.companyName}</span>
                              {q.service && (
                                <span className="text-[#0B1728]/80 font-semibold">
                                  · {q.service}
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-bold text-[#0B1728]">{q.subject}</h3>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={q.status}
                              onChange={(e) =>
                                handleQuoteStatusChange(q.id, e.target.value as QuoteStatus)
                              }
                              aria-label={t('Estado do pedido', 'Request status')}
                              className="px-3 py-1.5 text-xs font-bold border border-slate-300 bg-white text-[#0B1728]"
                            >
                              <option value="novo">{statusLabel('novo')}</option>
                              <option value="em-analise">{statusLabel('em-analise')}</option>
                              <option value="respondido">{statusLabel('respondido')}</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => handleDeleteQuote(q.id)}
                              aria-label={t('Eliminar pedido', 'Delete request')}
                              className="p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-[#252B33]/85 leading-relaxed">{q.description}</p>

                        <div className="flex flex-wrap items-center gap-5 text-xs text-[#252B33]/75">
                          <a
                            href={`mailto:${q.email}`}
                            className="inline-flex items-center gap-1.5 hover:text-[#0B1728]"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
                            {q.email}
                          </a>
                          <a
                            href={`tel:${q.phone}`}
                            className="inline-flex items-center gap-1.5 hover:text-[#0B1728]"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
                            {q.phone}
                          </a>
                          <span>{new Date(q.createdAt).toLocaleString()}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}

            {activeTab === 'social' && (
              <motion.div
                key="tab-social"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="max-w-3xl bg-white border border-slate-200 p-7 space-y-6"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <Share2 className="w-5 h-5 text-[#C6A15B]" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-[#0B1728]">
                    {t('Canais Digitais & Redes Sociais', 'Digital Channels & Social Links')}
                  </h2>
                </div>

                <form onSubmit={handleSaveSocial} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        Facebook URL
                      </label>
                      <input
                        type="url"
                        value={socialForm.facebook ?? ''}
                        onChange={(e) =>
                          setSocialForm((prev) => ({ ...prev, facebook: e.target.value }))
                        }
                        placeholder="https://facebook.com/..."
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={socialForm.instagram ?? ''}
                        onChange={(e) =>
                          setSocialForm((prev) => ({ ...prev, instagram: e.target.value }))
                        }
                        placeholder="https://instagram.com/..."
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        value={socialForm.linkedin ?? ''}
                        onChange={(e) =>
                          setSocialForm((prev) => ({ ...prev, linkedin: e.target.value }))
                        }
                        placeholder="https://linkedin.com/company/..."
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728] mb-1">
                        WhatsApp URL
                      </label>
                      <input
                        type="url"
                        value={socialForm.whatsapp ?? 'https://wa.me/244922015189'}
                        onChange={(e) =>
                          setSocialForm((prev) => ({ ...prev, whatsapp: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] disabled:opacity-60 cursor-pointer"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    {t('Guardar Canais no Servidor', 'Save Channels to Server')}
                  </button>
                </form>
              </motion.div>
            )}

            {activeTab === 'feedback' && (
              <motion.div
                key="tab-feedback"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="bg-white border border-slate-200 p-7 space-y-5"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <MessageSquareText className="w-5 h-5 text-[#C6A15B]" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-[#0B1728]">
                    {t('Feedback de Clientes & Parceiros', 'Client & Partner Feedback')} ({feedbackItems.length})
                  </h2>
                </div>

                {feedbackItems.length === 0 ? (
                  <p className="text-sm text-[#252B33]/75">
                    {t(
                      'Nenhum comentário ou avaliação submetida até ao momento.',
                      'No feedback or reviews submitted yet.'
                    )}
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {feedbackItems.map((fb) => (
                      <li key={fb.id} className="py-4 flex items-start justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-bold text-[#0B1728]">{fb.name}</span>
                            <span className="text-[#252B33]/70">· {fb.company}</span>
                            <span className="text-[#C6A15B] font-semibold">· {fb.service}</span>
                            <span className="inline-flex items-center gap-0.5 font-bold text-[#0B1728]">
                              · <Star className="w-3.5 h-3.5 fill-[#C6A15B] text-[#C6A15B]" aria-hidden="true" /> {fb.rating}/5
                            </span>
                          </div>
                          <p className="text-sm text-[#252B33]/85">"{fb.comment}"</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFeedback(fb.id)}
                          aria-label={t('Remover feedback', 'Remove feedback')}
                          className="p-2 text-red-700 hover:bg-red-50 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};
