import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
  Globe,
} from 'lucide-react';
import {
  COMPANY_INFO,
  fetchSocialUrls,
  getResolvedSocialChannels,
  type SocialChannel,
} from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './WhatsAppIcon';
import { DynamicTicker } from './DynamicTicker';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [socialChannels, setSocialChannels] = useState<SocialChannel[]>(() =>
    getResolvedSocialChannels()
  );

  useEffect(() => {
    let active = true;
    fetchSocialUrls().then((items) => {
      if (active) setSocialChannels(items);
    });
    const onSocialUpdated = () => setSocialChannels(getResolvedSocialChannels());
    window.addEventListener('chinza-social-updated', onSocialUpdated);
    return () => {
      active = false;
      window.removeEventListener('chinza-social-updated', onSocialUpdated);
    };
  }, []);

  const navItems = [
    { to: '/', label: t('Início', 'Home') },
    { to: '/quem-somos', label: t('Quem Somos', 'About Us') },
    { to: '/servicos', label: t('Serviços', 'Services') },
    { to: '/sectores', label: t('Sectores', 'Sectors') },
    { to: '/portfolio', label: t('Portfólio', 'Portfolio') },
    { to: '/parceiros', label: t('Parceiros', 'Partners') },
    { to: '/contactos', label: t('Contactos', 'Contacts') },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252B33]">
      {/* Dynamic Moving Ticker Banner */}
      <DynamicTicker />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#0B1728]/98 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Official CHINZA Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center bg-white px-3 py-1.5 shrink-0 shadow-xs"
            aria-label="CHINZA Procurement and Supply Chain"
          >
            <img
              src={COMPANY_INFO.logoHorizontal}
              alt="CHINZA Procurement and Supply Chain"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Zone 2: Clean single-line text nav links opening separate pages */}
          <nav
            aria-label={t('Navegação principal', 'Primary navigation')}
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {navItems.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#C6A15B]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#C6A15B] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher (PT / EN) + Primary CTA + Mobile Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center border border-white/20 bg-[#172B45]/80 p-0.5 shrink-0"
              role="group"
              aria-label={t('Seleccionar idioma', 'Select language')}
            >
              <button
                type="button"
                onClick={() => setLang('pt')}
                aria-label="Português"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'pt'
                    ? 'bg-[#C6A15B] text-[#0B1728]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PT</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-label="English"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#C6A15B] text-[#0B1728]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span>EN</span>
              </button>
            </div>

            <Link
              to="/solicitar-cotacao"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wider uppercase bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors whitespace-nowrap shrink-0"
            >
              {t('SOLICITAR COTAÇÃO', 'REQUEST QUOTE')}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? t('Fechar menu', 'Close menu')
                  : t('Abrir menu', 'Open menu')
              }
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/15 hover:border-[#C6A15B] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B1728] border-t border-white/10 px-4 py-6 space-y-5">
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-3 text-base font-medium border-b border-white/5 transition-colors ${
                      isActive ? 'text-[#C6A15B]' : 'text-slate-100 hover:text-[#C6A15B]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/feedback"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-3 text-base font-medium border-b border-white/5 transition-colors ${
                    isActive ? 'text-[#C6A15B]' : 'text-slate-100 hover:text-[#C6A15B]'
                  }`
                }
              >
                {t('Feedback', 'Feedback')}
              </NavLink>
              <NavLink
                to="/redes-sociais"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-3 text-base font-medium border-b border-white/5 transition-colors ${
                    isActive ? 'text-[#C6A15B]' : 'text-slate-100 hover:text-[#C6A15B]'
                  }`
                }
              >
                {t('Facebook, Instagram & WhatsApp', 'Facebook, Instagram & WhatsApp')}
              </NavLink>
            </nav>

            <div className="pt-2 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/solicitar-cotacao');
                }}
                className="w-full py-3.5 text-sm font-bold tracking-wider uppercase bg-[#C6A15B] text-[#0B1728] text-center cursor-pointer"
              >
                {t('SOLICITAR COTAÇÃO', 'REQUEST QUOTE')}
              </button>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <a
                  href={COMPANY_INFO.primaryPhone.href}
                  className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-[#C6A15B]"
                >
                  <Phone className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                  {COMPANY_INFO.primaryPhone.display}
                </a>

                <a
                  href={COMPANY_INFO.primaryPhone.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#25D366] text-white"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* Institutional Footer */}
      <footer className="bg-[#0B1728] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Overview */}
            <div className="lg:col-span-4 space-y-5">
              <Link
                to="/"
                className="inline-flex items-center bg-white px-3.5 py-2 shadow-xs"
              >
                <img
                  src={COMPANY_INFO.logoHorizontal}
                  alt="CHINZA Procurement and Supply Chain"
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                {t(
                  'Empresa angolana sediada em Luanda, especializada em procurement, strategic sourcing, gestão da cadeia de fornecimento, importação, exportação, distribuição industrial e logística integrada.',
                  'Angolan company headquartered in Luanda, specializing in procurement, strategic sourcing, supply chain management, import, export, industrial distribution, and integrated logistics.'
                )}
              </p>
              <p className="text-sm font-medium text-[#C6A15B]">
                "{t(COMPANY_INFO.slogan)}"
              </p>
            </div>

            {/* Institutional Links */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-sm font-bold tracking-wider uppercase text-white">
                {t('Navegação', 'Navigation')}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { to: '/', label: t('Início', 'Home') },
                  { to: '/quem-somos', label: t('Quem Somos', 'About Us') },
                  { to: '/servicos', label: t('Serviços', 'Services') },
                  { to: '/sectores', label: t('Sectores', 'Sectors') },
                  { to: '/portfolio', label: t('Portfólio', 'Portfolio') },
                  { to: '/parceiros', label: t('Parceiros', 'Partners') },
                  { to: '/contactos', label: t('Contactos', 'Contacts') },
                  { to: '/feedback', label: t('Feedback', 'Feedback') },
                  { to: '/redes-sociais', label: t('Facebook, Instagram & WhatsApp', 'Social Channels') },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-slate-300 hover:text-[#C6A15B] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacts & Emails */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-sm font-bold tracking-wider uppercase text-white">
                {t('Contactos Institucionais', 'Corporate Contacts')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">{COMPANY_INFO.legalName}</p>
                      <a
                        href={COMPANY_INFO.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-[#C6A15B] transition-colors"
                      >
                        {COMPANY_INFO.address.full}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1 tabular-nums">
                      {COMPANY_INFO.phones.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="block text-slate-300 hover:text-[#C6A15B] transition-colors"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1">
                      {COMPANY_INFO.emails.map((email) => (
                        <a
                          key={email.address}
                          href={email.href}
                          className="block text-slate-300 hover:text-[#C6A15B] transition-colors break-all"
                        >
                          {email.address}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <a
                      href={COMPANY_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-[#C6A15B] transition-colors"
                    >
                      {COMPANY_INFO.website}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Channels (Facebook, Instagram, WhatsApp, LinkedIn) */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {socialChannels.map((channel) => {
                    const renderIcon = () => {
                      if (channel.id === 'whatsapp') {
                        return <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />;
                      }
                      if (channel.id === 'linkedin') {
                        return <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />;
                      }
                      if (channel.id === 'facebook') {
                        return <Facebook className="w-3.5 h-3.5" aria-hidden="true" />;
                      }
                      return <Instagram className="w-3.5 h-3.5" aria-hidden="true" />;
                    };

                    if (channel.url) {
                      return (
                        <a
                          key={channel.id}
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={channel.label}
                          className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
                        >
                          {renderIcon()}
                          <span>{channel.label}</span>
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={channel.id}
                        to="/redes-sociais"
                        aria-label={channel.label}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
                      >
                        {renderIcon()}
                        <span>{channel.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © 2026 {COMPANY_INFO.legalName}{' '}
              {t('Todos os direitos reservados.', 'All rights reserved.')}
            </p>
            <div className="flex items-center gap-6">
              <Link to="/gestao" className="hover:text-[#C6A15B] transition-colors">
                {t('Gestão de Parceiros e Portfólio', 'Partners & Portfolio Manager')}
              </Link>
              <Link to="/solicitar-cotacao" className="hover:text-[#C6A15B] transition-colors">
                {t('Solicitar Cotação', 'Request Quote')}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Support Button with authentic WhatsApp icon */}
      <a
        href={COMPANY_INFO.primaryPhone.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Falar no WhatsApp (+244 922 015 189)', 'Chat on WhatsApp (+244 922 015 189)')}
        title="WhatsApp: +244 922 015 189"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white font-bold text-xs shadow-xl ring-2 ring-white/25 transition-all duration-200 hover:scale-[1.03]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
};
