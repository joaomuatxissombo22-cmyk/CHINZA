import React from 'react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { MapPin, Phone, Mail, ShieldCheck, Globe } from 'lucide-react';

export const DynamicTicker: React.FC = () => {
  const { t } = useLanguage();

  const tickerItems = [
    { icon: MapPin, text: t('Rua C, Benfica, Luanda, Angola', 'Rua C, Benfica, Luanda, Angola') },
    { icon: Phone, text: `${COMPANY_INFO.legalName} · ${COMPANY_INFO.primaryPhone.display}` },
    { icon: Mail, text: 'comercial@chinzalda.com' },
    { icon: ShieldCheck, text: t('Procurement & Supply Chain Management', 'Procurement & Supply Chain Management') },
    { icon: Globe, text: t('Distribuição Industrial & Logística Integrada', 'Industrial Distribution & Integrated Logistics') },
  ];

  return (
    <div className="bg-[#0B1728] border-b border-white/15 text-white overflow-hidden py-2 text-xs font-semibold tracking-wide">
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
          className="flex items-center gap-12 shrink-0 pr-12"
        >
          {tickerItems.concat(tickerItems).map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-2 text-slate-300">
                <span className="text-[#C6A15B]">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                </span>
                <span>{item.text}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};
