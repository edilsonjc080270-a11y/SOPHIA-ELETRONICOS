import { CategoryOption, Product } from '../types/store';

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_sophia_eletronicos_1796941916671.jpg';

export const STORE_CATEGORIES: CategoryOption[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'audio', label: 'Áudio' },
  { id: 'notebooks', label: 'Notebooks' },
  { id: 'smartphones', label: 'Smartphones' },
  { id: 'perifericos', label: 'Periféricos' },
  { id: 'monitores', label: 'Monitores & Smart' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-headphone-anc',
    sku: 'SE-AUD-700',
    name: 'Headphone Studio ANC Wireless',
    brand: 'Sophia Audio Lab',
    category: 'audio',
    categoryLabel: 'Áudio',
    price: 1890,
    originalPrice: 2190,
    stockStatus: 'Em estoque',
    tag: 'Mais vendido',
    shortDescription:
      'Cancelamento ativo híbrido de ruído, drivers planares de 40 mm e até 42 horas de autonomia contínua.',
    fullDescription:
      'Construído em alumínio escovado e espuma viscoelástica acústica, o Studio ANC Wireless entrega palco sonoro neutro de estúdio com conectividade multiponto Bluetooth 5.4 e cabo USB-C lossless de 24-bit/96kHz.',
    imageUrl: '/src/assets/images/prod_headphone_studio_1796941916220.jpg',
    variants: [
      { id: 'v-graphite', label: 'Grafite Escovado', colorHex: '#475569', priceDelta: 0 },
      { id: 'v-cobalt', label: 'Azul Cobalto', colorHex: '#1D4ED8', priceDelta: 0 },
      { id: 'v-silver', label: 'Prata Anodizado', colorHex: '#CBD5E1', priceDelta: 80 },
    ],
    specs: [
      { label: 'Drivers', value: '40 mm Dinâmico Neodímio' },
      { label: 'Cancelamento', value: 'ANC Híbrido -42 dB' },
      { label: 'Bateria', value: '42h (ANC ativo) · Carga Rápida' },
      { label: 'Conexão', value: 'Bluetooth 5.4 + USB-C Audio' },
    ],
    warrantyMonths: 12,
    featured: true,
  },
  {
    id: 'prod-notebook-air-pro',
    sku: 'SE-NBK-140',
    name: 'Ultrabook Horizon 14 Pro',
    brand: 'Sophia Computing',
    category: 'notebooks',
    categoryLabel: 'Notebooks',
    price: 7490,
    originalPrice: 8290,
    stockStatus: 'Em estoque',
    tag: 'Lançamento',
    shortDescription:
      'Chassi unibody em alumínio 1,24 kg, tela IPS 2.8K 120Hz, 16 GB LPDDR5X e SSD NVMe PCIe 4.0 de 1 TB.',
    fullDescription:
      'Projetado para engenharia, criação e mobilidade extrema. O Horizon 14 Pro combina processador de 12 núcleos de alta eficiência com arquitetura térmica silenciosa e autonomia real para um dia inteiro longe da tomada.',
    imageUrl: '/src/assets/images/prod_notebook_pro_1796941916572.jpg',
    variants: [
      { id: 'v-16-512', label: '16 GB · 512 GB SSD', priceDelta: -600 },
      { id: 'v-16-1tb', label: '16 GB · 1 TB SSD', priceDelta: 0 },
      { id: 'v-32-1tb', label: '32 GB · 1 TB SSD', priceDelta: 1100 },
    ],
    specs: [
      { label: 'Tela', value: '14" 2.8K (2880×1800) 120Hz' },
      { label: 'Memória', value: '16 GB / 32 GB LPDDR5X' },
      { label: 'Portas', value: '2× Thunderbolt 4, HDMI 2.1, P2' },
      { label: 'Peso', value: '1,24 kg em alumínio reciclado' },
    ],
    warrantyMonths: 24,
    featured: true,
  },
  {
    id: 'prod-smartphone-sapphire',
    sku: 'SE-SMT-15P',
    name: 'Smartphone Titanium X 5G',
    brand: 'Sophia Mobile',
    category: 'smartphones',
    categoryLabel: 'Smartphones',
    price: 5890,
    originalPrice: 6490,
    stockStatus: 'Em estoque',
    tag: 'Destaque',
    shortDescription:
      'Estrutura em titânio azul safira, tela OLED LTPO 120Hz de 6,3" e conjunto óptico triplo de 50 MP.',
    fullDescription:
      'Fotografia computacional com lente teleobjetiva periscópica 5x, gravação 4K Log a 60 fps, certificação IP68 e recarga magnética sem fio de 25W com proteção térmica inteligente.',
    imageUrl: '/src/assets/images/prod_smartphone_flagship_1796941918808.jpg',
    variants: [
      { id: 'v-256-blue', label: '256 GB · Azul Titânio', colorHex: '#1E40AF', priceDelta: 0 },
      { id: 'v-512-blue', label: '512 GB · Azul Titânio', colorHex: '#1E40AF', priceDelta: 800 },
      { id: 'v-512-slate', label: '512 GB · Cinza Espacial', colorHex: '#334155', priceDelta: 800 },
    ],
    specs: [
      { label: 'Display', value: '6,3" OLED LTPO 1–120Hz' },
      { label: 'Câmeras', value: '50 MP Principal + 48 MP Ultra + 5x' },
      { label: 'Resistência', value: 'IP68 · Vidro Cerâmico' },
      { label: 'Conectividade', value: '5G Dual eSIM · Wi-Fi 7 · NFC' },
    ],
    warrantyMonths: 12,
    featured: true,
  },
  {
    id: 'prod-teclado-mecanico',
    sku: 'SE-PER-065',
    name: 'Teclado Mecânico Tactile 65%',
    brand: 'Sophia Peripherals',
    category: 'perifericos',
    categoryLabel: 'Periféricos',
    price: 890,
    originalPrice: 990,
    stockStatus: 'Em estoque',
    shortDescription:
      'Alumínio CNC usinado, switches táteis lubrificados de fábrica, keycaps PBT Double-Shot e conexão tri-mode.',
    fullDescription:
      'Acústica refinada com montagem gasket-mount em silicone duplo e espuma PORON. Alterne entre 3 dispositivos via Bluetooth, receptor 2.4 GHz de 1000Hz ou cabo espiralado USB-C trançado incluso.',
    imageUrl: '/src/assets/images/prod_teclado_mecanico_1796941918019.jpg',
    variants: [
      { id: 'v-tactile', label: 'Switch Tátil Silencioso', priceDelta: 0 },
      { id: 'v-linear', label: 'Switch Linear Rápido', priceDelta: 0 },
    ],
    specs: [
      { label: 'Layout', value: 'Compacto 65% (67 teclas)' },
      { label: 'Estrutura', value: 'Alumínio CNC + Gasket Mount' },
      { label: 'Keycaps', value: 'PBT Double-Shot Perfil Cherry' },
      { label: 'Bateria', value: '4000 mAh · Até 180 horas' },
    ],
    warrantyMonths: 12,
    featured: true,
  },
  {
    id: 'prod-monitor-4k',
    sku: 'SE-MON-32K',
    name: 'Monitor Studio 27" 4K IPS Black',
    brand: 'Sophia Display',
    category: 'monitores',
    categoryLabel: 'Monitores & Smart',
    price: 3690,
    originalPrice: 4190,
    stockStatus: 'Últimas unidades',
    tag: 'Edição Estúdio',
    shortDescription:
      'Painel IPS Black 4K UHD com contraste 2000:1, 98% DCI-P3 calibrado de fábrica e hub USB-C com 90W PD.',
    fullDescription:
      'Bordas ultrafinas nos quatro lados, suporte ergonômico em alumínio com ajuste de altura, inclinação e pivô vertical. Um único cabo USB-C transmite vídeo 4K, dados e carrega seu notebook simultaneamente.',
    imageUrl: '/src/assets/images/prod_monitor_ultrawide_1796941919466.jpg',
    variants: [
      { id: 'v-27-4k', label: '27" 4K UHD · Base Alumínio', priceDelta: 0 },
      { id: 'v-32-4k', label: '32" 4K UHD · Base Alumínio', priceDelta: 1100 },
    ],
    specs: [
      { label: 'Resolução', value: '3840×2160 (4K UHD) @ 60Hz' },
      { label: 'Fidelidade', value: '98% DCI-P3 · Delta E < 1.5' },
      { label: 'USB-C Hub', value: 'Power Delivery 90W + RJ45' },
      { label: 'Ergonomia', value: 'Altura, Giro, Inclinação e Pivô' },
    ],
    warrantyMonths: 36,
    featured: true,
  },
  {
    id: 'prod-earbuds-pro',
    sku: 'SE-AUD-210',
    name: 'Fones In-Ear Acoustic TWS',
    brand: 'Sophia Audio Lab',
    category: 'audio',
    categoryLabel: 'Áudio',
    price: 740,
    originalPrice: 890,
    stockStatus: 'Em estoque',
    shortDescription:
      'Áudio de alta resolução LDAC, cancelamento adaptativo de ruído e estojo compacto em alumínio fosco.',
    fullDescription:
      'Microfones com redução de vento por formação de feixe para chamadas cristalinas, resistência IPX5 contra suor e chuva, além de carregamento sem fio Qi no estojo.',
    svgType: 'earbuds',
    variants: [
      { id: 'v-slate', label: 'Cinza Ardósia', colorHex: '#475569', priceDelta: 0 },
      { id: 'v-blue', label: 'Azul Noturno', colorHex: '#1E3A8A', priceDelta: 0 },
    ],
    specs: [
      { label: 'Codecs', value: 'LDAC, AAC, SBC Hi-Res' },
      { label: 'Autonomia', value: '8h + 24h no estojo' },
      { label: 'Proteção', value: 'IPX5 (Resistente à água)' },
      { label: 'Recarga', value: 'USB-C e Base Sem Fio Qi' },
    ],
    warrantyMonths: 12,
  },
  {
    id: 'prod-smartwatch-chrono',
    sku: 'SE-SMT-W45',
    name: 'Smartwatch Chrono Titanium',
    brand: 'Sophia Wearables',
    category: 'monitores',
    categoryLabel: 'Monitores & Smart',
    price: 2190,
    stockStatus: 'Em estoque',
    shortDescription:
      'Caixa em titânio de 45 mm, vidro safira, GPS de dupla frequência e monitoramento contínuo de saúde.',
    fullDescription:
      'Tela AMOLED de 2000 nits visível sob sol intenso, bateria para até 10 dias de uso misto, pagamentos por aproximação via NFC e resistência à água de 5 ATM.',
    svgType: 'smartwatch',
    variants: [
      { id: 'v-45-blue', label: '45 mm · Pulseira Azul Oceano', colorHex: '#1D4ED8', priceDelta: 0 },
      { id: 'v-45-gray', label: '45 mm · Pulseira Titânio', colorHex: '#64748B', priceDelta: 240 },
    ],
    specs: [
      { label: 'Caixa', value: 'Titânio Grau 5 · 45 mm' },
      { label: 'Visor', value: 'AMOLED 1,47" Cristal Safira' },
      { label: 'Sensores', value: 'ECG, SpO2, GPS Dual-Band' },
      { label: 'Autonomia', value: 'Até 10 dias · 5 ATM' },
    ],
    warrantyMonths: 12,
  },
  {
    id: 'prod-mouse-precision',
    sku: 'SE-PER-M8K',
    name: 'Mouse Ergonômico Precision Pro',
    brand: 'Sophia Peripherals',
    category: 'perifericos',
    categoryLabel: 'Periféricos',
    price: 540,
    stockStatus: 'Em estoque',
    shortDescription:
      'Roda magnética de rolagem livre, sensor óptico de 8.000 DPI sobre vidro e switches silenciosos.',
    fullDescription:
      'Desenhado para longas jornadas de design, edição e programação. Alterna instantaneamente entre até 3 computadores Windows ou macOS com controle de gestos programável.',
    svgType: 'mouse',
    variants: [
      { id: 'v-graphite', label: 'Grafite Fosco', colorHex: '#334155', priceDelta: 0 },
      { id: 'v-ice', label: 'Cinza Gelo', colorHex: '#CBD5E1', priceDelta: 0 },
    ],
    specs: [
      { label: 'Sensor', value: 'Óptico 8.000 DPI (Lê em vidro)' },
      { label: 'Scroll', value: 'Eletromagnético em aço inox' },
      { label: 'Conexão', value: 'Bluetooth + Bolt USB-C' },
      { label: 'Bateria', value: 'Até 70 dias por carga' },
    ],
    warrantyMonths: 12,
  },
  {
    id: 'prod-gan-charger-140',
    sku: 'SE-PER-G140',
    name: 'Carregador GaN 140W 4 Portas',
    brand: 'Sophia Power',
    category: 'notebooks',
    categoryLabel: 'Notebooks',
    price: 420,
    stockStatus: 'Em estoque',
    shortDescription:
      'Tecnologia Nitreto de Gálio (GaN) com 3 portas USB-C PD 3.1 e 1 USB-A para carregar notebook e celular juntos.',
    fullDescription:
      'Compacto e frio ao toque graças ao controle térmico ativo em tempo real. Compatível com padrão brasileiro NBR 14136 e acompanha cabo USB-C trançado de 2 metros certificado para 240W.',
    svgType: 'charger',
    variants: [
      { id: 'v-140w', label: '140W · Cabo 240W Incluso', priceDelta: 0 },
      { id: 'v-100w', label: '100W · Compacto', priceDelta: -90 },
    ],
    specs: [
      { label: 'Potência Total', value: '140W USB-C PD 3.1' },
      { label: 'Saídas', value: '3× USB-C + 1× USB-A QC' },
      { label: 'Plugue', value: 'Padrão Brasil (100–240V)' },
      { label: 'Proteção', value: 'Sobretensão, Curto e Térmica' },
    ],
    warrantyMonths: 24,
  },
];
