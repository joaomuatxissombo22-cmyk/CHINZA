import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface ContactPayload {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  description: string;
  website?: string; // Honeypot field
  submittedAt?: number;
}

// Simple in-memory rate limit store (anti-spam protection)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 8;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = rateLimitMap.get(ip);
  if (!existing || existing.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_LIMIT_MAX) {
    return false;
  }
  existing.count += 1;
  return true;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Basic security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Persistent JSON data store helpers
  const dataDir = path.resolve(__dirname, 'data');
  const quotesFile = path.join(dataDir, 'quotes.json');
  const partnersFile = path.join(dataDir, 'partners.json');
  const portfolioFile = path.join(dataDir, 'portfolio.json');
  const socialFile = path.join(dataDir, 'social.json');

  function readJsonFile<T>(filePath: string, fallback: T): T {
    try {
      if (!fs.existsSync(filePath)) return fallback;
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  function writeJsonFile<T>(filePath: string, data: T): void {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  interface QuoteRecordServer {
    id: string;
    referenceId: string;
    fullName: string;
    companyName: string;
    email: string;
    phone: string;
    service: string;
    subject: string;
    description: string;
    status: 'novo' | 'em-analise' | 'respondido';
    createdAt: string;
  }

  interface PartnerServer {
    id: string;
    name: string;
    category: string;
    logoUrl: string;
    websiteUrl?: string;
  }

  interface PortfolioItemServer {
    id: string;
    category: string;
    title: { pt: string; en: string };
    description: { pt: string; en: string };
    scopeNote: { pt: string; en: string };
    image: string;
    isCapabilityTemplate?: boolean;
  }

  const DEFAULT_PORTFOLIO_SERVER: PortfolioItemServer[] = [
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

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'chinza-web-api' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Demasiados pedidos num curto período. Por favor aguarde alguns minutos antes de tentar novamente.',
      });
      return;
    }

    const body = (req.body || {}) as Partial<ContactPayload>;

    // Honeypot anti-spam check
    if (body.website && body.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: `CHZ-${Date.now().toString(36).toUpperCase()}`,
        deliveredVia: 'filtered',
      });
      return;
    }

    // Time-to-submit anti-bot check (reject instant programmatic posts < 800ms if timestamp sent)
    if (typeof body.submittedAt === 'number' && Date.now() - body.submittedAt < 800) {
      res.status(400).json({
        ok: false,
        error: 'Submissão inválida detectada. Por favor verifique os campos e tente novamente.',
      });
      return;
    }

    const fullName = String(body.fullName || '').trim();
    const companyName = String(body.companyName || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const service = String(body.service || '').trim();
    const subject = String(body.subject || '').trim();
    const description = String(body.description || '').trim();

    if (fullName.length < 2 || companyName.length < 2 || !isValidEmail(email) || phone.length < 6 || !service || subject.length < 3 || description.length < 10) {
      res.status(400).json({
        ok: false,
        error: 'Por favor preencha correctamente todos os campos obrigatórios do formulário.',
      });
      return;
    }

    const referenceId = `CHZ-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || 'comercial@chinzalda.com';

    // Persist incoming quote request in data/quotes.json for dynamic tracking
    const quoteEntry: QuoteRecordServer = {
      id: `qt-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      referenceId,
      fullName: fullName.slice(0, 120),
      companyName: companyName.slice(0, 140),
      email: email.slice(0, 140),
      phone: phone.slice(0, 40),
      service: service.slice(0, 120),
      subject: subject.slice(0, 180),
      description: description.slice(0, 2000),
      status: 'novo',
      createdAt: new Date().toISOString(),
    };
    const existingQuotes = readJsonFile<QuoteRecordServer[]>(quotesFile, []);
    writeJsonFile(quotesFile, [quoteEntry, ...existingQuotes].slice(0, 200));

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT || 465),
          secure: process.env.SMTP_SECURE !== 'false',
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Website CHINZA" <${smtpUser}>`,
          to: receiverEmail,
          replyTo: email,
          subject: `[${referenceId}] Solicitação Comercial: ${subject}`,
          text: [
            `Referência: ${referenceId}`,
            `Nome completo: ${fullName}`,
            `Empresa: ${companyName}`,
            `Email: ${email}`,
            `Telefone: ${phone}`,
            `Serviço pretendido: ${service}`,
            `Assunto: ${subject}`,
            '',
            'Descrição da necessidade:',
            description,
          ].join('\n'),
          html: `
            <div style="font-family: Arial, sans-serif; color: #252B33; max-width: 640px; margin: 0 auto; border: 1px solid #E5E7EB;">
              <div style="background-color: #0B1728; padding: 24px; color: #FFFFFF;">
                <h2 style="margin: 0; font-size: 18px; color: #C6A15B;">CHINZA PROCUREMENT &amp; SUPPLY CHAIN</h2>
                <p style="margin: 6px 0 0; font-size: 13px; color: #CBD5E1;">Nova Solicitação de Cotação / Contacto · Ref: ${escapeHtml(referenceId)}</p>
              </div>
              <div style="padding: 24px;">
                <p><strong>Nome completo:</strong> ${escapeHtml(fullName)}</p>
                <p><strong>Empresa:</strong> ${escapeHtml(companyName)}</p>
                <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                <p><strong>Telefone:</strong> ${escapeHtml(phone)}</p>
                <p><strong>Serviço pretendido:</strong> ${escapeHtml(service)}</p>
                <p><strong>Assunto:</strong> ${escapeHtml(subject)}</p>
                <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 16px 0;" />
                <p><strong>Descrição da necessidade:</strong></p>
                <p style="white-space: pre-wrap; background: #F3F5F7; padding: 14px;">${escapeHtml(description)}</p>
              </div>
            </div>
          `,
        });

        res.status(200).json({
          ok: true,
          referenceId,
          deliveredVia: 'smtp',
          recipient: receiverEmail,
        });
        return;
      } catch (err) {
        console.error('Erro ao enviar email via SMTP:', err);
        res.status(502).json({
          ok: false,
          error: 'Não foi possível encaminhar o email através do servidor SMTP neste momento. Utilize o contacto directo por email ou WhatsApp.',
        });
        return;
      }
    }

    // Structured log when SMTP credentials are not yet configured in environment
    console.info(`[CHINZA Contact] Ref ${referenceId} | ${companyName} (${fullName}) | Serviço: ${service} | Destino configurado: ${receiverEmail}`);
    res.status(200).json({
      ok: true,
      referenceId,
      deliveredVia: 'registered',
      recipient: receiverEmail,
    });
  });

  // Feedback persistence helpers
  const feedbackDir = path.resolve(__dirname, 'data');
  const feedbackFile = path.join(feedbackDir, 'feedbacks.json');

  interface FeedbackItemServer {
    id: string;
    name: string;
    company: string;
    service: string;
    rating: number;
    comment: string;
    createdAt: string;
  }

  const DEFAULT_FEEDBACKS: FeedbackItemServer[] = [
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

  function writeFeedbackFile(items: FeedbackItemServer[]): void {
    if (!fs.existsSync(feedbackDir)) {
      fs.mkdirSync(feedbackDir, { recursive: true });
    }
    fs.writeFileSync(feedbackFile, JSON.stringify(items, null, 2), 'utf-8');
  }

  function readFeedbackFile(): FeedbackItemServer[] {
    try {
      if (!fs.existsSync(feedbackFile)) {
        writeFeedbackFile(DEFAULT_FEEDBACKS);
        return DEFAULT_FEEDBACKS;
      }
      const raw = fs.readFileSync(feedbackFile, 'utf-8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  app.get('/api/feedback', (_req: Request, res: Response) => {
    const items = readFeedbackFile();
    res.json({ ok: true, items });
  });

  app.post('/api/feedback', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Demasiados pedidos num curto período. Por favor aguarde alguns minutos.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const website = String(body.website || '').trim();
    if (website.length > 0) {
      res.status(200).json({ ok: true, filtered: true });
      return;
    }

    const name = String(body.name || '').trim();
    const company = String(body.company || '').trim();
    const service = String(body.service || '').trim();
    const comment = String(body.comment || '').trim();
    const ratingNum = Number(body.rating);

    if (
      name.length < 2 ||
      company.length < 2 ||
      !service ||
      comment.length < 10 ||
      comment.length > 800 ||
      !Number.isInteger(ratingNum) ||
      ratingNum < 1 ||
      ratingNum > 5
    ) {
      res.status(400).json({
        ok: false,
        error: 'Por favor preencha nome, empresa, serviço, classificação (1 a 5) e um comentário com pelo menos 10 caracteres.',
      });
      return;
    }

    const newItem: FeedbackItemServer = {
      id: `fb-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.slice(0, 100),
      company: company.slice(0, 120),
      service: service.slice(0, 100),
      rating: ratingNum,
      comment: comment.slice(0, 800),
      createdAt: new Date().toISOString(),
    };

    const existing = readFeedbackFile();
    const updated = [newItem, ...existing].slice(0, 200);
    writeFeedbackFile(updated);

    res.status(201).json({ ok: true, item: newItem });
  });

  app.delete('/api/feedback/:id', (req: Request, res: Response) => {
    const targetId = String(req.params.id || '');
    const existing = readFeedbackFile();
    const next = existing.filter((item) => item.id !== targetId);
    writeFeedbackFile(next);
    res.json({ ok: true });
  });

  // Dynamic Quotes Management API
  app.get('/api/quotes', (_req: Request, res: Response) => {
    const items = readJsonFile<QuoteRecordServer[]>(quotesFile, []);
    res.json({ ok: true, items });
  });

  app.patch('/api/quotes/:id', (req: Request, res: Response) => {
    const targetId = String(req.params.id || '');
    const nextStatus = String((req.body || {}).status || '') as QuoteRecordServer['status'];
    if (!['novo', 'em-analise', 'respondido'].includes(nextStatus)) {
      res.status(400).json({ ok: false, error: 'Estado inválido.' });
      return;
    }
    const items = readJsonFile<QuoteRecordServer[]>(quotesFile, []);
    const updated = items.map((q) => (q.id === targetId ? { ...q, status: nextStatus } : q));
    writeJsonFile(quotesFile, updated);
    res.json({ ok: true });
  });

  app.delete('/api/quotes/:id', (req: Request, res: Response) => {
    const targetId = String(req.params.id || '');
    const items = readJsonFile<QuoteRecordServer[]>(quotesFile, []);
    writeJsonFile(
      quotesFile,
      items.filter((q) => q.id !== targetId)
    );
    res.json({ ok: true });
  });

  // Dynamic Partners API
  app.get('/api/partners', (_req: Request, res: Response) => {
    const items = readJsonFile<PartnerServer[]>(partnersFile, []);
    res.json({ ok: true, items });
  });

  app.post('/api/partners', (req: Request, res: Response) => {
    const body = (req.body || {}) as Partial<PartnerServer>;
    const name = String(body.name || '').trim();
    const category = String(body.category || 'Parceiro Comercial').trim();
    const logoUrl = String(body.logoUrl || '').trim();
    const websiteUrl = body.websiteUrl ? String(body.websiteUrl).trim() : undefined;
    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Indique o nome do parceiro.' });
      return;
    }
    const item: PartnerServer = {
      id: `partner-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      name: name.slice(0, 120),
      category: category.slice(0, 100),
      logoUrl: logoUrl.slice(0, 2000000),
      websiteUrl: websiteUrl ? websiteUrl.slice(0, 300) : undefined,
    };
    const existing = readJsonFile<PartnerServer[]>(partnersFile, []);
    writeJsonFile(partnersFile, [...existing, item]);
    res.status(201).json({ ok: true, item });
  });

  app.delete('/api/partners/:id', (req: Request, res: Response) => {
    const targetId = String(req.params.id || '');
    const existing = readJsonFile<PartnerServer[]>(partnersFile, []);
    writeJsonFile(
      partnersFile,
      existing.filter((p) => p.id !== targetId)
    );
    res.json({ ok: true });
  });

  app.post('/api/partners/reset', (_req: Request, res: Response) => {
    writeJsonFile<PartnerServer[]>(partnersFile, []);
    res.json({ ok: true, items: [] });
  });

  // Dynamic Portfolio API
  app.get('/api/portfolio', (_req: Request, res: Response) => {
    if (!fs.existsSync(portfolioFile)) {
      writeJsonFile(portfolioFile, DEFAULT_PORTFOLIO_SERVER);
      res.json({ ok: true, items: DEFAULT_PORTFOLIO_SERVER });
      return;
    }
    const items = readJsonFile<PortfolioItemServer[]>(portfolioFile, DEFAULT_PORTFOLIO_SERVER);
    res.json({ ok: true, items });
  });

  app.post('/api/portfolio', (req: Request, res: Response) => {
    const body = (req.body || {}) as {
      title?: string;
      description?: string;
      category?: string;
      image?: string;
      scopeNote?: string;
    };
    const title = String(body.title || '').trim();
    const description = String(body.description || '').trim();
    const category = String(body.category || 'equipamentos').trim();
    const image =
      String(body.image || '').trim() ||
      '/src/assets/images/industrial_equipment_angola_1795176442104.jpg';
    const scopeNote = String(body.scopeNote || 'Portfólio CHINZA').trim();

    if (title.length < 2 || description.length < 5) {
      res.status(400).json({ ok: false, error: 'Preencha o título e descrição do projecto.' });
      return;
    }

    const item: PortfolioItemServer = {
      id: `port-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      category,
      title: { pt: title.slice(0, 140), en: title.slice(0, 140) },
      description: { pt: description.slice(0, 600), en: description.slice(0, 600) },
      scopeNote: { pt: scopeNote.slice(0, 120), en: scopeNote.slice(0, 120) },
      image: image.slice(0, 2000000),
    };

    const existing = fs.existsSync(portfolioFile)
      ? readJsonFile<PortfolioItemServer[]>(portfolioFile, DEFAULT_PORTFOLIO_SERVER)
      : DEFAULT_PORTFOLIO_SERVER;
    writeJsonFile(portfolioFile, [item, ...existing]);
    res.status(201).json({ ok: true, item });
  });

  app.delete('/api/portfolio/:id', (req: Request, res: Response) => {
    const targetId = String(req.params.id || '');
    const existing = fs.existsSync(portfolioFile)
      ? readJsonFile<PortfolioItemServer[]>(portfolioFile, DEFAULT_PORTFOLIO_SERVER)
      : DEFAULT_PORTFOLIO_SERVER;
    writeJsonFile(
      portfolioFile,
      existing.filter((item) => item.id !== targetId)
    );
    res.json({ ok: true });
  });

  app.post('/api/portfolio/reset', (_req: Request, res: Response) => {
    writeJsonFile(portfolioFile, DEFAULT_PORTFOLIO_SERVER);
    res.json({ ok: true, items: DEFAULT_PORTFOLIO_SERVER });
  });

  // Dynamic Social Channels API
  app.get('/api/social', (_req: Request, res: Response) => {
    const overrides = readJsonFile<Record<string, string>>(socialFile, {});
    res.json({ ok: true, overrides });
  });

  app.put('/api/social', (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const allowed = ['facebook', 'instagram', 'linkedin', 'whatsapp'];
    const current = readJsonFile<Record<string, string>>(socialFile, {});
    const updated = { ...current };
    for (const key of allowed) {
      if (key in body) {
        const val = String(body[key] || '').trim();
        if (val) {
          updated[key] = val.slice(0, 300);
        } else {
          delete updated[key];
        }
      }
    }
    writeJsonFile(socialFile, updated);
    res.json({ ok: true, overrides: updated });
  });

  // Google Maps runtime configuration & server-side geocoding for CHINZA office (Rua C, Benfica, Luanda)
  let geocodeCache: {
    location: { lat: number; lng: number };
    formattedAddress: string;
    expiresAt: number;
  } | null = null;

  app.get('/api/maps-config', (_req: Request, res: Response) => {
    const apiKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      '';
    res.json({ ok: Boolean(apiKey), apiKey });
  });

  app.get('/api/geocode-office', async (_req: Request, res: Response) => {
    const apiKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      '';

    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: 'Chave Google Maps Platform não configurada.',
      });
      return;
    }

    if (geocodeCache && geocodeCache.expiresAt > Date.now()) {
      res.json({
        ok: true,
        location: geocodeCache.location,
        formattedAddress: geocodeCache.formattedAddress,
      });
      return;
    }

    const queries = [
      'Rua C, Benfica, Luanda, Angola',
      'Benfica, Luanda, Angola',
      'Luanda, Angola',
    ];

    let lastStatus = 'UNKNOWN';
    let lastError = '';

    try {
      // 1. Modern Places API (New) Text Search
      for (const query of queries) {
        const placesRes = await fetch('https://places.googleapis.com/v1/places:searchText', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': apiKey,
            'X-Goog-FieldMask': 'places.location,places.formattedAddress,places.displayName',
          },
          body: JSON.stringify({
            textQuery: query,
            regionCode: 'AO',
            maxResultCount: 1,
          }),
        });

        if (placesRes.status === 429) {
          res.status(429).json({
            ok: false,
            quotaExceeded: true,
            error: 'Limite de pedidos do Google Maps atingido.',
          });
          return;
        }

        const placesData = (await placesRes.json().catch(() => ({}))) as {
          places?: Array<{
            formattedAddress?: string;
            location?: { latitude?: number; longitude?: number };
          }>;
          error?: { status?: string; message?: string };
        };

        if (placesData.error) {
          lastStatus = placesData.error.status || String(placesRes.status);
          lastError = placesData.error.message || '';
          if (placesData.error.status === 'RESOURCE_EXHAUSTED') {
            res.status(429).json({
              ok: false,
              quotaExceeded: true,
              error: 'Limite de pedidos do Google Maps atingido.',
            });
            return;
          }
        }

        const firstPlace = placesData.places?.[0];
        if (
          firstPlace?.location?.latitude !== undefined &&
          firstPlace?.location?.longitude !== undefined
        ) {
          geocodeCache = {
            location: {
              lat: firstPlace.location.latitude,
              lng: firstPlace.location.longitude,
            },
            formattedAddress: firstPlace.formattedAddress || 'Rua C, Benfica, Luanda, Angola',
            expiresAt: Date.now() + 24 * 60 * 60 * 1000,
          };
          res.json({
            ok: true,
            location: geocodeCache.location,
            formattedAddress: geocodeCache.formattedAddress,
          });
          return;
        }
      }

      // 2. Fallback to Geocoding REST API
      for (const query of queries) {
        const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          query
        )}&region=ao&key=${encodeURIComponent(apiKey)}`;
        const response = await fetch(url);
        if (response.status === 429) {
          res.status(429).json({
            ok: false,
            quotaExceeded: true,
            error: 'Limite de pedidos do Google Maps atingido.',
          });
          return;
        }

        const data = (await response.json()) as {
          status?: string;
          error_message?: string;
          results?: Array<{
            formatted_address?: string;
            geometry?: { location?: { lat: number; lng: number } };
          }>;
        };

        lastStatus = data.status || lastStatus;
        lastError = data.error_message || lastError;

        if (data.status === 'OVER_QUERY_LIMIT') {
          res.status(429).json({
            ok: false,
            quotaExceeded: true,
            error: 'Limite de pedidos do Google Maps atingido.',
          });
          return;
        }

        const first = data.results?.[0];
        if (data.status === 'OK' && first?.geometry?.location) {
          geocodeCache = {
            location: first.geometry.location,
            formattedAddress: first.formatted_address || 'Rua C, Benfica, Luanda, Angola',
            // Cache for 24h (within 30-day ToS limit)
            expiresAt: Date.now() + 24 * 60 * 60 * 1000,
          };
          res.json({
            ok: true,
            location: geocodeCache.location,
            formattedAddress: geocodeCache.formattedAddress,
          });
          return;
        }
      }

      res.status(404).json({
        ok: false,
        status: lastStatus,
        error: lastError || 'Não foi possível localizar as coordenadas de Benfica, Luanda.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Erro ao consultar o serviço de geocodificação Google Maps.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CHINZA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
