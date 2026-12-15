export interface FeedbackEntry {
  id: string;
  name: string;
  company: string;
  service: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const STORAGE_KEY = 'chinza_feedback_v1';

export const INITIAL_FEEDBACKS: FeedbackEntry[] = [
  {
    id: 'fb-init-1',
    name: 'Eng.º Carlos Domingos',
    company: 'Operações Petrolíferas · Soyo, Zaire',
    service: 'PROCUREMENT',
    rating: 5,
    comment:
      'Excelente capacidade de resposta na aquisição de componentes técnicos e sobressalentes industriais. A conformidade documental e o cumprimento dos prazos de entrega fizeram a diferença na nossa operação.',
    createdAt: '2026-10-18T10:30:00.000Z',
  },
  {
    id: 'fb-init-2',
    name: 'Dra. Mariana Ferreira',
    company: 'Gestão de Compras & Contratos · Luanda',
    service: 'STRATEGIC SOURCING',
    rating: 5,
    comment:
      'A identificação de fabricantes internacionais qualificados e a comparabilidade rigorosa das propostas permitiram-nos reduzir custos de aquisição sem comprometer as especificações técnicas.',
    createdAt: '2026-10-29T14:15:00.000Z',
  },
  {
    id: 'fb-init-3',
    name: 'António Manuel Kiala',
    company: 'Coordenação Logística Mineira · Lunda Sul',
    service: 'LOGÍSTICA INTEGRADA',
    rating: 5,
    comment:
      'Coordenação eficiente do transporte e entrega de equipamentos pesados em zona remota. Comunicação permanente desde o embarque até à recepção no estaleiro.',
    createdAt: '2026-11-06T09:45:00.000Z',
  },
  {
    id: 'fb-init-4',
    name: 'Eng.º Rui Baptista',
    company: 'Infraestruturas & Construção Industrial · Benguela',
    service: 'IMPORTAÇÃO E EXPORTAÇÃO',
    rating: 4,
    comment:
      'Acompanhamento sério em todo o processo de importação, consolidação de carga e desembaraço portuário. Uma parceira fiável para projectos industriais em Angola.',
    createdAt: '2026-11-14T16:20:00.000Z',
  },
];

export function loadLocalFeedbacks(): FeedbackEntry[] {
  if (typeof window === 'undefined') return INITIAL_FEEDBACKS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_FEEDBACKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_FEEDBACKS;
  } catch {
    return INITIAL_FEEDBACKS;
  }
}

export function saveLocalFeedbacks(items: FeedbackEntry[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function fetchFeedbacks(): Promise<FeedbackEntry[]> {
  try {
    const res = await fetch('/api/feedback', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    if (data && Array.isArray(data.items)) {
      saveLocalFeedbacks(data.items);
      return data.items;
    }
  } catch {
    // Fallback to localStorage if running in purely static hosting (e.g. Hostinger static dist/)
  }
  return loadLocalFeedbacks();
}

export async function submitFeedback(payload: {
  name: string;
  company: string;
  service: string;
  rating: number;
  comment: string;
  website?: string;
}): Promise<FeedbackEntry> {
  try {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || 'Erro ao submeter feedback.');
    }
    if (data.item) {
      const current = loadLocalFeedbacks();
      saveLocalFeedbacks([data.item, ...current]);
      return data.item as FeedbackEntry;
    }
  } catch (err) {
    // If server returned a validation error, rethrow it
    if (err instanceof Error && err.message && !err.message.includes('Failed to fetch')) {
      throw err;
    }
  }

  // Fallback for static hosting mode
  const fallbackItem: FeedbackEntry = {
    id: `fb-${Date.now()}`,
    name: payload.name.trim(),
    company: payload.company.trim(),
    service: payload.service,
    rating: payload.rating,
    comment: payload.comment.trim(),
    createdAt: new Date().toISOString(),
  };
  const current = loadLocalFeedbacks();
  saveLocalFeedbacks([fallbackItem, ...current]);
  return fallbackItem;
}

export async function deleteFeedback(id: string): Promise<void> {
  try {
    await fetch(`/api/feedback/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch {
    // Ignore if static
  }
  const current = loadLocalFeedbacks().filter((item) => item.id !== id);
  saveLocalFeedbacks(current);
}
