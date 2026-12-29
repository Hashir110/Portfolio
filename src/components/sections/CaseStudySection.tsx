"use client";

import { AlertTriangle, ArrowRight, ExternalLink, Github, ShieldCheck, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSite, useThemeStyles } from "@/context/site-context";
import type { Language } from "@/lib/translations";

export const LIVE_URL = "https://quick-resume-ready.vercel.app";
export const SOURCE_URL = "https://github.com/Hashir110/Resume-extension";

export type CaseStudyContent = {
  tag: string;
  title: string;
  subtitle: string;
  productName: string;
  productTagline: string;
  problemTitle: string;
  problemIntro: string;
  problemSteps: string[];
  problemNote: string;
  solutionTitle: string;
  solutionIntro: string;
  solutionSteps: string[];
  honestyTitle: string;
  honestyIntro: string;
  pipeline: string[];
  guards: { title: string; desc: string }[];
  engineeringTitle: string;
  engineering: { title: string; desc: string }[];
  outcomeTitle: string;
  outcomes: string[];
  live: string;
  source: string;
};

export const caseStudyContent: Record<Language, CaseStudyContent> = {
  en: {
    tag: "Case Study",
    title: "A Problem I Solved: Job Applications",
    subtitle:
      "I hit this problem myself, and so does everyone who applies for jobs. So I built a tool to remove it.",
    productName: "Quick Resume Ready",
    productTagline:
      "A Chrome extension and web dashboard that turns any job posting into a tailored cover letter and resume in one click, without inventing a single fake achievement.",
    problemTitle: "The problem",
    problemIntro: "For every single job posting, a job seeker has to:",
    problemSteps: [
      "Copy the job description.",
      "Open ChatGPT in another tab.",
      "Paste their resume and the job description.",
      "Write a prompt, then fix the tone.",
      "Repeat for the next job, 20+ times a week.",
    ],
    problemNote:
      "That is about 10 minutes per job, four tabs open at once, and a different tone every time. Generic AI tools also hallucinate: they add skills, metrics and experience the candidate never had, which is a real risk in an application.",
    solutionTitle: "The solution",
    solutionIntro:
      "Quick Resume Ready removes the copy-paste loop. It works on LinkedIn, Indeed, Greenhouse, Lever, Workday and Rozee.pk.",
    solutionSteps: [
      "Open a job posting. The extension detects the title, company and description automatically.",
      "A side panel produces a tailored cover letter and resume suggestions in seconds.",
      "You review every change, accept or reject it, and download a PDF.",
      "Your original master resume is never modified. Every tailored version is a separate copy.",
    ],
    honestyTitle: "How the AI is kept honest",
    honestyIntro:
      "Instead of one big “rewrite my resume” prompt, the work is a multi-stage pipeline and each stage is validated.",
    pipeline: [
      "Job analysis",
      "Resume ↔ Job match",
      "Tailoring plan",
      "User review",
      "Tailored resume",
      "PDF",
    ],
    guards: [
      {
        title: "Evidence grounding",
        desc: "Only requirements with real evidence in the resume can be used. Anything marked “not found” is never claimed.",
      },
      {
        title: "Citations required",
        desc: "Every proposed change must reference a real resume entry. Changes with invented ids are rejected.",
      },
      {
        title: "Number-fabrication guard",
        desc: "A deterministic check in code rejects any number or percentage that is not in the source resume. It does not rely on the model behaving.",
      },
      {
        title: "Schema validation",
        desc: "All model output is parsed and validated with Zod before it touches the database.",
      },
    ],
    engineeringTitle: "Engineering decisions",
    engineering: [
      {
        title: "Secure extension auth",
        desc: "A single-use, short-lived code is exchanged for a revocable bearer token. Only hashes are stored, and the extension never sees the session cookie.",
      },
      {
        title: "Ownership at the query boundary",
        desc: "Every directly fetchable model carries a userId checked in the repository layer, which closes IDOR holes.",
      },
      {
        title: "Idempotent, concurrency-safe writes",
        desc: "Database unique constraints and recovery logic mean two simultaneous “Tailor” clicks never create duplicates.",
      },
      {
        title: "Provider-agnostic AI",
        desc: "One interface for Gemini (with fallback model), OpenAI and a deterministic fake provider for offline end-to-end tests.",
      },
    ],
    outcomeTitle: "Outcome",
    outcomes: [
      "A ~10-minute, multi-tab workflow down to one click.",
      "6 job platforms supported, plus any site through generic detection or manual paste.",
      "Free, open source, with Free, Plus and Pro plans and server-enforced limits.",
    ],
    live: "Live Demo",
    source: "Source Code",
  },
  ur: {
    tag: "کیس اسٹڈی",
    title: "ایک مسئلہ جو میں نے حل کیا: جاب ایپلیکیشن",
    subtitle:
      "یہ مسئلہ میں نے خود بھی جھیلا ہے اور ہر وہ شخص بھی جھیلتا ہے جو نوکری کے لیے اپلائی کرتا ہے۔ اس لیے میں نے اسے ختم کرنے کے لیے ایک ٹول بنایا۔",
    productName: "Quick Resume Ready",
    productTagline:
      "ایک کروم ایکسٹینشن اور ویب ڈیش بورڈ جو کسی بھی جاب پوسٹنگ کو ایک کلک میں کور لیٹر اور ریزیومے میں بدل دیتا ہے، اور کوئی جھوٹی کامیابی نہیں گھڑتا۔",
    problemTitle: "مسئلہ",
    problemIntro: "ہر جاب پوسٹنگ کے لیے امیدوار کو یہ کرنا پڑتا ہے:",
    problemSteps: [
      "جاب ڈسکرپشن کاپی کرنا۔",
      "دوسرے ٹیب میں ChatGPT کھولنا۔",
      "اپنا ریزیومے اور جاب ڈسکرپشن پیسٹ کرنا۔",
      "پرامپٹ لکھنا اور پھر ٹون درست کرنا۔",
      "اگلی جاب کے لیے یہی سب دوبارہ، ہفتے میں 20 سے زیادہ بار۔",
    ],
    problemNote:
      "یعنی ہر جاب پر تقریباً 10 منٹ، ایک ساتھ چار ٹیب، اور ہر بار مختلف ٹون۔ عام AI ٹولز ہیلوسینیٹ بھی کرتے ہیں: وہ ایسی مہارتیں، اعداد و شمار اور تجربہ شامل کر دیتے ہیں جو امیدوار کے پاس تھا ہی نہیں، اور یہ درخواست کے لیے اصل خطرہ ہے۔",
    solutionTitle: "حل",
    solutionIntro:
      "Quick Resume Ready کاپی پیسٹ کا یہ چکر ختم کر دیتا ہے۔ یہ LinkedIn، Indeed، Greenhouse، Lever، Workday اور Rozee.pk پر کام کرتا ہے۔",
    solutionSteps: [
      "جاب پوسٹنگ کھولیں۔ ایکسٹینشن ٹائٹل، کمپنی اور ڈسکرپشن خود پہچان لیتی ہے۔",
      "سائیڈ پینل چند سیکنڈ میں کور لیٹر اور ریزیومے کی تجاویز تیار کر دیتا ہے۔",
      "آپ ہر تبدیلی دیکھتے ہیں، قبول یا مسترد کرتے ہیں، اور PDF ڈاؤن لوڈ کرتے ہیں۔",
      "آپ کا اصل ماسٹر ریزیومے کبھی تبدیل نہیں ہوتا۔ ہر ٹیلرڈ ورژن الگ کاپی ہوتا ہے۔",
    ],
    honestyTitle: "AI کو ایماندار کیسے رکھا گیا",
    honestyIntro:
      "ایک بڑے “میرا ریزیومے دوبارہ لکھو” پرامپٹ کی بجائے کام کئی مراحل کی پائپ لائن میں ہوتا ہے، اور ہر مرحلے کی جانچ ہوتی ہے۔",
    pipeline: [
      "جاب اینالیسس",
      "ریزیومے اور جاب کا میچ",
      "ٹیلرنگ پلان",
      "یوزر ریویو",
      "ٹیلرڈ ریزیومے",
      "PDF",
    ],
    guards: [
      {
        title: "ثبوت پر مبنی",
        desc: "صرف وہی ضروریات استعمال ہو سکتی ہیں جن کا ریزیومے میں حقیقی ثبوت موجود ہو۔ جو “نہیں ملا” کے طور پر نشان زد ہو، اس کا کبھی دعویٰ نہیں کیا جاتا۔",
      },
      {
        title: "حوالہ لازمی",
        desc: "ہر مجوزہ تبدیلی کو ریزیومے کی کسی حقیقی انٹری کا حوالہ دینا ہوتا ہے۔ من گھڑت آئی ڈی والی تبدیلیاں مسترد ہو جاتی ہیں۔",
      },
      {
        title: "من گھڑت اعداد کی روک تھام",
        desc: "کوڈ میں ایک ڈیٹرمنسٹک چیک ہر اس عدد یا فیصد کو مسترد کرتا ہے جو اصل ریزیومے میں نہیں۔ یہ ماڈل کے اچھے رویے پر منحصر نہیں۔",
      },
      {
        title: "اسکیما ویلیڈیشن",
        desc: "ماڈل کا تمام آؤٹ پٹ ڈیٹابیس تک پہنچنے سے پہلے Zod سے پارس اور ویلیڈیٹ کیا جاتا ہے۔",
      },
    ],
    engineeringTitle: "انجینئرنگ فیصلے",
    engineering: [
      {
        title: "محفوظ ایکسٹینشن آتھنٹیکیشن",
        desc: "ایک بار استعمال ہونے والا مختصر مدت کا کوڈ، منسوخ کیے جا سکنے والے بیئرر ٹوکن میں بدلا جاتا ہے۔ صرف ہیش محفوظ ہوتے ہیں، اور ایکسٹینشن کو سیشن کوکی نظر نہیں آتی۔",
      },
      {
        title: "کوئری کی سطح پر ملکیت کی جانچ",
        desc: "ہر براہ راست حاصل کیے جانے والے ماڈل میں userId ہوتی ہے جو ریپوزٹری لیئر میں چیک ہوتی ہے، اس سے IDOR کی خامیاں بند ہو جاتی ہیں۔",
      },
      {
        title: "آئیڈیمپوٹنٹ اور کنکرنسی سیف رائٹس",
        desc: "ڈیٹابیس کے یونیک کنسٹرینٹس اور ریکوری لاجک کی بدولت دو بار ایک ساتھ “Tailor” دبانے سے بھی ڈپلیکیٹ نہیں بنتے۔",
      },
      {
        title: "کسی بھی AI پرووائیڈر کے ساتھ",
        desc: "Gemini (فال بیک ماڈل کے ساتھ)، OpenAI اور آف لائن اینڈ ٹو اینڈ ٹیسٹ کے لیے ایک ڈیٹرمنسٹک فیک پرووائیڈر، سب ایک ہی انٹرفیس کے پیچھے۔",
      },
    ],
    outcomeTitle: "نتیجہ",
    outcomes: [
      "تقریباً 10 منٹ کا کئی ٹیب والا عمل ایک کلک میں۔",
      "6 جاب پلیٹ فارمز کی سپورٹ، اور باقی سائٹس کے لیے جنرک ڈیٹیکشن یا مینول پیسٹ۔",
      "مفت اور اوپن سورس، Free، Plus اور Pro پلانز اور سرور سے نافذ حدود کے ساتھ۔",
    ],
    live: "لائیو ڈیمو",
    source: "سورس کوڈ",
  },
  es: {
    tag: "Caso de estudio",
    title: "Un problema que resolví: las solicitudes de empleo",
    subtitle:
      "Yo mismo sufrí este problema, igual que todos los que buscan trabajo. Por eso construí una herramienta para eliminarlo.",
    productName: "Quick Resume Ready",
    productTagline:
      "Una extensión de Chrome y un panel web que convierte cualquier oferta de empleo en una carta de presentación y un currículum a medida con un clic, sin inventar ni un solo logro falso.",
    problemTitle: "El problema",
    problemIntro: "Por cada oferta de empleo, quien busca trabajo tiene que:",
    problemSteps: [
      "Copiar la descripción del puesto.",
      "Abrir ChatGPT en otra pestaña.",
      "Pegar su currículum y la descripción del puesto.",
      "Escribir un prompt y luego corregir el tono.",
      "Repetirlo para la siguiente oferta, más de 20 veces por semana.",
    ],
    problemNote:
      "Son unos 10 minutos por oferta, cuatro pestañas abiertas a la vez y un tono distinto cada vez. Además, las herramientas de IA genéricas alucinan: añaden habilidades, métricas y experiencia que el candidato nunca tuvo, lo cual es un riesgo real en una solicitud.",
    solutionTitle: "La solución",
    solutionIntro:
      "Quick Resume Ready elimina el ciclo de copiar y pegar. Funciona en LinkedIn, Indeed, Greenhouse, Lever, Workday y Rozee.pk.",
    solutionSteps: [
      "Abre una oferta. La extensión detecta automáticamente el título, la empresa y la descripción.",
      "Un panel lateral genera en segundos una carta de presentación y sugerencias para el currículum.",
      "Revisas cada cambio, lo aceptas o lo rechazas, y descargas un PDF.",
      "Tu currículum maestro original nunca se modifica. Cada versión adaptada es una copia aparte.",
    ],
    honestyTitle: "Cómo se mantiene honesta a la IA",
    honestyIntro:
      "En lugar de un único prompt gigante de “reescribe mi currículum”, el trabajo es una pipeline de varias etapas y cada etapa se valida.",
    pipeline: [
      "Análisis del puesto",
      "Coincidencia currículum ↔ puesto",
      "Plan de adaptación",
      "Revisión del usuario",
      "Currículum adaptado",
      "PDF",
    ],
    guards: [
      {
        title: "Basado en evidencia",
        desc: "Solo se usan los requisitos que tienen evidencia real en el currículum. Lo marcado como “no encontrado” nunca se afirma.",
      },
      {
        title: "Citas obligatorias",
        desc: "Cada cambio propuesto debe referenciar una entrada real del currículum. Los cambios con ids inventados se rechazan.",
      },
      {
        title: "Protección contra números inventados",
        desc: "Una comprobación determinista en el código rechaza cualquier número o porcentaje que no esté en el currículum original. No depende del buen comportamiento del modelo.",
      },
      {
        title: "Validación de esquemas",
        desc: "Toda la salida del modelo se analiza y valida con Zod antes de tocar la base de datos.",
      },
    ],
    engineeringTitle: "Decisiones de ingeniería",
    engineering: [
      {
        title: "Autenticación segura de la extensión",
        desc: "Un código de un solo uso y corta duración se canjea por un token bearer revocable. Solo se guardan hashes y la extensión nunca ve la cookie de sesión.",
      },
      {
        title: "Propiedad verificada en la consulta",
        desc: "Cada modelo accesible directamente lleva un userId que se comprueba en la capa de repositorio, lo que cierra los fallos IDOR.",
      },
      {
        title: "Escrituras idempotentes y seguras ante concurrencia",
        desc: "Las restricciones únicas de la base de datos y la lógica de recuperación evitan duplicados si se pulsa “Tailor” dos veces a la vez.",
      },
      {
        title: "IA independiente del proveedor",
        desc: "Una sola interfaz para Gemini (con modelo de respaldo), OpenAI y un proveedor falso determinista para pruebas de extremo a extremo sin conexión.",
      },
    ],
    outcomeTitle: "Resultado",
    outcomes: [
      "De un flujo de ~10 minutos con varias pestañas a un solo clic.",
      "6 plataformas de empleo compatibles, más cualquier sitio mediante detección genérica o pegado manual.",
      "Gratis y de código abierto, con planes Free, Plus y Pro y límites aplicados desde el servidor.",
    ],
    live: "Demo en vivo",
    source: "Código fuente",
  },
  de: {
    tag: "Fallstudie",
    title: "Ein Problem, das ich gelöst habe: Bewerbungen",
    subtitle:
      "Ich war selbst von diesem Problem betroffen, wie jeder, der sich bewirbt. Deshalb habe ich ein Tool gebaut, das es beseitigt.",
    productName: "Quick Resume Ready",
    productTagline:
      "Eine Chrome-Erweiterung und ein Web-Dashboard, die aus jeder Stellenanzeige mit einem Klick ein maßgeschneidertes Anschreiben und einen Lebenslauf machen, ohne einen einzigen erfundenen Erfolg.",
    problemTitle: "Das Problem",
    problemIntro: "Für jede einzelne Stellenanzeige müssen Bewerber:",
    problemSteps: [
      "Die Stellenbeschreibung kopieren.",
      "ChatGPT in einem anderen Tab öffnen.",
      "Ihren Lebenslauf und die Stellenbeschreibung einfügen.",
      "Einen Prompt schreiben und dann den Ton korrigieren.",
      "Das Ganze für die nächste Stelle wiederholen, mehr als 20 Mal pro Woche.",
    ],
    problemNote:
      "Das sind etwa 10 Minuten pro Stelle, vier gleichzeitig geöffnete Tabs und jedes Mal ein anderer Ton. Generische KI-Tools halluzinieren außerdem: Sie fügen Fähigkeiten, Kennzahlen und Erfahrungen hinzu, die der Bewerber nie hatte, was bei einer Bewerbung ein echtes Risiko ist.",
    solutionTitle: "Die Lösung",
    solutionIntro:
      "Quick Resume Ready beendet das Kopieren und Einfügen. Es funktioniert auf LinkedIn, Indeed, Greenhouse, Lever, Workday und Rozee.pk.",
    solutionSteps: [
      "Eine Stellenanzeige öffnen. Die Erweiterung erkennt Titel, Unternehmen und Beschreibung automatisch.",
      "Ein Seitenpanel erstellt in Sekunden ein maßgeschneidertes Anschreiben und Vorschläge für den Lebenslauf.",
      "Du prüfst jede Änderung, nimmst sie an oder lehnst sie ab und lädst ein PDF herunter.",
      "Dein ursprünglicher Master-Lebenslauf wird nie verändert. Jede angepasste Version ist eine separate Kopie.",
    ],
    honestyTitle: "Wie die KI ehrlich bleibt",
    honestyIntro:
      "Statt eines einzigen großen „Schreib meinen Lebenslauf um“-Prompts ist die Arbeit eine mehrstufige Pipeline, und jede Stufe wird validiert.",
    pipeline: [
      "Stellenanalyse",
      "Abgleich Lebenslauf ↔ Stelle",
      "Anpassungsplan",
      "Prüfung durch den Nutzer",
      "Angepasster Lebenslauf",
      "PDF",
    ],
    guards: [
      {
        title: "Belegbasiert",
        desc: "Nur Anforderungen mit echtem Beleg im Lebenslauf dürfen verwendet werden. Was als „nicht gefunden“ markiert ist, wird nie behauptet.",
      },
      {
        title: "Quellenangabe Pflicht",
        desc: "Jede vorgeschlagene Änderung muss auf einen echten Lebenslauf-Eintrag verweisen. Änderungen mit erfundenen IDs werden abgelehnt.",
      },
      {
        title: "Schutz vor erfundenen Zahlen",
        desc: "Eine deterministische Prüfung im Code lehnt jede Zahl oder jeden Prozentwert ab, der nicht im ursprünglichen Lebenslauf steht. Sie verlässt sich nicht auf das Wohlverhalten des Modells.",
      },
      {
        title: "Schema-Validierung",
        desc: "Die gesamte Modellausgabe wird mit Zod geparst und validiert, bevor sie die Datenbank erreicht.",
      },
    ],
    engineeringTitle: "Technische Entscheidungen",
    engineering: [
      {
        title: "Sichere Erweiterungs-Authentifizierung",
        desc: "Ein kurzlebiger Einmalcode wird gegen ein widerrufbares Bearer-Token getauscht. Nur Hashes werden gespeichert, und die Erweiterung sieht nie das Session-Cookie.",
      },
      {
        title: "Besitzprüfung an der Abfragegrenze",
        desc: "Jedes direkt abrufbare Modell trägt eine userId, die in der Repository-Schicht geprüft wird. Das schließt IDOR-Lücken.",
      },
      {
        title: "Idempotente, nebenläufigkeitssichere Schreibvorgänge",
        desc: "Eindeutige Datenbank-Constraints und Wiederherstellungslogik verhindern Duplikate, wenn „Tailor“ zweimal gleichzeitig geklickt wird.",
      },
      {
        title: "Anbieterunabhängige KI",
        desc: "Eine Schnittstelle für Gemini (mit Ausweichmodell), OpenAI und einen deterministischen Fake-Anbieter für Offline-End-to-End-Tests.",
      },
    ],
    outcomeTitle: "Ergebnis",
    outcomes: [
      "Aus einem Ablauf von ~10 Minuten mit mehreren Tabs wird ein einziger Klick.",
      "6 Jobportale werden unterstützt, dazu jede Seite per generischer Erkennung oder manuellem Einfügen.",
      "Kostenlos und Open Source, mit den Plänen Free, Plus und Pro und serverseitig durchgesetzten Limits.",
    ],
    live: "Live-Demo",
    source: "Quellcode",
  },
  ar: {
    tag: "دراسة حالة",
    title: "مشكلة قمت بحلها: التقديم على الوظائف",
    subtitle:
      "واجهت هذه المشكلة بنفسي، ويواجهها كل من يقدّم على الوظائف. لذلك بنيت أداة تقضي عليها.",
    productName: "Quick Resume Ready",
    productTagline:
      "إضافة لمتصفح Chrome ولوحة تحكم على الويب تحوّل أي إعلان وظيفة إلى خطاب تغطية وسيرة ذاتية مخصصة بنقرة واحدة، دون اختلاق أي إنجاز زائف.",
    problemTitle: "المشكلة",
    problemIntro: "مع كل إعلان وظيفة، على الباحث عن عمل أن:",
    problemSteps: [
      "ينسخ الوصف الوظيفي.",
      "يفتح ChatGPT في تبويب آخر.",
      "يلصق سيرته الذاتية والوصف الوظيفي.",
      "يكتب موجّهًا (prompt) ثم يصحّح النبرة.",
      "يكرر ذلك للوظيفة التالية، أكثر من 20 مرة في الأسبوع.",
    ],
    problemNote:
      "أي حوالي 10 دقائق لكل وظيفة، وأربعة تبويبات مفتوحة في وقت واحد، ونبرة مختلفة في كل مرة. كما أن أدوات الذكاء الاصطناعي العامة تهلوس: فهي تضيف مهارات وأرقامًا وخبرات لم تكن لدى المتقدم قط، وهذا خطر حقيقي في أي طلب توظيف.",
    solutionTitle: "الحل",
    solutionIntro:
      "يُنهي Quick Resume Ready حلقة النسخ واللصق. يعمل على LinkedIn وIndeed وGreenhouse وLever وWorkday وRozee.pk.",
    solutionSteps: [
      "افتح إعلان وظيفة. تكتشف الإضافة العنوان والشركة والوصف تلقائيًا.",
      "تنتج لوحة جانبية خطاب تغطية مخصصًا واقتراحات للسيرة الذاتية في ثوانٍ.",
      "تراجع كل تغيير وتقبله أو ترفضه، ثم تنزّل ملف PDF.",
      "سيرتك الذاتية الأساسية لا تتغير أبدًا. كل نسخة مخصصة هي نسخة منفصلة.",
    ],
    honestyTitle: "كيف نُبقي الذكاء الاصطناعي صادقًا",
    honestyIntro:
      "بدلًا من موجّه واحد كبير يقول «أعد كتابة سيرتي الذاتية»، يتم العمل عبر خط معالجة متعدد المراحل، وكل مرحلة يتم التحقق منها.",
    pipeline: [
      "تحليل الوظيفة",
      "مطابقة السيرة ↔ الوظيفة",
      "خطة التخصيص",
      "مراجعة المستخدم",
      "السيرة المخصصة",
      "PDF",
    ],
    guards: [
      {
        title: "الاستناد إلى أدلة",
        desc: "لا تُستخدم إلا المتطلبات التي لها دليل حقيقي في السيرة الذاتية. وما يُعلَّم بأنه «غير موجود» لا يُدَّعى أبدًا.",
      },
      {
        title: "الاستشهاد إلزامي",
        desc: "يجب أن يشير كل تغيير مقترح إلى عنصر حقيقي في السيرة الذاتية. والتغييرات ذات المعرّفات المختلقة تُرفض.",
      },
      {
        title: "حماية من الأرقام المختلقة",
        desc: "فحص حتمي في الكود يرفض أي رقم أو نسبة مئوية غير موجودة في السيرة الأصلية. ولا يعتمد على حسن سلوك النموذج.",
      },
      {
        title: "التحقق من المخطط",
        desc: "يتم تحليل كل مخرجات النموذج والتحقق منها باستخدام Zod قبل أن تصل إلى قاعدة البيانات.",
      },
    ],
    engineeringTitle: "قرارات هندسية",
    engineering: [
      {
        title: "مصادقة آمنة للإضافة",
        desc: "يُستبدل رمز لمرة واحدة قصير العمر برمز Bearer قابل للإلغاء. تُخزَّن القيم المُجزّأة (hashes) فقط، ولا ترى الإضافة ملف تعريف ارتباط الجلسة أبدًا.",
      },
      {
        title: "التحقق من الملكية عند الاستعلام",
        desc: "كل نموذج يمكن جلبه مباشرة يحمل userId يُفحص في طبقة المستودع، مما يسدّ ثغرات IDOR.",
      },
      {
        title: "عمليات كتابة متكررة الأمان ومتوافقة مع التزامن",
        desc: "قيود التفرّد في قاعدة البيانات ومنطق الاسترداد يضمنان ألّا تُنشأ نسخ مكررة عند الضغط على «Tailor» مرتين في الوقت نفسه.",
      },
      {
        title: "ذكاء اصطناعي مستقل عن المزوّد",
        desc: "واجهة واحدة لـ Gemini (مع نموذج احتياطي) وOpenAI ومزوّد وهمي حتمي لاختبارات شاملة دون اتصال.",
      },
    ],
    outcomeTitle: "النتيجة",
    outcomes: [
      "من سير عمل يستغرق حوالي 10 دقائق عبر عدة تبويبات إلى نقرة واحدة.",
      "دعم 6 منصات توظيف، إضافة إلى أي موقع عبر الاكتشاف العام أو اللصق اليدوي.",
      "مجاني ومفتوح المصدر، مع خطط Free وPlus وPro وحدود تُطبَّق من الخادم.",
    ],
    live: "عرض مباشر",
    source: "الكود المصدري",
  },
};

