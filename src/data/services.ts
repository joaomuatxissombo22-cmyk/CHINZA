import type { LocalizedText } from '../i18n/LanguageContext';

export type ServiceIconKey =
  | 'procurement'
  | 'sourcing'
  | 'supply-chain'
  | 'import-export'
  | 'distribution'
  | 'logistics';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  icon: ServiceIconKey;
  image: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText[];
  benefits: LocalizedText[];
  applications: LocalizedText[];
  process: {
    step: string;
    title: LocalizedText;
    detail: LocalizedText;
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'procurement',
    number: '01',
    slug: 'procurement',
    icon: 'procurement',
    image: '/src/assets/images/about_procurement_angola_1795176443126.jpg',
    title: {
      pt: 'PROCUREMENT',
      en: 'PROCUREMENT',
    },
    shortDescription: {
      pt: 'Gestão estratégica de compras e aquisição de produtos e serviços, assegurando transparência, competitividade, qualidade e resposta às necessidades dos clientes.',
      en: 'Strategic purchasing management and acquisition of products and services, ensuring transparency, competitiveness, quality, and responsiveness to client requirements.',
    },
    fullDescription: [
      {
        pt: 'O serviço de Procurement da CHINZA Luanda, Lda. assegura a condução estruturada de todo o ciclo de compras industriais e corporativas, desde a especificação técnica inicial até à formalização da aquisição e recepção conforme.',
        en: 'CHINZA Luanda, Lda. provides structured management of the entire industrial and corporate purchasing cycle, from initial technical specification through formal acquisition and compliant receipt.',
      },
      {
        pt: 'Actuamos com rigor documental, comparabilidade transparente de propostas e alinhamento estrito com os padrões técnicos e operacionais exigidos pelos nossos clientes em Angola e nos mercados internacionais.',
        en: 'We operate with rigorous documentation, transparent bid comparability, and strict alignment with the technical and operational standards required by our clients in Angola and international markets.',
      },
    ],
    benefits: [
      {
        pt: 'Transparência integral nos processos de cotação, selecção e adjudicação.',
        en: 'Complete transparency across quotation, selection, and award processes.',
      },
      {
        pt: 'Redução de riscos de ruptura e atrasos operacionais em projectos críticos.',
        en: 'Reduction of supply disruption risks and operational delays in critical projects.',
      },
      {
        pt: 'Condições comerciais competitivas através de negociação técnica especializada.',
        en: 'Competitive commercial terms achieved through specialized technical negotiation.',
      },
      {
        pt: 'Conformidade documental e rastreabilidade completa das aquisições.',
        en: 'Documentary compliance and full traceability across all acquisitions.',
      },
    ],
    applications: [
      {
        pt: 'Aquisição de consumíveis técnicos, materiais de manutenção e equipamentos industriais.',
        en: 'Acquisition of technical consumables, maintenance materials, and industrial equipment.',
      },
      {
        pt: 'Gestão de compras pontuais ou recorrentes para operações de Petróleo e Gás e Mineração.',
        en: 'Spot and recurring purchasing management for Oil & Gas and Mining operations.',
      },
      {
        pt: 'Contratação de fornecimentos para projectos de energia, infra-estruturas e construção civil.',
        en: 'Procurement of supplies for energy, infrastructure, and civil construction projects.',
      },
    ],
    process: [
      {
        step: '01',
        title: { pt: 'Levantamento Técnico', en: 'Technical Scoping' },
        detail: {
          pt: 'Validação das especificações, quantidades, normas aplicáveis e prazos de entrega.',
          en: 'Validation of specifications, quantities, applicable standards, and delivery schedules.',
        },
      },
      {
        step: '02',
        title: { pt: 'Consulta ao Mercado', en: 'Market Inquiry' },
        detail: {
          pt: 'Emissão de pedidos de cotação junto de fabricantes e fornecedores qualificados.',
          en: 'Issuance of RFQs to qualified manufacturers and suppliers.',
        },
      },
      {
        step: '03',
        title: { pt: 'Avaliação e Negociação', en: 'Evaluation & Negotiation' },
        detail: {
          pt: 'Análise comparativa técnica e comercial com optimização de custos e garantias.',
          en: 'Comparative technical and commercial analysis optimizing costs and warranties.',
        },
      },
      {
        step: '04',
        title: { pt: 'Adjudicação e Controlo', en: 'Award & Control' },
        detail: {
          pt: 'Emissão da ordem de compra, inspecção documental e entrega acompanhada.',
          en: 'Purchase order issuance, documentary inspection, and tracked delivery.',
        },
      },
    ],
  },
  {
    id: 'strategic-sourcing',
    number: '02',
    slug: 'strategic-sourcing',
    icon: 'sourcing',
    image: '/src/assets/images/offshore_oil_gas_angola_1795176440931.jpg',
    title: {
      pt: 'STRATEGIC SOURCING',
      en: 'STRATEGIC SOURCING',
    },
    shortDescription: {
      pt: 'Pesquisa, avaliação e selecção estratégica de fornecedores nacionais e internacionais, identificando oportunidades de optimização de custos e qualidade.',
      en: 'Research, evaluation, and strategic selection of national and international suppliers, identifying opportunities to optimize cost and quality.',
    },
    fullDescription: [
      {
        pt: 'Através do Strategic Sourcing, identificamos e qualificamos fabricantes, distribuidores autorizados e parceiros técnicos nos mercados nacionais e internacionais capazes de responder a exigências industriais complexas.',
        en: 'Through Strategic Sourcing, we identify and qualify manufacturers, authorized distributors, and technical partners in domestic and international markets capable of meeting complex industrial requirements.',
      },
      {
        pt: 'Avaliamos capacidade produtiva, fiabilidade de entrega, certificações de origem e competitividade global para construir cadeias de fornecimento resilientes e alinhadas aos objectivos financeiros de cada operação.',
        en: 'We evaluate manufacturing capacity, delivery reliability, origin documentation, and global competitiveness to build resilient supply chains aligned with each operation’s financial goals.',
      },
    ],
    benefits: [
      {
        pt: 'Acesso directo a fabricantes e fornecedores internacionais verificados.',
        en: 'Direct access to verified international manufacturers and suppliers.',
      },
      {
        pt: 'Optimização estrutural do custo total de aquisição (TCO).',
        en: 'Structural optimization of Total Cost of Ownership (TCO).',
      },
      {
        pt: 'Diversificação de fontes de abastecimento para mitigar riscos de dependência.',
        en: 'Diversification of supply sources to mitigate dependency risks.',
      },
      {
        pt: 'Selecção criteriosa baseada em qualidade técnica e capacidade de resposta.',
        en: 'Rigorous selection based on technical quality and responsiveness.',
      },
    ],
    applications: [
      {
        pt: 'Desenvolvimento de novos fornecedores para componentes técnicos de difícil obtenção.',
        en: 'Vendor development for hard-to-source technical components.',
      },
      {
        pt: 'Substituição de fornecimentos com prazos excessivos por alternativas mais eficientes.',
        en: 'Replacement of long-lead supplies with more efficient alternatives.',
      },
      {
        pt: 'Benchmarking internacional de preços e especificações industriais.',
        en: 'International benchmarking of pricing and industrial specifications.',
      },
    ],
    process: [
      {
        step: '01',
        title: { pt: 'Mapeamento da Categoria', en: 'Category Mapping' },
        detail: {
          pt: 'Análise das exigências técnicas, volumes previstos e mercados de origem ideais.',
          en: 'Analysis of technical requirements, projected volumes, and ideal origin markets.',
        },
      },
      {
        step: '02',
        title: { pt: 'Prospecção Global', en: 'Global Prospecting' },
        detail: {
          pt: 'Identificação de fabricantes originais (OEM) e distribuidores especializados.',
          en: 'Identification of original equipment manufacturers (OEMs) and specialized distributors.',
        },
      },
      {
        step: '03',
        title: { pt: 'Qualificação de Fornecedores', en: 'Supplier Qualification' },
        detail: {
          pt: 'Verificação de idoneidade, capacidade técnica, conformidade e referências.',
          en: 'Verification of credibility, technical capability, compliance, and track record.',
        },
      },
      {
        step: '04',
        title: { pt: 'Acordo de Fornecimento', en: 'Supply Agreement' },
        detail: {
          pt: 'Estruturação de condições contratuais, níveis de serviço e garantia de qualidade.',
          en: 'Structuring of contractual terms, service levels, and quality assurance.',
        },
      },
    ],
  },
  {
    id: 'supply-chain-management',
    number: '03',
    slug: 'supply-chain-management',
    icon: 'supply-chain',
    image: '/src/assets/images/logistics_warehouse_angola_1795176443473.jpg',
    title: {
      pt: 'SUPPLY CHAIN MANAGEMENT',
      en: 'SUPPLY CHAIN MANAGEMENT',
    },
    shortDescription: {
      pt: 'Gestão integrada da cadeia de abastecimento, desde a identificação dos fornecedores até à entrega final, incluindo planeamento, acompanhamento e controlo.',
      en: 'Integrated supply chain management from supplier identification through final delivery, encompassing planning, tracking, and operational control.',
    },
    fullDescription: [
      {
        pt: 'Coordenamos toda a cadeia de abastecimento de ponta a ponta, integrando planeamento de necessidades, controlo de encomendas, consolidação de cargas, transporte e entrega no local de operação do cliente.',
        en: 'We coordinate the end-to-end supply chain, integrating demand planning, order control, cargo consolidation, transport, and final delivery at the client’s operational site.',
      },
      {
        pt: 'A nossa actuação proporciona visibilidade contínua sobre cada etapa do fornecimento, reduzindo gargalos operacionais e assegurando previsibilidade para equipas de engenharia, manutenção e projectos.',
        en: 'Our management provides continuous visibility across every stage of supply, reducing operational bottlenecks and ensuring predictability for engineering, maintenance, and project teams.',
      },
    ],
    benefits: [
      {
        pt: 'Ponto único de coordenação entre fornecedores, transitários e destino final.',
        en: 'Single point of coordination across suppliers, freight forwarders, and final destination.',
      },
      {
        pt: 'Controlo contínuo de prazos, marcos de expedição e estado das encomendas.',
        en: 'Continuous control over lead times, shipping milestones, and order status.',
      },
      {
        pt: 'Optimização dos níveis de inventário e redução de custos de paragem operacional.',
        en: 'Inventory level optimization and reduction of operational downtime costs.',
      },
      {
        pt: 'Gestão proactiva de contingências ao longo do percurso logístico.',
        en: 'Proactive contingency management across the logistics corridor.',
      },
    ],
    applications: [
      {
        pt: 'Abastecimento contínuo de unidades industriais, estaleiros e bases operacionais.',
        en: 'Continuous replenishment for industrial plants, construction yards, and operational bases.',
      },
      {
        pt: 'Coordenação de entregas faseadas para projectos de infra-estruturas e energia.',
        en: 'Phased delivery coordination for infrastructure and energy projects.',
      },
      {
        pt: 'Consolidação multi-fornecedor de equipamentos e sobressalentes.',
        en: 'Multi-vendor consolidation of equipment and spare parts.',
      },
    ],
    process: [
      {
        step: '01',
        title: { pt: 'Planeamento da Cadeia', en: 'Chain Planning' },
        detail: {
          pt: 'Definição do cronograma integrado de compras, consolidação e trânsito.',
          en: 'Definition of an integrated purchasing, consolidation, and transit schedule.',
        },
      },
      {
        step: '02',
        title: { pt: 'Acompanhamento de Produção', en: 'Expediting' },
        detail: {
          pt: 'Monitorização de fabrico, embalagem industrial e prontidão para embarque.',
          en: 'Monitoring of manufacturing, industrial packing, and readiness for dispatch.',
        },
      },
      {
        step: '03',
        title: { pt: 'Consolidação e Trânsito', en: 'Consolidation & Transit' },
        detail: {
          pt: 'Sincronização documental e encaminhamento internacional e doméstico.',
          en: 'Documentary synchronization and international/domestic routing.',
        },
      },
      {
        step: '04',
        title: { pt: 'Recepção e Conferência', en: 'Receipt & Verification' },
        detail: {
          pt: 'Entrega no ponto designado com verificação física e fecho documental.',
          en: 'Delivery at the designated site with physical verification and documentary closure.',
        },
      },
    ],
  },
  {
    id: 'importacao-exportacao',
    number: '04',
    slug: 'importacao-exportacao',
    icon: 'import-export',
    image: '/src/assets/images/maritime_cargo_angola_1795176442586.jpg',
    title: {
      pt: 'IMPORTAÇÃO & EXPORTAÇÃO',
      en: 'IMPORT & EXPORT',
    },
    shortDescription: {
      pt: 'Apoio às operações de importação e exportação, coordenação documental, acompanhamento de mercadorias e gestão dos processos de transporte e desembaraço aduaneiro.',
      en: 'Support for import and export operations, documentary coordination, cargo tracking, and management of transport and customs clearance procedures.',
    },
    fullDescription: [
      {
        pt: 'Apoiamos empresas na execução de operações de comércio externo com rigor procedimental, assegurando a conformidade documental exigida pelas autoridades portuárias, aeroportuárias e aduaneiras em Angola.',
        en: 'We support companies in executing foreign trade operations with procedural rigor, ensuring the documentary compliance required by port, airport, and customs authorities in Angola.',
      },
      {
        pt: 'Desde a preparação de facturas comerciais, listas de carga e certificados até à coordenação com agentes transitários e despachantes, acompanhamos cada processo para evitar retenções e custos adicionais.',
        en: 'From preparing commercial invoices, packing lists, and certificates to coordinating with freight agents and customs brokers, we oversee each dossier to prevent holds and demurrage costs.',
      },
    ],
    benefits: [
      {
        pt: 'Conferência documental rigorosa antes do embarque na origem.',
        en: 'Rigorous pre-shipment documentary verification at origin.',
      },
      {
        pt: 'Redução de atrasos portuários, armazenagens extraordinárias e sobre-estadias.',
        en: 'Reduction of port delays, extraordinary storage fees, and demurrage.',
      },
      {
        pt: 'Acompanhamento próximo do desembaraço aduaneiro até à libertação da carga.',
        en: 'Close monitoring of customs clearance through cargo release.',
      },
      {
        pt: 'Orientação sobre Incoterms e requisitos regulatórios aplicáveis à mercadoria.',
        en: 'Guidance on Incoterms and regulatory requirements applicable to goods.',
      },
    ],
    applications: [
      {
        pt: 'Importação de maquinaria pesada, equipamentos industriais e peças técnicas.',
        en: 'Importation of heavy machinery, industrial equipment, and technical parts.',
      },
      {
        pt: 'Operações de exportação e reexportação de equipamentos e activos operacionais.',
        en: 'Export and re-export operations for equipment and operational assets.',
      },
      {
        pt: 'Gestão documental de remessas marítimas (FCL/LCL) e aéreas prioritárias.',
        en: 'Documentary management for ocean (FCL/LCL) and priority air shipments.',
      },
    ],
    process: [
      {
        step: '01',
        title: { pt: 'Validação Aduaneira Prévia', en: 'Pre-Shipment Validation' },
        detail: {
          pt: 'Revisão de classificação pautal, licenciamento e documentos de origem.',
          en: 'Review of tariff classification, licensing, and origin documentation.',
        },
      },
      {
        step: '02',
        title: { pt: 'Coordenação de Embarque', en: 'Shipment Coordination' },
        detail: {
          pt: 'Alinhamento de conhecimentos de embarque (B/L ou AWB) e seguros de carga.',
          en: 'Alignment of bills of lading (B/L or AWB) and cargo insurance.',
        },
      },
      {
        step: '03',
        title: { pt: 'Desembaraço Aduaneiro', en: 'Customs Clearance' },
        detail: {
          pt: 'Acompanhamento junto de despachantes e entidades competentes nos terminais.',
          en: 'Follow-up with licensed customs brokers and authorities at terminals.',
        },
      },
      {
        step: '04',
        title: { pt: 'Libertação e Entrega', en: 'Release & Delivery' },
        detail: {
          pt: 'Levantamento da mercadoria no porto/aeroporto e transporte até ao cliente.',
          en: 'Cargo pick-up at port/airport and onward transport to the client.',
        },
      },
    ],
  },
  {
    id: 'distribuicao-industrial',
    number: '05',
    slug: 'distribuicao-industrial',
    icon: 'distribution',
    image: '/src/assets/images/industrial_equipment_angola_1795176442104.jpg',
    title: {
      pt: 'DISTRIBUIÇÃO INDUSTRIAL',
      en: 'INDUSTRIAL DISTRIBUTION',
    },
    shortDescription: {
      pt: 'Fornecimento e distribuição de peças de reposição, equipamentos, maquinaria, ferramentas e componentes técnicos destinados à indústria.',
      en: 'Supply and distribution of spare parts, equipment, machinery, tools, and technical components tailored for industry.',
    },
    fullDescription: [
      {
        pt: 'Fornecemos uma gama abrangente de materiais, ferramentas, peças de reposição, válvulas, acessórios hidráulicos, componentes eléctricos e equipamentos industriais destinados a garantir a continuidade operacional dos nossos clientes.',
        en: 'We supply a comprehensive range of materials, tools, spare parts, valves, hydraulic fittings, electrical components, and industrial equipment designed to keep client operations running without interruption.',
      },
      {
        pt: 'Trabalhamos directamente sobre referências técnicas originais (OEM) ou equivalentes certificados, garantindo compatibilidade rigorosa com as instalações e frotas industriais.',
        en: 'We source strictly against original OEM technical part numbers or certified equivalents, ensuring full compatibility with industrial plants and fleets.',
      },
    ],
    benefits: [
      {
        pt: 'Fidelidade às referências técnicas e especificações dos fabricantes.',
        en: 'Strict adherence to manufacturer part numbers and technical specifications.',
      },
      {
        pt: 'Capacidade de consolidação de múltiplas linhas técnicas num único fornecimento.',
        en: 'Capability to consolidate multiple technical SKUs into a single supply order.',
      },
      {
        pt: 'Resposta ágil para necessidades de manutenção preventiva e correctiva.',
        en: 'Agile response for both preventive and corrective maintenance requirements.',
      },
      {
        pt: 'Qualidade assegurada na selecção de componentes e consumíveis industriais.',
        en: 'Assured quality in the selection of industrial components and consumables.',
      },
    ],
    applications: [
      {
        pt: 'Peças de reposição para maquinaria pesada, geradores, bombas e compressores.',
        en: 'Spare parts for heavy machinery, generators, pumps, and compressors.',
      },
      {
        pt: 'Equipamentos de protecção individual (EPI), ferramentas manuais e eléctricas.',
        en: 'Personal protective equipment (PPE), hand tools, and power tools.',
      },
      {
        pt: 'Tubagens, válvulas, flanges, instrumentação e material eléctrico industrial.',
        en: 'Piping, valves, flanges, instrumentation, and industrial electrical supplies.',
      },
    ],
    process: [
      {
        step: '01',
        title: { pt: 'Identificação de Referências', en: 'Part Number Identification' },
        detail: {
          pt: 'Validação de códigos OEM, folhas técnicas e compatibilidade operacional.',
          en: 'Validation of OEM codes, datasheets, and operational compatibility.',
        },
      },
      {
        step: '02',
        title: { pt: 'Proposta e Disponibilidade', en: 'Proposal & Availability' },
        detail: {
          pt: 'Apresentação de cotação detalhada com prazos reais de entrega.',
          en: 'Detailed quotation with realistic, committed delivery lead times.',
        },
      },
      {
        step: '03',
        title: { pt: 'Preparação e Embalagem', en: 'Preparation & Packing' },
        detail: {
          pt: 'Verificação física de quantidades, integridade e acondicionamento seguro.',
          en: 'Physical verification of quantities, integrity, and secure industrial packing.',
        },
      },
      {
        step: '04',
        title: { pt: 'Distribuição no Destino', en: 'Destination Delivery' },
        detail: {
          pt: 'Entrega programada no armazém, obra ou base logística do cliente.',
          en: 'Scheduled delivery at the client’s warehouse, work site, or logistics base.',
        },
      },
    ],
  },
  {
    id: 'logistica-integrada',
    number: '06',
    slug: 'logistica-integrada',
    icon: 'logistics',
    image: '/src/assets/images/hero_port_terminal_angola_1795176442813.jpg',
    title: {
      pt: 'LOGÍSTICA INTEGRADA',
      en: 'INTEGRATED LOGISTICS',
    },
    shortDescription: {
      pt: 'Soluções de transporte marítimo, aéreo e terrestre, armazenagem, movimentação e coordenação de cargas.',
      en: 'Sea, air, and road freight solutions, warehousing, cargo handling, and end-to-end freight coordination.',
    },
    fullDescription: [
      {
        pt: 'Oferecemos soluções logísticas integradas que articulam transporte internacional marítimo e aéreo com movimentação terrestre, armazenagem e distribuição local em Angola.',
        en: 'We deliver integrated logistics solutions combining international sea and air freight with road transport, warehousing, and local distribution across Angola.',
      },
      {
        pt: 'Adaptamos o modal de transporte à urgência, dimensão e criticidade da carga, assegurando coordenação contínua desde o ponto de origem até à descarga final.',
        en: 'We match the transport mode to the urgency, dimensions, and criticality of each shipment, maintaining continuous coordination from origin pick-up to final offloading.',
      },
    ],
    benefits: [
      {
        pt: 'Flexibilidade multimodal: marítimo, aéreo e rodoviário coordenados.',
        en: 'Multimodal flexibility across coordinated sea, air, and road freight.',
      },
      {
        pt: 'Soluções dedicadas para cargas urgentes, paletizadas, contentorizadas ou projecto.',
        en: 'Dedicated solutions for urgent, palletized, containerized, or project cargo.',
      },
      {
        pt: 'Redução de interfaces operacionais através de gestão logística centralizada.',
        en: 'Fewer operational handoffs through centralized logistics management.',
      },
      {
        pt: 'Comunicação clara e actualização regular sobre o posicionamento das cargas.',
        en: 'Clear communication and regular updates on cargo positioning.',
      },
    ],
    applications: [
      {
        pt: 'Transporte marítimo (FCL / LCL) e aéreo expresso para cargas industriais.',
        en: 'Ocean freight (FCL / LCL) and express air freight for industrial cargo.',
      },
      {
        pt: 'Movimentação terrestre entre portos, armazéns e pólos industriais nacionais.',
        en: 'Inland trucking between ports, warehouses, and national industrial hubs.',
      },
      {
        pt: 'Armazenagem temporária, consolidação e preparação de expedições.',
        en: 'Temporary warehousing, consolidation, and dispatch preparation.',
      },
    ],
    process: [
      {
        step: '01',
        title: { pt: 'Análise de Carga e Rota', en: 'Cargo & Route Analysis' },
        detail: {
          pt: 'Selecção do modal e itinerário mais eficientes para peso, volume e prazo.',
          en: 'Selection of the optimal mode and route for weight, volume, and deadline.',
        },
      },
      {
        step: '02',
        title: { pt: 'Recolha e Consolidação', en: 'Collection & Consolidation' },
        detail: {
          pt: 'Levantamento junto do fornecedor e acondicionamento para transporte seguro.',
          en: 'Pick-up at supplier premises and conditioning for safe transit.',
        },
      },
      {
        step: '03',
        title: { pt: 'Trânsito e Monitorização', en: 'Transit & Monitoring' },
        detail: {
          pt: 'Acompanhamento de embarques, escalas e procedimentos de recepção.',
          en: 'Tracking of departures, transshipments, and receiving procedures.',
        },
      },
      {
        step: '04',
        title: { pt: 'Entrega Final', en: 'Final Delivery' },
        detail: {
          pt: 'Transporte rodoviário dedicado e descarga coordenada no destino final.',
          en: 'Dedicated road transport and coordinated offloading at final destination.',
        },
      },
    ],
  },
];

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
