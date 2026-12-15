export type SocialId = 'whatsapp' | 'facebook' | 'instagram' | 'linkedin';

export interface SocialChannel {
  id: SocialId;
  label: string;
  url: string | null;
}

export interface SocialOverrides {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  whatsapp?: string;
}

const SOCIAL_STORAGE_KEY = 'chinza_social_urls_v1';

export const COMPANY_INFO = {
  brandName: 'CHINZA',
  fullName: 'CHINZA PROCUREMENT & SUPPLY CHAIN',
  legalName: 'CHINZA Luanda, Lda.',
  logoHorizontal: '/assets/aistudio/LOGOTIPO-02_27fc7c45.png',
  logoIcon: '/assets/aistudio/LOGOTIPO-03_2a51fd9d.png',
  slogan: {
    pt: 'Conectamos Fornecedores, Mercados e Soluções Industriais.',
    en: 'Connecting Suppliers, Markets, and Industrial Solutions.',
  },
  address: {
    street: 'Rua C, Benfica',
    city: 'Luanda',
    country: 'Angola',
    full: 'Rua C, Benfica, Luanda, Angola',
    googleMapsUrl: 'https://maps.google.com/?q=Rua+C,+Benfica,+Luanda,+Angola',
  },
  phones: [
    { display: '+244 922 015 189', href: 'tel:+244922015189', primary: true },
    { display: '+244 938 188 209', href: 'tel:+244938188209', primary: false },
    { display: '+244 955 043 851', href: 'tel:+244955043851', primary: false },
  ],
  primaryPhone: {
    display: '+244 922 015 189',
    href: 'tel:+244922015189',
    whatsappUrl: 'https://wa.me/244922015189',
  },
  emails: [
    { address: 'comercial@chinzalda.com', href: 'mailto:comercial@chinzalda.com', primary: true },
    { address: 'procurement@chinzalda.com', href: 'mailto:procurement@chinzalda.com', primary: false },
    { address: 'business@chinzalda.com', href: 'mailto:business@chinzalda.com', primary: false },
  ],
  website: 'www.chinzalda.com',
  websiteUrl: 'https://www.chinzalda.com',
  socialChannels: [
    {
      id: 'facebook',
      label: 'Facebook',
      url: null,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: null,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: 'https://wa.me/244922015189',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: null,
    },
  ] as SocialChannel[],
};

export function loadSocialUrls(): SocialOverrides {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SOCIAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveSocialUrls(urls: SocialOverrides): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SOCIAL_STORAGE_KEY, JSON.stringify(urls));
}

export function getResolvedSocialChannels(): SocialChannel[] {
  const overrides = loadSocialUrls();
  return COMPANY_INFO.socialChannels.map((ch) => {
    const override = overrides[ch.id];
    return {
      ...ch,
      url: override && override.trim().length > 0 ? override.trim() : ch.url,
    };
  });
}

export async function fetchSocialUrls(): Promise<SocialChannel[]> {
  try {
    const res = await fetch('/api/social', { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const data = await res.json();
      if (data?.overrides && typeof data.overrides === 'object') {
        saveSocialUrls(data.overrides);
      }
    }
  } catch {
    // Fallback to localStorage
  }
  return getResolvedSocialChannels();
}

export async function updateSocialUrls(overrides: SocialOverrides): Promise<SocialChannel[]> {
  saveSocialUrls(overrides);
  try {
    const res = await fetch('/api/social', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(overrides),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.overrides) {
        saveSocialUrls(data.overrides);
      }
    }
  } catch {
    // Static fallback
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('chinza-social-updated'));
  }
  return getResolvedSocialChannels();
}

