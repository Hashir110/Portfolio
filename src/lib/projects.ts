import type { Language } from "@/lib/translations";

export interface ProjectItem {
  id: string;
  slug: string;
  category: "Full Stack" | "Web Apps" | "Mobile Apps";
  image?: string;
  /** image already has its own window frame; render it bare */
  mockup?: boolean;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  isPrivate?: boolean;
  isPlayStore?: boolean;
  featured?: boolean;
  /** Own copy per language, for projects not in the shared translations file. */
  copy?: Record<Language, { title: string; description: string }>;
  /** Short module names shown in the designed visual when there is no screenshot. */
  highlights?: string[];
  /** Key-feature bullets shown on the project page. */
  features?: Record<Language, string[]>;
}

const asaanPos: Pick<ProjectItem, "copy" | "features" | "highlights"> = {
  highlights: ["POS billing", "Gudam + shop stock", "Udhar ledger", "Gate pass", "Daily closing", "Offline sync"],
  copy: {
    en: {
      title: "ASAAN POS: Rice Wholesale POS & Inventory",
      description:
        "A POS and inventory system built for a rice wholesaler: weight-based billing, shop and warehouse stock, a credit ledger, gate passes and daily closing. Works offline, in English and Urdu.",
    },
    es: {
      title: "ASAAN POS: TPV e inventario para mayorista de arroz",
      description:
        "Sistema de punto de venta e inventario para un mayorista de arroz: facturación por peso, stock de tienda y almacén, libro de crédito, pases de salida y cierre diario. Funciona sin conexión, en inglés y urdu.",
    },
    de: {
      title: "ASAAN POS: Kasse & Lager für Reisgroßhandel",
      description:
        "POS- und Lagerverwaltungssystem für einen Reisgroßhändler: gewichtsbasierte Abrechnung, Laden- und Lagerbestand, Kreditbuch, Warenausgangsscheine und Tagesabschluss. Funktioniert offline, auf Englisch und Urdu.",
    },
    ar: {
      title: "ASAAN POS: نقاط بيع ومخزون لتاجر أرز بالجملة",
      description:
        "نظام نقاط بيع ومخزون لتاجر جملة أرز: فوترة حسب الوزن، مخزون المحل والمستودع، سجل الدين، أذونات الإخراج، والإغلاق اليومي. يعمل دون اتصال ويدعم الإنجليزية والأردية.",
    },
    ur: {
      title: "ASAAN POS: چاول ہول سیل کے لیے POS اور انوینٹری",
      description:
        "چاول کے ہول سیل کاروبار کے لیے POS اور انوینٹری سسٹم: وزن کے حساب سے بلنگ، دکان اور گودام کا اسٹاک، ادھار کھاتہ، گیٹ پاس اور روزانہ کلوزنگ۔ آف لائن بھی چلتا ہے، انگریزی اور اردو میں۔",
    },
  },
  features: {
    en: [
      "Weight-based billing: sell by the bag or by weight, paid in cash, bank, credit (udhar) or a split.",
      "Two stock locations, shop and warehouse (gudam), with transfers and a stock-movement history.",
      "Customer credit ledger with running balances, payments received, advances and payouts.",
      "Gate passes for dispatch, with vehicle and driver details, printable and issuable offline.",
      "Daily opening and closing: cash in hand, bank, credit and expenses for the day.",
      "Offline-first: sales, gate passes and expenses queue on the device and sync when back online.",
      "English and Urdu with right-to-left layout, installable as an app (PWA).",
      "Suppliers and purchases, returns with refunds, bank accounts, expenses and a per-shop license expiry control.",
    ],
    es: [
      "Facturación por peso: venta por saco o por peso, pagada en efectivo, banco, crédito (udhar) o mixto.",
      "Dos ubicaciones de stock, tienda y almacén (gudam), con traspasos e historial de movimientos.",
      "Libro de crédito de clientes con saldos, cobros, anticipos y devoluciones de anticipo.",
      "Pases de salida para despachos, con datos de vehículo y conductor, imprimibles y emitibles sin conexión.",
      "Apertura y cierre diarios: efectivo en caja, banco, crédito y gastos del día.",
      "Offline primero: ventas, pases de salida y gastos se guardan en el dispositivo y se sincronizan al volver la conexión.",
      "Inglés y urdu con diseño de derecha a izquierda, instalable como app (PWA).",
      "Proveedores y compras, devoluciones con reembolso, cuentas bancarias, gastos y control de vencimiento de licencia por tienda.",
    ],
    de: [
      "Gewichtsbasierte Abrechnung: Verkauf nach Sack oder Gewicht, bezahlt bar, per Bank, auf Kredit (Udhar) oder geteilt.",
      "Zwei Lagerorte, Laden und Lager (Gudam), mit Umlagerungen und Bestandsverlauf.",
      "Kundenkreditbuch mit laufenden Salden, Zahlungseingängen, Vorauszahlungen und Auszahlungen.",
      "Warenausgangsscheine mit Fahrzeug- und Fahrerdaten, druckbar und offline ausstellbar.",
      "Täglicher Kassenbeginn und Kassenschluss: Bargeld, Bank, Kredit und Ausgaben des Tages.",
      "Offline zuerst: Verkäufe, Scheine und Ausgaben werden lokal gespeichert und später synchronisiert.",
      "Englisch und Urdu mit Rechts-nach-links-Layout, als App installierbar (PWA).",
      "Lieferanten und Einkäufe, Retouren mit Erstattung, Bankkonten, Ausgaben und Lizenzablauf pro Geschäft.",
    ],
    ar: [
      "فوترة حسب الوزن: البيع بالكيس أو بالوزن، والدفع نقدًا أو بنكيًا أو بالدين (أدهار) أو بالتقسيم.",
      "موقعا مخزون، المحل والمستودع (غودام)، مع التحويلات وسجل حركة المخزون.",
      "سجل ديون العملاء مع الأرصدة الجارية والمدفوعات المستلمة والدفعات المقدمة والصرف.",
      "أذونات إخراج للشحن مع بيانات المركبة والسائق، قابلة للطباعة والإصدار دون اتصال.",
      "فتح وإغلاق يومي: النقد في الصندوق والبنك والدين والمصروفات لليوم.",
      "العمل دون اتصال أولًا: تُحفظ المبيعات والأذونات والمصروفات على الجهاز وتُزامن عند عودة الإنترنت.",
      "الإنجليزية والأردية مع تخطيط من اليمين إلى اليسار، وقابل للتثبيت كتطبيق (PWA).",
      "الموردون والمشتريات، والمرتجعات مع الاسترداد، والحسابات البنكية والمصروفات، والتحكم بانتهاء الترخيص لكل محل.",
    ],
    ur: [
      "وزن کے حساب سے بلنگ: بوری یا وزن کے حساب سے فروخت، ادائیگی نقد، بینک، ادھار یا تقسیم شدہ۔",
      "اسٹاک کی دو جگہیں، دکان اور گودام، منتقلی اور اسٹاک موومنٹ کی ہسٹری کے ساتھ۔",
      "کسٹمر ادھار کھاتہ: موجودہ بیلنس، وصول شدہ ادائیگیاں، ایڈوانس اور واپسی۔",
      "ڈسپیچ کے لیے گیٹ پاس، گاڑی اور ڈرائیور کی تفصیل کے ساتھ، پرنٹ ہو سکتے ہیں اور آف لائن بھی بنتے ہیں۔",
      "روزانہ اوپننگ اور کلوزنگ: دن کا نقد، بینک، ادھار اور اخراجات۔",
      "آف لائن پہلے: سیل، گیٹ پاس اور اخراجات ڈیوائس پر محفوظ ہوتے ہیں اور انٹرنیٹ آنے پر سنک ہو جاتے ہیں۔",
      "انگریزی اور اردو، دائیں سے بائیں لے آؤٹ کے ساتھ، ایپ کی طرح انسٹال ہو سکتا ہے (PWA)۔",
      "سپلائرز اور خریداری، ریفنڈ کے ساتھ ریٹرن، بینک اکاؤنٹس، اخراجات اور ہر دکان کے لیے لائسنس ایکسپائری کنٹرول۔",
    ],
  },
};

