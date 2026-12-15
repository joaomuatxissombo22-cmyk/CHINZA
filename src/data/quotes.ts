export type QuoteStatus = 'novo' | 'em-analise' | 'respondido';

export interface QuoteRecord {
  id: string;
  referenceId: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  description: string;
  status: QuoteStatus;
  createdAt: string;
}

export async function fetchQuotes(): Promise<QuoteRecord[]> {
  try {
    const res = await fetch('/api/quotes', { headers: { Accept: 'application/json' } });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.items) ? (data.items as QuoteRecord[]) : [];
  } catch {
    return [];
  }
}

export async function updateQuoteStatus(id: string, status: QuoteStatus): Promise<void> {
  await fetch(`/api/quotes/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  }).catch(() => {});
}

export async function deleteQuote(id: string): Promise<void> {
  await fetch(`/api/quotes/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  }).catch(() => {});
}