const stack = [
  "Next.js",
  "React 19",
  "TypeScript",
  "Chrome Extension (MV3)",
  "Prisma",
  "PostgreSQL",
  "Gemini / OpenAI",
  "Zod",
  "Playwright",
  "Vitest",
];

export function CaseStudySection() {
  const { isDarkMode, lang } = useSite();
  const themeStyles = useThemeStyles(isDarkMode);
  const c = caseStudyContent[lang] ?? caseStudyContent.en;

  const heading = isDarkMode ? "text-neutral-100" : "text-neutral-900";
  const panel = `rounded-2xl border p-6 sm:p-8 ${themeStyles.card}`;

  return (
    <section
      className={`py-24 px-6 border-b ${themeStyles.border} ${themeStyles.background} ${themeStyles.text}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 max-w-3xl">
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-300 font-semibold tracking-wider uppercase block mb-2">
            {c.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{c.title}</h2>
          <p className={`${themeStyles.muted} text-sm sm:text-base leading-relaxed`}>{c.subtitle}</p>
        </div>

        {/* Product intro */}
        <div className={`${panel} mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6`}>
          <div>
            <h3 className={`text-xl font-bold mb-2 ${heading}`}>{c.productName}</h3>
            <p className={`${themeStyles.muted} text-sm leading-relaxed max-w-2xl`}>{c.productTagline}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border text-xs font-medium transition-colors hover:border-indigo-500/60 ${
                isDarkMode ? "border-neutral-700 text-neutral-200" : "border-neutral-300 text-neutral-800"
              }`}
            >
              <Github className="w-3.5 h-3.5" />
              {c.source}
            </a>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-400 dark:hover:bg-indigo-300 text-white dark:text-neutral-950 text-xs font-semibold transition-colors"
            >
              {c.live}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Problem / Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className={panel}>
            <div className="flex items-center gap-2 mb-4 text-indigo-600 dark:text-indigo-300">
              <AlertTriangle className="w-5 h-5" />
              <h3 className={`text-lg font-bold ${heading}`}>{c.problemTitle}</h3>
            </div>
            <p className={`${themeStyles.muted} text-sm mb-3`}>{c.problemIntro}</p>
            <ol className="space-y-2 mb-4">
              {c.problemSteps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="font-mono text-indigo-600 dark:text-indigo-300 text-xs mt-0.5">{i + 1}.</span>
                  <span className={themeStyles.muted}>{step}</span>
                </li>
              ))}
            </ol>
            <p className={`${themeStyles.muted} text-xs leading-relaxed`}>{c.problemNote}</p>
          </div>

          <div className={panel}>
            <div className="flex items-center gap-2 mb-4 text-indigo-600 dark:text-indigo-300">
              <Zap className="w-5 h-5" />
              <h3 className={`text-lg font-bold ${heading}`}>{c.solutionTitle}</h3>
            </div>
            <p className={`${themeStyles.muted} text-sm mb-3`}>{c.solutionIntro}</p>
            <ul className="space-y-2">
              {c.solutionSteps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-300 mt-0.5 shrink-0 rtl:rotate-180" />
                  <span className={themeStyles.muted}>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Honest AI pipeline */}
        <div className={`${panel} mb-8`}>
          <div className="flex items-center gap-2 mb-3 text-indigo-600 dark:text-indigo-300">
            <ShieldCheck className="w-5 h-5" />
            <h3 className={`text-lg font-bold ${heading}`}>{c.honestyTitle}</h3>
          </div>
          <p className={`${themeStyles.muted} text-sm mb-5 max-w-3xl`}>{c.honestyIntro}</p>

          <div className="flex flex-wrap items-center gap-2 mb-6">
            {c.pipeline.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2">
                <span
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                    isDarkMode
                      ? "border-neutral-800 bg-neutral-900/60 text-neutral-200"
                      : "border-neutral-200 bg-neutral-100 text-neutral-800"
                  }`}
                >
                  {stage}
                </span>
                {i < c.pipeline.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-500 rtl:rotate-180" />
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {c.guards.map((g) => (
              <div
                key={g.title}
                className={`p-4 rounded-xl border ${
                  isDarkMode ? "border-neutral-800 bg-neutral-900/40" : "border-neutral-200 bg-neutral-50"
                }`}
              >
                <h4 className={`text-sm font-bold mb-1.5 ${heading}`}>{g.title}</h4>
                <p className={`${themeStyles.muted} text-xs leading-relaxed`}>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering + outcome */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className={`${panel} lg:col-span-2`}>
            <h3 className={`text-lg font-bold mb-5 ${heading}`}>{c.engineeringTitle}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {c.engineering.map((e) => (
                <div key={e.title}>
                  <h4 className="text-sm font-bold text-indigo-600 dark:text-indigo-300 mb-1">{e.title}</h4>
                  <p className={`${themeStyles.muted} text-xs leading-relaxed`}>{e.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={panel}>
            <h3 className={`text-lg font-bold mb-4 ${heading}`}>{c.outcomeTitle}</h3>
            <ul className="space-y-2 mb-5">
              {c.outcomes.map((o) => (
                <li key={o} className="flex gap-2 text-sm">
                  <span className="text-indigo-600 dark:text-indigo-300">•</span>
                  <span className={themeStyles.muted}>{o}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {stack.map((s) => (
                <Badge
                  key={s}
                  variant="outline"
                  className={`text-[10px] border ${
                    isDarkMode
                      ? "border-neutral-800 text-neutral-300 bg-neutral-900/60"
                      : "border-neutral-200 text-neutral-700 bg-neutral-100"
                  }`}
                >
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
