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
    layer: 'Capa 1',
    icon: 'browser',
    title: 'Entrada & Frontend',
    tech: 'CloudFront + Nginx + React',
    text: 'CDN y HTTPS. Origen HTTP :80 en una EC2 t3.small. /api va al backend.',
    tags: ['CloudFront', 'EC2 t3.small', '/api'],
  },
  {
    id: 'backend',
    layer: 'Capa 2',
    icon: 'server',
    title: 'Backend & IA',
    tech: 'Node.js + Express + Bedrock',
    text: 'Misma EC2, rol pinwand-ec2-role e IMDSv2. Sin llaves estáticas.',
    tags: ['Nova 2 Lite', 'Guardrails', 'Stability'],
  },
  {
    id: 'data',
    layer: 'Capa 3',
    icon: 'database',
    title: 'Datos & Día a día',
    tech: 'RDS + S3 + Lambda + SES',
    text: 'PostgreSQL 16 cifrado con KMS. El correo sale a las 07:00, hora de La Paz.',
    tags: ['prendas/', 'outfits/', 'thumbs/'],
  },
  {
    id: 'ops',
    layer: 'Capa 4',
    icon: 'workflow',
    title: 'CI/CD & Control',
    tech: 'GitHub Actions + ECR + SSM',
    text: 'OIDC pinwand-github-deploy, deploy.sh por SSM y alerta de Budgets en $20.',
    tags: ['Parameter Store', 'CloudWatch', 'CloudTrail'],
  },
];

export const S3_FOLDERS = ['prendas/', 'outfits/', 'thumbs/'];

export const COST_SCENARIOS = [
  {
    id: 'min',
    label: 'Mínimo',
    total: '$38.16',
    audience: 'Sin tráfico activo',
    blurb: 'Infraestructura encendida 24/7, sin usuarios.',
  },
  {
    id: 'mid',
    label: 'Medio',
    total: '$68.45',
    recommended: true,
    audience: '100 usuarios / mes',
    blurb: '3 prendas sin fondo, 20 mensajes de chat y 30 correos por usuario.',
  },
  {
    id: 'high',
    label: 'Alto',
    total: '$341.52',
    audience: '1 000 usuarios / mes',
    blurb: 'La misma mezcla de uso, con mil usuarios activos.',
  },
];

const AI_BY_SCENARIO = {
  min: {
    price: '$0.00',
    spec: 'Sin invocaciones',
    detail: 'Bedrock, S3, SES y CloudWatch quedan en $0.00.',
  },
  mid: {
    price: '$30.29',
    spec: '100 usuarios activos',
    detail: 'Stability $21.00 · Nova 2 Lite $7.07 · Guardrails $1.80 · SES $0.30 · S3 $0.12',
  },
  high: {
    price: '$303.36',
    spec: '1 000 usuarios activos',
    detail: 'Stability $210.00 · Nova $70.67 · Guardrails $18.00 · SES $3.00 · S3 $1.18 · CloudWatch $0.50',
  },
};

export function costsForScenario(id) {
  const scenario = COST_SCENARIOS.find((item) => item.id === id) || COST_SCENARIOS[1];
  const ai = AI_BY_SCENARIO[scenario.id];

  return [
    {
      id: 'collar',
      jewel: 'necklace',
      label: 'Cómputo & Red',
      title: 'EC2, EBS, IP y ECR',
      spec: 'Fijo en los 3 escenarios',
      price: '$24.18',
      detail: 'EC2 t3.small $15.18 · EBS 20 GB $1.60 · 2 IPv4 $7.30 · ECR $0.10',
    },
    {
      id: 'ring',
      jewel: 'ring',
      label: 'Base de datos',
      title: 'Amazon RDS',
      spec: 'PostgreSQL 16 · db.t4g.micro',
      price: '$13.98',
      detail: 'Instancia $11.68 · gp3 20 GB $2.30. Cifrada con AWS KMS.',
    },
    {
      id: 'bracelet',
      jewel: 'bracelet',
      label: 'IA, storage y correo',
      title: 'Bedrock + S3 + SES',
      spec: ai.spec,
      price: ai.price,
      detail: ai.detail,
    },
    {
      id: 'glasses',
      jewel: 'glasses',
      label: 'Control de gasto',
      title: 'Total & Budgets',
      spec: `${scenario.label} · alerta en $20`,
      price: scenario.total,
      detail: 'CloudFront, Lambda, EventBridge, SNS, IAM, KMS, CloudTrail, Parameter Store, SSM y GitHub Actions: $0.00. Landing ~$0.01/mes.',
      total: true,
    },
  ];
}

