import React from 'react';
import { COMPANY_INFO } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHero } from '../components/PageHero';
import { FeedbackSection } from '../components/FeedbackSection';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';

export const FeedbackPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        titlePt="Feedback & Avaliações | CHINZA Procurement & Supply Chain"
        titleEn="Feedback & Reviews | CHINZA Procurement & Supply Chain"
        descriptionPt="Deixe o seu feedback e avalie os serviços de procurement, distribuição industrial e logística prestados pela CHINZA Luanda, Lda."
        descriptionEn="Share your feedback and review the procurement, industrial distribution, and logistics services delivered by CHINZA Luanda, Lda."
        path="/feedback"
      />

      <PageHero
        kicker={`${COMPANY_INFO.legalName} · ${t('Qualidade & Melhoria Contínua', 'Quality & Continuous Improvement')}`}
        rotatingTitles={[
          t('Feedback dos Clientes', 'Client Feedback'),
          t('Confiança no Fornecimento Industrial', 'Trust in Industrial Supply'),
          t('Partilhe a Sua Experiência', 'Share Your Experience'),
        ]}
        subtitle={t(
          'Partilhe a sua experiência com os nossos serviços e consulte avaliações registadas por clientes e parceiros.',
          'Share your experience with our services and browse evaluations submitted by clients and partners.'
        )}
        image="/src/assets/images/about_procurement_angola_1795176443126.jpg"
        imageAlt={t(
          'Equipa de procurement da CHINZA em Luanda',
          'CHINZA procurement team in Luanda'
        )}
      />

      <FeedbackSection background="gray" />
      <CtaBanner />
    </>
  );
};
