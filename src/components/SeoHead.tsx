import { useEffect } from 'react';
import { COMPANY_INFO } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';

interface SeoHeadProps {
  titlePt: string;
  titleEn: string;
  descriptionPt: string;
  descriptionEn: string;
  path?: string;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  titlePt,
  titleEn,
  descriptionPt,
  descriptionEn,
  path = '/',
}) => {
  const { lang } = useLanguage();

  useEffect(() => {
    const title = lang === 'en' ? titleEn : titlePt;
    const description = lang === 'en' ? descriptionEn : descriptionPt;
    const canonicalUrl = `${window.location.origin}${path}`;

    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-AO';
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'geo.region', 'AO-LUA');
    upsertMeta('name', 'geo.placename', 'Benfica, Luanda, Angola');
    upsertMeta('name', 'geo.country', 'AO');
    upsertMeta('name', 'coverage', 'Luanda, Angola');
    upsertMeta('name', 'DC.coverage', 'Luanda, Angola');
    upsertMeta('name', 'DC.title', title);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'pt_AO');
    upsertMeta('property', 'og:street-address', COMPANY_INFO.address.street);
    upsertMeta('property', 'og:locality', COMPANY_INFO.address.city);
    upsertMeta('property', 'og:region', COMPANY_INFO.address.city);
    upsertMeta('property', 'og:country-name', COMPANY_INFO.address.country);

    upsertMeta('property', 'business:contact_data:street_address', COMPANY_INFO.address.street);
    upsertMeta('property', 'business:contact_data:locality', COMPANY_INFO.address.city);
    upsertMeta('property', 'business:contact_data:region', COMPANY_INFO.address.city);
    upsertMeta('property', 'business:contact_data:country_name', COMPANY_INFO.address.country);

    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let pageLd = document.getElementById('chinza-page-jsonld') as HTMLScriptElement | null;
    if (!pageLd) {
      pageLd = document.createElement('script');
      pageLd.id = 'chinza-page-jsonld';
      pageLd.type = 'application/ld+json';
      document.head.appendChild(pageLd);
    }
    pageLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url: canonicalUrl,
      inLanguage: lang === 'en' ? 'en' : 'pt-AO',
      contentLocation: {
        '@type': 'Place',
        name: COMPANY_INFO.address.full,
        address: {
          '@type': 'PostalAddress',
          streetAddress: COMPANY_INFO.address.street,
          addressLocality: COMPANY_INFO.address.city,
          addressRegion: COMPANY_INFO.address.city,
          addressCountry: 'AO',
        },
      },
    });
  }, [lang, titlePt, titleEn, descriptionPt, descriptionEn, path]);

  return null;
};
