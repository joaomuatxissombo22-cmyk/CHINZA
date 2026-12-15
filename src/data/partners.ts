import type { LocalizedText } from '../i18n/LanguageContext';

export interface PartnerItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  websiteUrl?: string;
}

export interface PartnerCategoryPillar {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const PARTNER_PILLARS: PartnerCategoryPillar[] = [
  {
    id: 'oem',
    title: {
      pt: 'Fabricantes Originais (OEM)',
      en: 'Original Equipment Manufacturers (OEM)',
    },
    description: {
      pt: 'Ligação directa a produtores internacionais de maquinaria, válvulas, bombas, instrumentação e sobressalentes técnicos.',
      en: 'Direct liaison with international producers of machinery, valves, pumps, instrumentation, and technical spares.',
    },
  },
  {
    id: 'distributors',
    title: {
      pt: 'Distribuidores Técnicos Autorizados',
      en: 'Authorized Technical Distributors',
    },
    description: {
      pt: 'Parcerias comerciais com centros de distribuição internacionais para resposta ágil e consolidação multi-marca.',
      en: 'Commercial partnerships with international distribution centers for agile response and multi-brand consolidation.',
    },
  },
  {
    id: 'freight',
    title: {
      pt: 'Operadores Logísticos & Transitários',
      en: 'Logistics Operators & Freight Forwarders',
    },
    description: {
      pt: 'Cooperação operacional em corredores marítimos, aéreos e terrestres com cobertura nacional e internacional.',
      en: 'Operational cooperation across sea, air, and road corridors with national and international reach.',
    },
  },
  {
    id: 'customs',
    title: {
      pt: 'Parceiros Aduaneiros & Conformidade',
      en: 'Customs & Compliance Partners',
    },
    description: {
      pt: 'Articulação especializada para preparação documental, desembaraço aduaneiro e conformidade regulatória.',
      en: 'Specialized coordination for documentary preparation, customs clearance, and regulatory compliance.',
    },
  },
];

/**
 * Repositório oficial de logótipos de parceiros e fornecedores.
 * Adicione aqui os parceiros oficiais aprovados pela CHINZA Luanda, Lda.
 * (ou utilize a página /gestao para pré-visualizar e exportar a configuração JSON).
 */
export const OFFICIAL_PARTNERS: PartnerItem[] = [];

const STORAGE_KEY = 'chinza_partners_v1';

export function loadPartners(): PartnerItem[] {
  if (typeof window === 'undefined') return OFFICIAL_PARTNERS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return OFFICIAL_PARTNERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : OFFICIAL_PARTNERS;
  } catch {
    return OFFICIAL_PARTNERS;
  }
}

export function savePartners(items: PartnerItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function fetchPartners(): Promise<PartnerItem[]> {
  try {
    const res = await fetch('/api/partners', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    if (data && Array.isArray(data.items)) {
      savePartners(data.items);
      return data.items;
    }
  } catch {
    // Fallback to localStorage on static hosting
  }
  return loadPartners();
}

export async function createPartner(input: Omit<PartnerItem, 'id'>): Promise<PartnerItem> {
  try {
    const res = await fetch('/api/partners', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(input),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.item) {
      const current = loadPartners();
      savePartners([...current, data.item]);
      return data.item as PartnerItem;
    }
  } catch {
    // Static fallback
  }
  const item: PartnerItem = { id: `partner-${Date.now()}`, ...input };
  savePartners([...loadPartners(), item]);
  return item;
}

export async function removePartner(id: string): Promise<void> {
  try {
    await fetch(`/api/partners/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch {
    // Static fallback
  }
  savePartners(loadPartners().filter((p) => p.id !== id));
}

export async function resetPartners(): Promise<PartnerItem[]> {
  try {
    await fetch('/api/partners/reset', { method: 'POST' });
  } catch {
    // Static fallback
  }
  savePartners(OFFICIAL_PARTNERS);
  return OFFICIAL_PARTNERS;
}

