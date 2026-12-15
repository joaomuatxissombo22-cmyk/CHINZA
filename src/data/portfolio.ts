import type { LocalizedText } from '../i18n/LanguageContext';

export type PortfolioCategoryId =
  | 'equipamentos'
  | 'procurement'
  | 'logistica'
  | 'importacao-exportacao'
  | 'distribuicao-industrial';

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: LocalizedText;
}

export interface PortfolioItem {
  id: string;
  category: PortfolioCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  scopeNote: LocalizedText;
  image: string;
  isCapabilityTemplate?: boolean;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: 'equipamentos',
    label: { pt: 'Fornecimento de Equipamentos', en: 'Equipment Supply' },
  },
  {
    id: 'procurement',
    label: { pt: 'Projectos de Procurement', en: 'Procurement Projects' },
  },
  {
    id: 'logistica',
    label: { pt: 'Operações Logísticas', en: 'Logistics Operations' },
  },
  {
    id: 'importacao-exportacao',
    label: { pt: 'Importação e Exportação', en: 'Import & Export' },
  },
  {
    id: 'distribuicao-industrial',
    label: { pt: 'Distribuição Industrial', en: 'Industrial Distribution' },
  },
];

/**
 * Itens base de capacidade operacional (sem projectos fictícios atribuídos a clientes).
 * Projectos reais aprovados podem ser adicionados neste ficheiro ou através de /gestao.
 */
export const INITIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'cap-equipamentos',
    category: 'equipamentos',
    title: {
      pt: 'Fornecimento de Equipamentos & Sobressalentes Técnicos',
      en: 'Equipment & Technical Spare Parts Supply',
    },
    description: {
      pt: 'Aquisição e entrega de válvulas industriais, bombas, compressores, componentes hidráulicos e peças OEM para manutenção de unidades operacionais em Angola.',
      en: 'Acquisition and delivery of industrial valves, pumps, compressors, hydraulic components, and OEM parts for operational plant maintenance in Angola.',
    },
    scopeNote: {
      pt: 'Capacidade Operacional · Especificação OEM',
      en: 'Operational Capability · OEM Specification',
    },
    image: '/src/assets/images/industrial_equipment_angola_1795176442104.jpg',
    isCapabilityTemplate: true,
  },
  {
    id: 'cap-procurement',
    category: 'procurement',
    title: {
      pt: 'Estruturação de Processos de Procurement Estratégico',
      en: 'Strategic Procurement Process Structuring',
    },
    description: {
      pt: 'Gestão integrada de consultas internacionais, análise comparativa técnico-comercial e coordenação de encomendas multi-fornecedor para operações industriais.',
      en: 'Integrated management of international RFQs, technical-commercial bid comparisons, and multi-vendor order coordination for industrial operations.',
    },
    scopeNote: {
      pt: 'Capacidade Operacional · Sourcing Global',
      en: 'Operational Capability · Global Sourcing',
    },
    image: '/src/assets/images/about_procurement_angola_1795176443126.jpg',
    isCapabilityTemplate: true,
  },
  {
    id: 'cap-logistica',
    category: 'logistica',
    title: {
      pt: 'Coordenação Logística Multimodal & Armazenagem',
      en: 'Multimodal Logistics & Warehousing Coordination',
    },
    description: {
      pt: 'Planeamento e controlo de operações de transporte marítimo, aéreo e rodoviário, consolidação de mercadorias e distribuição até ao destino final em Angola.',
      en: 'Planning and control of ocean, air, and road freight operations, cargo consolidation, and final-mile industrial delivery in Angola.',
    },
    scopeNote: {
      pt: 'Capacidade Operacional · Cobertura Nacional & Internacional',
      en: 'Operational Capability · National & International Reach',
    },
    image: '/src/assets/images/logistics_warehouse_angola_1795176443473.jpg',
    isCapabilityTemplate: true,
  },
  {
    id: 'cap-importacao',
    category: 'importacao-exportacao',
    title: {
      pt: 'Gestão Documental de Importação, Exportação & Aduana',
      en: 'Import, Export & Customs Documentary Management',
    },
    description: {
      pt: 'Preparação e validação de processos de comércio externo, acompanhamento de embarques portuários e coordenação do desembaraço aduaneiro.',
      en: 'Preparation and validation of foreign trade files, port shipment tracking, and customs clearance coordination.',
    },
    scopeNote: {
      pt: 'Capacidade Operacional · Comércio Externo',
      en: 'Operational Capability · Foreign Trade',
    },
    image: '/src/assets/images/maritime_cargo_angola_1795176442586.jpg',
    isCapabilityTemplate: true,
  },
  {
    id: 'cap-distribuicao',
    category: 'distribuicao-industrial',
    title: {
      pt: 'Abastecimento de Maquinaria, Ferramentas e Materiais Industriais',
      en: 'Supply of Machinery, Tools & Industrial Materials',
    },
    description: {
      pt: 'Distribuição técnica de equipamentos de estaleiro, ferramentas profissionais, material eléctrico e EPIs para os sectores de energia, construção e mineração.',
      en: 'Technical distribution of site machinery, professional tools, electrical materials, and PPE for energy, construction, and mining.',
    },
    scopeNote: {
      pt: 'Capacidade Operacional · Distribuição Técnica',
      en: 'Operational Capability · Technical Distribution',
    },
    image: '/src/assets/images/mining_infrastructure_angola_1795176443063.jpg',
    isCapabilityTemplate: true,
  },
];

const STORAGE_KEY = 'chinza_portfolio_v2';

export function loadPortfolioItems(): PortfolioItem[] {
  if (typeof window === 'undefined') return INITIAL_PORTFOLIO_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PORTFOLIO_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PORTFOLIO_ITEMS;
  } catch {
    return INITIAL_PORTFOLIO_ITEMS;
  }
}

export function savePortfolioItems(items: PortfolioItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function fetchPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const res = await fetch('/api/portfolio', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    if (data && Array.isArray(data.items)) {
      savePortfolioItems(data.items);
      return data.items;
    }
  } catch {
    // Static hosting fallback
  }
  return loadPortfolioItems();
}

export async function createPortfolioItem(input: {
  title: string;
  description: string;
  category: PortfolioCategoryId;
  image?: string;
  scopeNote?: string;
}): Promise<PortfolioItem> {
  try {
    const res = await fetch('/api/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(input),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.item) {
      const current = loadPortfolioItems();
      savePortfolioItems([data.item, ...current]);
      return data.item as PortfolioItem;
    }
  } catch {
    // Static fallback
  }
  const item: PortfolioItem = {
    id: `port-${Date.now()}`,
    category: input.category,
    title: { pt: input.title, en: input.title },
    description: { pt: input.description, en: input.description },
    scopeNote: {
      pt: input.scopeNote || 'Portfólio CHINZA',
      en: input.scopeNote || 'CHINZA Portfolio',
    },
    image:
      input.image ||
      '/src/assets/images/industrial_equipment_angola_1795176442104.jpg',
  };
  savePortfolioItems([item, ...loadPortfolioItems()]);
  return item;
}

export async function removePortfolioItem(id: string): Promise<void> {
  try {
    await fetch(`/api/portfolio/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch {
    // Static fallback
  }
  savePortfolioItems(loadPortfolioItems().filter((i) => i.id !== id));
}

export async function resetPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    await fetch('/api/portfolio/reset', { method: 'POST' });
  } catch {
    // Static fallback
  }
  savePortfolioItems(INITIAL_PORTFOLIO_ITEMS);
  return INITIAL_PORTFOLIO_ITEMS;
}

