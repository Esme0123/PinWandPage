export const SECTIONS = [
  { id: 'titulo', label: 'Apertura', short: 'Título' },
  { id: 'problematica', label: 'Problemática', short: 'Problemática' },
  { id: 'solucion', label: 'Solución', short: 'Solución' },
  { id: 'arquitectura', label: 'Arquitectura', short: 'Arquitectura' },
  { id: 'costos', label: 'Costos AWS', short: 'Costo' },
  { id: 'demo', label: 'Demo & Cierre', short: 'Demo' },
];

export const TEAM = [
  {
    id: 'esmeralda',
    name: 'Esmeralda',
    tag: 'Clima & S3',
    role: 'Algoritmo de Clima y Almacenamiento AWS S3',
    quote: 'Cada mañana merece un outfit que entienda el cielo.',
    accent: '#b7d0cc',
    ink: '#774d78',
  },
  {
    id: 'mau',
    name: 'Mau',
    tag: 'Infra Cloud',
    role: 'Infraestructura Cloud AWS (EC2, RDS, IAM, Budgets)',
    quote: 'La nube también se viste de orden.',
    accent: '#af8eb1',
    ink: '#513052',
  },
  {
    id: 'pablito',
    name: 'Pablito',
    tag: 'Docker & CI/CD',
    role: 'Contenerización Docker, Nginx y CI/CD con GitHub Actions',
    quote: 'Cada despliegue, planchado y listo.',
    accent: '#774d78',
    ink: '#f1e3c4',
  },
];

export const PROBLEMS = [
  {
    id: '01',
    icon: 'clock',
    label: 'Cada mañana',
    title: 'Desorganización y pérdida de tiempo',
    text: 'Elegir qué vestir cada mañana sin visibilidad real del clóset.',
    detail: 'Prendas olvidadas, compras duplicadas y decisiones a ciegas.',
  },
  {
    id: '02',
    icon: 'weather',
    label: 'Contexto real',
    title: 'Desconexión con el clima',
    text: 'Elecciones inadecuadas ante cambios bruscos de temperatura.',
    detail: 'El clóset no conversa con el pronóstico ni con el lugar donde estás.',
  },
  {
    id: '03',
    icon: 'layers',
    label: 'Escala',
    title: 'Arquitecturas locales limitadas',
    text: 'Sin alta disponibilidad, almacenamiento elástico ni automatización en la nube.',
    detail: 'Los datos viven atrapados en una sola máquina y crecen sin control.',
  },
];

export const SOLUTIONS = [
  {
    id: '01',
    garment: 'jacket',
    eyebrow: 'Inventario',
    title: 'Inventario Digital Inteligente',
    text: 'Gestión CRUD completa de prendas por tipo, color y temporada.',
    tags: ['React', 'PostgreSQL'],
  },
  {
    id: '02',
    garment: 'shirt',
    eyebrow: 'Outfit del día',
    title: 'Algoritmo de Outfit',
    text: 'Cruza geolocalización, OpenWeather API e inventario para sugerir combinaciones diarias.',
    tags: ['OpenWeather', 'Geo API'],
  },
  {
    id: '03',
    garment: 'pants',
    eyebrow: 'Lienzo IA',
    title: 'Virtual Try-On',
    text: 'Prueba virtual de prendas y tablero visual interactivo para combinar.',
    tags: ['Try-On', 'Canvas'],
  },
  {
    id: '04',
    garment: 'coat',
    eyebrow: 'Cloud native',
    title: 'Arquitectura Cloud Nativa',
    text: 'Despliegue automatizado con contenedores Docker, CI/CD y almacenamiento distribuido.',
    tags: ['Docker', 'AWS'],
  },
];

export const ARCHITECTURE = [
  {
    id: 'frontend',
    layer: 'Base / Top',
    icon: 'browser',
    title: 'Frontend',
    tech: 'React + Vite + Nginx',
    text: 'Interfaz servida en un contenedor Docker ligero y optimizado.',
    tags: ['React', 'Vite', 'Nginx'],
  },
  {
    id: 'backend',
    layer: 'Pantalón / Falda',
    icon: 'server',
    title: 'Backend',
    tech: 'Node.js + Express en AWS EC2',
    text: 'API REST ejecutándose en instancia EC2 con IAM Roles.',
    tags: ['Node.js', 'Express', 'EC2', 'IAM'],
  },
  {
    id: 'data',
    layer: 'Chaqueta / Abrigo',
    icon: 'database',
    title: 'Datos & Imágenes',
    tech: 'AWS RDS + S3 + Lambda',
    text: 'PostgreSQL en RDS y S3 con carpetas por dominio + miniaturas Lambda.',
    tags: ['RDS', 'S3', 'Lambda'],
  },
  {
    id: 'ops',
    layer: 'Accesorios',
    icon: 'workflow',
    title: 'Automatización',
    tech: 'Docker Compose + GitHub Actions + Kubernetes',
    text: 'Orquestación, CI/CD y despliegue reproducible de punta a punta.',
    tags: ['Compose', 'Actions', 'K8s'],
  },
];

export const S3_FOLDERS = ['iconprofile/', 'prendas/', 'outfits/', 'resultados_tryon/'];

export const COSTS = [
  {
    id: 'collar',
    jewel: 'necklace',
    label: 'Cómputo',
    title: 'AWS EC2',
    spec: 't2.micro / t3.small',
    price: '$8.50',
    detail: 'o $0 dentro de la capa gratuita.',
  },
  {
    id: 'ring',
    jewel: 'ring',
    label: 'Base de datos',
    title: 'Amazon RDS',
    spec: 'PostgreSQL db.t3.micro',
    price: '$12.40',
    detail: 'o capa gratuita de 750 hrs/mes.',
  },
  {
    id: 'bracelet',
    jewel: 'bracelet',
    label: 'Storage & Serverless',
    title: 'Amazon S3 + Lambda',
    spec: 'Imágenes + miniaturas',
    price: '$1.20',
    detail: 'Almacenamiento distribuido y generación automática.',
  },
  {
    id: 'glasses',
    jewel: 'glasses',
    label: 'Control de gasto',
    title: 'Total & AWS Budgets',
    spec: 'Alertas automáticas al 80%',
    price: '$22.10',
    detail: 'Presupuesto mensual controlado y notificado.',
    total: true,
  },
];

export const TECH_STACK = [
  'React',
  'Vite',
  'Node.js',
  'PostgreSQL',
  'Docker',
  'AWS EC2',
  'AWS RDS',
  'AWS S3',
  'AWS Lambda',
  'GitHub Actions',
  'Kubernetes',
  'Nginx',
];

export const REPOS = [
  { name: 'pinwand-frontend', area: 'React + Vite + Nginx' },
  { name: 'pinwand-api', area: 'Node.js + Express + PostgreSQL' },
  { name: 'pinwand-infra', area: 'Docker, AWS & GitHub Actions' },
];

export const PROJECT_LINKS = {
  demo: '',
  video: '',
  github: '',
};
