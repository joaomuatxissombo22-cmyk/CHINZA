import type { LocalizedText } from '../i18n/LanguageContext';

export interface SectorItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  scope: LocalizedText;
  image: string;
}

export const SECTORS: SectorItem[] = [
  {
    id: 'petroleo-gas',
    title: {
      pt: 'Petróleo e Gás',
      en: 'Oil & Gas',
    },
    summary: {
      pt: 'Abastecimento técnico, válvulas, tubagens, sobressalentes e suporte logístico para operações onshore e offshore de elevada exigência em Angola.',
      en: 'Technical supply, valves, piping, spare parts, and logistics support for demanding onshore and offshore operations in Angola.',
    },
    scope: {
      pt: 'Procurement técnico, sourcing de fabricantes OEM e logística crítica.',
      en: 'Technical procurement, OEM manufacturer sourcing, and critical logistics.',
    },
    image: '/src/assets/images/offshore_oil_gas_angola_1795176440931.jpg',
  },
  {
    id: 'mineracao',
    title: {
      pt: 'Mineração',
      en: 'Mining',
    },
    summary: {
      pt: 'Fornecimento de peças de desgaste, equipamentos pesados, ferramentas e consumíveis operacionais para projectos extractivos no território nacional.',
      en: 'Supply of wear parts, heavy equipment, tools, and operational consumables for extractive projects across Angola.',
    },
    scope: {
      pt: 'Distribuição industrial, importação e gestão de reposição contínua.',
      en: 'Industrial distribution, importation, and continuous replenishment management.',
    },
    image: '/src/assets/images/mining_infrastructure_angola_1795176443063.jpg',
  },
  {
    id: 'energia',
    title: {
      pt: 'Energia',
      en: 'Energy',
    },
    summary: {
      pt: 'Soluções de aquisição e transporte para geração eléctrica, subestações, cablagem industrial e manutenção de redes energéticas.',
      en: 'Acquisition and transport solutions for power generation, substations, industrial cabling, and grid maintenance.',
    },
    scope: {
      pt: 'Strategic sourcing, componentes eléctricos e coordenação de projecto.',
      en: 'Strategic sourcing, electrical components, and project coordination.',
    },
    image: '/src/assets/images/industrial_equipment_angola_1795176442104.jpg',
  },
  {
    id: 'maritima-portuaria',
    title: {
      pt: 'Indústria Marítima e Portuária',
      en: 'Maritime & Port Industry',
    },
    summary: {
      pt: 'Suporte operacional a terminais portuários, embarcações de apoio e infra-estruturas marítimas com coordenação aduaneira dedicada.',
      en: 'Operational support to port terminals, support vessels, and maritime infrastructure with dedicated customs coordination.',
    },
    scope: {
      pt: 'Importação & exportação, sobressalentes navais e movimentação portuária.',
      en: 'Import & export, marine spares, and port cargo handling.',
    },
    image: '/src/assets/images/hero_port_terminal_angola_1795176442813.jpg',
  },
  {
    id: 'construcao-civil',
    title: {
      pt: 'Construção Civil',
      en: 'Civil Construction',
    },
    summary: {
      pt: 'Aquisição e entrega planeada de maquinaria, materiais estruturais, ferragens e equipamentos de estaleiro para obras de grande porte em Angola.',
      en: 'Planned procurement and delivery of machinery, structural materials, hardware, and site equipment for major works in Angola.',
    },
    scope: {
      pt: 'Supply chain management e abastecimento programado em obra.',
      en: 'Supply chain management and scheduled on-site replenishment.',
    },
    image: '/src/assets/images/mining_infrastructure_angola_1795176443063.jpg',
  },
  {
    id: 'logistica-transportes',
    title: {
      pt: 'Logística e Transportes',
      en: 'Logistics & Transport',
    },
    summary: {
      pt: 'Coordenação multimodal de cargas marítimas, aéreas e rodoviárias com integração aduaneira e armazenagem operacional.',
      en: 'Multimodal coordination of sea, air, and road cargo with customs integration and operational warehousing.',
    },
    scope: {
      pt: 'Logística integrada, consolidação de cargas e trânsito nacional.',
      en: 'Integrated logistics, cargo consolidation, and national transit.',
    },
    image: '/src/assets/images/logistics_warehouse_angola_1795176443473.jpg',
  },
  {
    id: 'distribuicao-industrial',
    title: {
      pt: 'Distribuição Industrial',
      en: 'Industrial Distribution',
    },
    summary: {
      pt: 'Abastecimento regular de componentes mecânicos, hidráulicos, eléctricos e equipamentos de segurança para unidades fabris e oficinas.',
      en: 'Regular supply of mechanical, hydraulic, electrical components, and safety equipment for plants and workshops.',
    },
    scope: {
      pt: 'Fornecimento multi-marca e reposição técnica de stock.',
      en: 'Multi-brand supply and technical stock replenishment.',
    },
    image: '/src/assets/images/maritime_cargo_angola_1795176442586.jpg',
  },
];