// Quick Resume Ready is the flagship: it has no screenshot yet, so it renders
// a designed visual instead of an image. Its copy lives in CaseStudySection.
export const projects: ProjectItem[] = [
  {
    id: "quickresume",
    slug: "quick-resume-ready",
    category: "Full Stack",
    image: "/mockups/quick-resume-ready.png",
    mockup: true,
    tags: ["Next.js", "Chrome Extension (MV3)", "Prisma", "PostgreSQL", "Gemini / OpenAI"],
    liveUrl: "https://quick-resume-ready.vercel.app",
    codeUrl: "https://github.com/Hashir110/Resume-extension",
    featured: true,
  },
  {
    id: "asaanpos",
    slug: "asaan-pos",
    category: "Full Stack",
    image: "/mockups/asaan-pos.png",
    mockup: true,
    tags: ["Next.js", "React 19", "TypeScript", "Firebase", "PWA", "Offline-first", "Urdu / English"],
    liveUrl: "https://eman-traders.vercel.app/",
    isPrivate: true,
    ...asaanPos,
  },
  {
    id: "rozi",
    slug: "rozi",
    category: "Full Stack",
    image: "/roziAndFrame.png",
    tags: ["React", "Nest.js", "PostgreSQL", "Payment Gateways"],
    liveUrl: "https://roziapp.com/",
    isPrivate: true,
  },
  {
    id: "whiterock",
    slug: "whiterock-companion",
    category: "Mobile Apps",
    image: "/whiterockcompanionend.jpg",
    tags: ["React Native", "Expo", "Node.js", "Mobile UX"],
    isPlayStore: true,
    isPrivate: true,
  },
  {
    id: "listr",
    slug: "listr",
    category: "Web Apps",
    image: "/listr.live.png",
    tags: ["React.js", "Next.js", "Tailwind CSS", "Task Management"],
    liveUrl: "https://listr.live/en",
    isPrivate: true,
  },
  {
    id: "jayakhub",
    slug: "jayakhub",
    category: "Full Stack",
    image: "/jayakHub.png",
    tags: ["React.js", "Tailwind CSS", "Authentication", "Corporate Portal"],
    liveUrl: "https://corporate.jayakhub.com/login",
    isPrivate: true,
  },
  {
    id: "hvrai",
    slug: "hero-villain-republic",
    category: "Web Apps",
    image: "/Screenshot 2025-08-26 114443.png",
    tags: ["React.js", "Tailwind CSS", "Blog Platform"],
    liveUrl: "https://www.hvrai.app/",
    isPrivate: true,
  },
  {
    id: "bcappa",
    slug: "bc-appa-admin",
    category: "Full Stack",
    image: "/Screenshot 2025-08-26 115602.png",
    tags: ["React.js", "Nest.js", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://admin.bcappa.com/dashboard/",
    isPrivate: true,
  },
];

export function getProject(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