export const COST_SERVICES = [
  {
    group: 'Cómputo & Red',
    name: 'Amazon EC2 t3.small',
    unit: '$0.0208 / hora',
    basis: '730 h, encendida 24/7',
    min: 15.18,
    mid: 15.18,
    high: 15.18,
  },
  {
    group: 'Cómputo & Red',
    name: 'Amazon EBS gp3',
    unit: '$0.08 / GB-mes',
    basis: 'Volumen raíz de 20 GB',
    min: 1.6,
    mid: 1.6,
    high: 1.6,
  },
  {
    group: 'Cómputo & Red',
    name: 'IPv4 públicas ×2',
    unit: '$0.005 / hora',
    basis: '2 direcciones × 730 h',
    min: 7.3,
    mid: 7.3,
    high: 7.3,
  },
  {
    group: 'Cómputo & Red',
    name: 'Amazon ECR',
    unit: '$0.10 / GB-mes',
    basis: 'Imágenes de los contenedores, ~1 GB',
    min: 0.1,
    mid: 0.1,
    high: 0.1,
  },
  {
    group: 'Base de datos',
    name: 'RDS PostgreSQL 16 db.t4g.micro',
    unit: '$0.016 / hora',
    basis: '730 h, una zona, cifrada con KMS',
    min: 11.68,
    mid: 11.68,
    high: 11.68,
  },
  {
    group: 'Base de datos',
    name: 'Almacenamiento RDS gp3',
    unit: '$0.115 / GB-mes',
    basis: '20 GB',
    min: 2.3,
    mid: 2.3,
    high: 2.3,
  },
  {
    group: 'IA, storage y correo',
    name: 'Bedrock · Stability',
    unit: '$0.07 / imagen',
    basis: '0 · 300 · 3 000 fondos quitados',
    min: 0,
    mid: 21,
    high: 210,
  },
  {
    group: 'IA, storage y correo',
    name: 'Bedrock · Nova 2 Lite',
    unit: 'Según tokens de entrada y salida',
    basis: 'Chat de estilo y texto del correo diario',
    min: 0,
    mid: 7.07,
    high: 70.67,
  },
  {
    group: 'IA, storage y correo',
    name: 'Bedrock · Guardrails',
    unit: '$0.90 / 1 000 mensajes',
    basis: '0 · 2 000 · 20 000 mensajes de chat',
    min: 0,
    mid: 1.8,
    high: 18,
  },
  {
    group: 'IA, storage y correo',
    name: 'Amazon SES',
    unit: '$0.10 / 1 000 correos',
    basis: '0 · 3 000 · 30 000 correos',
    min: 0,
    mid: 0.3,
    high: 3,
  },
  {
    group: 'IA, storage y correo',
    name: 'Amazon S3 pinwand-media-mib',
    unit: '$0.023 / GB-mes + solicitudes',
    basis: 'Uso estimado, ya descontada la capa gratuita',
    min: 0,
    mid: 0.12,
    high: 1.18,
  },
  {
    group: 'IA, storage y correo',
    name: 'Amazon CloudWatch',
    unit: '$0.50 / GB de logs',
    basis: 'Solo el escenario alto sale de la capa gratuita',
    min: 0,
    mid: 0,
    high: 0.5,
  },
  {
    group: 'Capa gratuita y control',
    name: 'Amazon CloudFront',
    unit: 'Capa gratuita',
    basis: 'La landing queda en ~$0.01/mes',
    min: 0,
    mid: 0,
    high: 0,
  },
  {
    group: 'Capa gratuita y control',
    name: 'AWS Lambda',
    unit: 'Capa gratuita',
    basis: 'pinwand-thumbnails y outfit-del-dia',
    min: 0,
    mid: 0,
    high: 0,
  },
  {
    group: 'Capa gratuita y control',
    name: 'EventBridge Scheduler',
    unit: 'Capa gratuita',
    basis: '07:00, zona America/La_Paz',
    min: 0,
    mid: 0,
    high: 0,
  },
  {
    group: 'Capa gratuita y control',
    name: 'Amazon SNS',
    unit: 'Capa gratuita',
    basis: 'Alertas por correo',
    min: 0,
    mid: 0,
    high: 0,
  },
  {
    group: 'Capa gratuita y control',
    name: 'AWS Budgets',
    unit: 'Los 2 primeros presupuestos',
    basis: 'Alerta automática al llegar a $20',
    min: 0,
    mid: 0,
    high: 0,
  },
];

export const COST_FREE_NOTES = [
  'IAM, AWS KMS, CloudTrail, Parameter Store y SSM no generan cargo.',
  'GitHub Actions corre fuera de la factura de AWS.',
  'El total oficial del escenario alto es $341.52. La suma de las líneas cierra en $341.51 por un centavo de redondeo.',
];

export const COST_TOTALS = { min: 38.16, mid: 68.45, high: 341.52 };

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
