import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  ExternalLink,
  Settings,
  Check,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  COMPANY_INFO,
  fetchSocialUrls,
  getResolvedSocialChannels,
  loadSocialUrls,
  updateSocialUrls,
  type SocialId,
} from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHero } from '../components/PageHero';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';

export const SocialChannelsPage: React.FC = () => {
  const { t } = useLanguage();
  const [channels, setChannels] = useState(() => getResolvedSocialChannels());
  const [editingId, setEditingId] = useState<SocialId | null>(null);
  const [draftUrl, setDraftUrl] = useState('');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchSocialUrls().then((items) => {
      if (active) setChannels(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleStartEdit = (id: SocialId, currentUrl: string | null) => {
    setEditingId(id);
    setDraftUrl(currentUrl || '');
  };

  const handleSaveUrl = async (e: React.FormEvent, id: SocialId) => {
    e.preventDefault();
    const existing = loadSocialUrls();
    const updated = { ...existing, [id]: draftUrl.trim() };
    const nextChannels = await updateSocialUrls(updated);
    setChannels(nextChannels);
    setEditingId(null);
    setSavedMsg(
      t(
        'Ligação oficial actualizada e sincronizada com o servidor.',
        'Official page link updated and synced with server.'
      )
    );
    window.setTimeout(() => setSavedMsg(null), 4000);
  };

  const descriptions: Record<SocialId, { pt: string; en: string }> = {
    facebook: {
      pt: 'Acompanhe as actualizações institucionais, comunicados operacionais e presença empresarial da CHINZA Luanda, Lda. no Facebook.',
      en: 'Follow institutional updates, operational announcements, and corporate news from CHINZA Luanda, Lda. on Facebook.',
    },
    instagram: {
      pt: 'Veja registos visuais das nossas operações, logística portuária, fornecimento industrial e actividades em Angola no Instagram.',
      en: 'Explore visual highlights of our operations, port logistics, industrial supply, and activities in Angola on Instagram.',
    },
    whatsapp: {
      pt: `Atendimento directo com a equipa comercial da CHINZA através do número principal ${COMPANY_INFO.primaryPhone.display}.`,
      en: `Direct communication with CHINZA’s commercial team via primary number ${COMPANY_INFO.primaryPhone.display}.`,
    },
    linkedin: {
      pt: 'Ligação corporativa, parcerias estratégicas e posicionamento B2B da CHINZA Procurement & Supply Chain no LinkedIn.',
      en: 'Corporate networking, strategic partnerships, and B2B positioning for CHINZA Procurement & Supply Chain on LinkedIn.',
    },
  };

  return (
    <>
      <SeoHead
        titlePt="Redes Sociais — Facebook, Instagram e WhatsApp | CHINZA"
        titleEn="Social Channels — Facebook, Instagram & WhatsApp | CHINZA"
        descriptionPt="Canais digitais oficiais da CHINZA Luanda, Lda.: páginas de Facebook, Instagram e atendimento directo via WhatsApp."
        descriptionEn="Official digital channels for CHINZA Luanda, Lda.: Facebook, Instagram pages, and direct WhatsApp support."
        path="/redes-sociais"
      />

      <PageHero
        kicker={`${COMPANY_INFO.legalName} · ${t('Canais Digitais', 'Digital Channels')}`}
        rotatingTitles={[
          t('Facebook, Instagram & WhatsApp', 'Facebook, Instagram & WhatsApp'),
          t('Acompanhe a CHINZA Online', 'Follow CHINZA Online'),
          t('Canais Oficiais e Atendimento Directo', 'Official Channels & Direct Support'),
        ]}
        subtitle={t(
          'Aceda aos canais sociais oficiais e ao atendimento directo da CHINZA Procurement & Supply Chain em Luanda.',
          'Access the official social channels and direct support of CHINZA Procurement & Supply Chain in Luanda.'
        )}
        image="/src/assets/images/hero_port_terminal_angola_1795176442813.jpg"
        imageAlt={t(
          'Terminal portuário de Luanda em Angola',
          'Luanda port terminal in Angola'
        )}
      />

      {savedMsg && (
        <div className="bg-[#C6A15B] text-[#0B1728] px-4 py-3 text-center text-sm font-semibold">
          {savedMsg}
        </div>
      )}

      <section className="bg-[#F3F5F7] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {channels.map((ch) => {
              const renderIcon = () => {
                if (ch.id === 'whatsapp') {
                  return <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />;
                }
                if (ch.id === 'facebook') {
                  return <Facebook className="w-5 h-5" aria-hidden="true" />;
                }
                if (ch.id === 'instagram') {
                  return <Instagram className="w-5 h-5" aria-hidden="true" />;
                }
                return <Linkedin className="w-5 h-5" aria-hidden="true" />;
              };

              return (
                <article
                  key={ch.id}
                  className="bg-white border border-slate-200 p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 bg-[#0B1728] text-[#C6A15B] flex items-center justify-center">
                          {renderIcon()}
                        </span>
                        <div>
                          <h2 className="text-xl font-bold text-[#0B1728]">{ch.label}</h2>
                          <p className="text-xs text-[#252B33]/70">
                            {ch.url
                              ? t('Canal Oficial Activo', 'Active Official Channel')
                              : t('Aguardar ligação oficial da empresa', 'Pending official company URL')}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleStartEdit(ch.id, ch.url)}
                        title={t('Configurar URL oficial', 'Configure official URL')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 text-[#0B1728] hover:border-[#C6A15B] cursor-pointer"
                      >
                        <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                        {t('Configurar URL', 'Set URL')}
                      </button>
                    </div>

                    <p className="text-sm sm:text-base text-[#252B33]/85 leading-relaxed">
                      {t(descriptions[ch.id])}
                    </p>

                    {editingId === ch.id && (
                      <form
                        onSubmit={(e) => handleSaveUrl(e, ch.id)}
                        className="p-4 bg-[#F3F5F7] border border-slate-200 space-y-3"
                      >
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1728]">
                          {t(`URL Oficial ${ch.label}`, `Official ${ch.label} URL`)}
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="url"
                            required
                            value={draftUrl}
                            onChange={(e) => setDraftUrl(e.target.value)}
                            placeholder={`https://www.${ch.id}.com/...`}
                            className="flex-1 px-3 py-2 text-sm bg-white border border-slate-300"
                          />
                          <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold uppercase bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            {t('Guardar', 'Save')}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    {ch.url ? (
                      <a
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors"
                      >
                        {t(`Abrir ${ch.label}`, `Open ${ch.label}`)}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleStartEdit(ch.id, ch.url)}
                        className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#0B1728] text-white hover:bg-[#172B45] transition-colors cursor-pointer"
                      >
                        {t(`Associar Página ${ch.label}`, `Link ${ch.label} Page`)}
                      </button>
                    )}

                    <Link
                      to="/contactos"
                      className="text-xs font-semibold text-[#0B1728] hover:text-[#C6A15B] transition-colors"
                    >
                      {t('Ver Outros Contactos', 'Other Contacts')}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
};
