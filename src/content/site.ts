import type { Discipline, MediaItem, NavLink, Project, Stat } from '@/types'

const WHATSAPP_MESSAGE = 'Hola Julia 👋 Vengo de juliagomezg.com. Tengo un proyecto y me gustaría contarte de qué se trata.'
export const WHATSAPP_URL = `https://wa.me/5216621201552?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
export const NEWSLETTER_URL = 'https://juliagomezg.beehiiv.com/'

export const navLinks: NavLink[] = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#en-curso', label: 'En curso' },
  { href: '#media', label: 'Media' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#newsletter', label: 'Newsletter' },
]

export const socialLinks: NavLink[] = [
  { href: 'https://linkedin.com/in/juliagomezg', label: 'LinkedIn' },
  { href: 'https://github.com/juliagomezg', label: 'GitHub' },
  { href: 'https://instagram.com/juliagomezg', label: 'Instagram' },
  { href: NEWSLETTER_URL, label: 'Newsletter' },
]

export const stats: Stat[] = [
  { n: '6+', label: 'Productos lanzados' },
  { n: '3', label: 'Ecosistemas de cliente' },
  { n: '100+', label: 'Mentorados' },
  { n: '2.4K', label: 'Comunidad' },
]

export const disciplines: Discipline[] = [
  { title: 'Ecosistemas Digitales', color: '#2F6FE8', text: 'Sitio + app + sistema como un solo producto con identidad coherente. No páginas sueltas — presencias completas.' },
  { title: 'Apps & Productos', color: '#E8428C', text: 'De la idea al lanzamiento. Gamificación, dashboards, herramientas internas, MVPs. Lo que imagino, lo construyo.' },
  { title: 'Identidad & Narrativa', color: '#22A55B', text: 'Cada producto que construyo tiene una historia que contar. La creatividad no es decoración — es la estrategia.' },
  { title: 'Mentoría Tech', color: '#F07A1A', text: 'Acompaño a personas que entran al mundo tech. Más de 100 mentorados que hoy construyen sus propias cosas.' },
]

export const RASPADOS_CASE_PATH = '/proyectos/raspados-tras-las-rejas'
export const RASPADOS_SHOT = '/img/proyectos/raspados-tras-las-rejas.jpg'

export const projects: Project[] = [
  { kind: 'propio', title: 'Tarjetas de lealtad digitales', text: 'La tarjeta de sellos de tu negocio, directo en Apple Wallet y Google Wallet. Tus clientes no descargan ninguna app y tú la recibes lista en menos de 48 horas. Prueba la demo interactiva con una cafetería, una barbería o unos raspados.', group: 'Servicio propio', meta: 'Hermosillo · Todo México', status: 'En línea', dot: '#22A55B', href: 'https://lealtad.juliagomezg.com/', shot: '/img/proyectos/tarjetas-de-lealtad.jpg' },
  { kind: 'propio', title: 'plAIground', text: 'Simulador de carreras con IA real para adolescentes. Tres misiones — analista de fraude, moderadora de contenido, supervisora de flota robótica — donde el usuario ve en qué falla la IA y dónde su juicio importa.', group: 'Producto propio', meta: 'She Builds / Lovable', status: 'Live', dot: '#22A55B', href: 'https://tryplaiground.lovable.app/', shot: '/img/proyectos/plaiground.jpg' },
  { kind: 'propio', title: 'Borrador', text: 'Estudio de escritura personal para quienes quieren escribir su primera historia y siempre abandonan. Notas, capítulos, grabaciones de voz, auto-guardado y revisión de amigos — todo en un solo cuaderno digital que no te juzga.', group: 'Producto propio', meta: 'En construcción', status: 'En desarrollo', dot: '#F07A1A' },
  { kind: 'propio', title: 'Grabadora IA', text: 'Estaba tentada a comprar una grabadora con IA. La construí yo misma. Corre en local, transcribe y procesa audio con modelos propios.', group: 'Herramienta propia', meta: 'Local', status: 'Personal', dot: '#2F6FE8' },
  { kind: 'propio', title: 'Antifraude AI Kids', text: 'Simulador para talleres de IA con niños. Cada quien juega desde su dispositivo como analista antifraude de un banco: rondas sin IA, con IA y equipos contra equipos. Lo estoy probando con distintos grupos de niños.', group: 'Taller de IA', meta: 'En vivo · Por salas', status: 'En pruebas', dot: '#22A55B', href: 'https://fraude-mvp.vercel.app/', shot: '/img/proyectos/antifraude-ai-kids.jpg' },
  { kind: 'propio', title: 'Oficina Virtual', text: 'Simulador de equipos para secundaria. Cinco departamentos compiten con tres empleados IA que trabajan rápido pero se equivocan. Gana quien sabe cuándo delegar, cuándo revisar y cuándo corregir a la IA. En pruebas con distintos grupos.', group: 'Taller de IA', meta: 'Secundaria · En vivo', status: 'En pruebas', dot: '#22A55B', href: 'https://oficina-virtual-delta.vercel.app/', shot: '/img/proyectos/oficina-virtual.jpg' },
  { kind: 'propio', title: 'Impulsa tu idea con IA', text: 'Recursos gratuitos para que emprendedoras empiecen a usar la IA en su proyecto: GPTs para aterrizar su modelo de negocio y su storytelling, un generador de prompts para diseñar su marca y su página web con Stitch y Lovable, y un playbook de vibe coding.', group: 'Recursos de IA', meta: 'Gratis · Para emprendedoras', status: 'En línea', dot: '#F07A1A', href: 'https://impulsatuideai.lovable.app/', shot: '/img/proyectos/impulsa-tu-idea.jpg' },
  { kind: 'propio', title: 'Astral Human Design', text: 'Mi sitio bilingüe de lecturas de Carta Astral y Diseño Humano, con una voz que acompaña en lugar de vender. SEO técnico, versión en inglés y contacto directo por WhatsApp.', group: 'Marca propia', meta: 'Español · English', status: 'En línea', dot: '#7A3FF2', href: 'https://www.astralhumandesign.com/', shot: '/img/proyectos/astral-human-design.jpg' },
  { kind: 'propio', title: 'Algo se está cocinando', text: 'Un producto para conectar personas con servicios locales — sin intermediarios, sin ruido. En desarrollo activo.', group: 'Stealth', meta: 'Hermosillo · 2025', status: 'En beta', dot: '#E8428C' },
  { kind: 'cliente', title: 'Raspados Tras las Rejas', text: 'Cinco productos para una refresquería con 30 años de historia: sitio de marca con eventos y catering, videojuego, menú digital interactivo con QR, tarjeta para Apple y Google Wallet, y sistema POS instalable como app.', group: 'Ecosistema digital', meta: 'Hermosillo', status: '5 productos', dot: '#7A3FF2', href: 'https://www.raspadostraslasrejas.com/', caseHref: RASPADOS_CASE_PATH, shot: RASPADOS_SHOT },
  { kind: 'cliente', title: 'Dra. Lirio Rubí · Odontopediatra', text: 'Sitio con identidad de marca submarina para dentista pediátrica, más app gamificada "Sonrisas con la Dra. Lirio" donde los niños ganan Perlas aprendiendo a cuidar sus dientes.', group: 'Ecosistema digital', meta: 'Hermosillo', status: '2 productos', dot: '#7A3FF2', href: 'https://draliriorubiodontopediatra.com/', shot: '/img/proyectos/dra-lirio-rubi.jpg' },
  { kind: 'cliente', title: 'Dr. Reynoso · Cirujano Plástico', text: 'Estoy construyendo el sitio de un especialista en rinoplastia y rejuvenecimiento facial. Desde la base lleva SEO técnico y schema markup para que sus pacientes lo encuentren en Google, y citas por Doctoralia y WhatsApp.', group: 'Sitio de alta especialidad', meta: 'Doctoralia · WhatsApp', status: 'En desarrollo', dot: '#F07A1A' },
]

export const media: MediaItem[] = [
  { kind: 'Entrevista', color: '#E8428C', title: 'IA y Creatividad', text: 'Una conversación sobre cómo la inteligencia artificial está transformando el proceso creativo y qué significa ser escritora en la era de los modelos generativos.', cta: 'Ver en YouTube', href: 'https://youtu.be/kxUyG7L5FPA' },
  { kind: 'Demo clase', color: '#2F6FE8', title: 'Metodología Creativa + Tech', text: 'Una sesión práctica que integra metodología creativa con herramientas tecnológicas. Aprende a combinar el pensamiento narrativo con el desarrollo de productos digitales.', cta: 'Ver la demo', href: 'https://youtu.be/T4ABDEDyhuo' },
  { kind: 'Newsletter', color: '#22A55B', title: 'Arte, Creatividad & Tech', text: 'Reflexiones semanales sobre la vida en la intersección del arte y la tecnología. Sin spam, solo ideas que valen la pena. Únete a más de 2.4K personas.', cta: 'Suscribirme', href: NEWSLETTER_URL },
]

export const highlights: string[] = [
  'Construyo ecosistemas digitales completos para negocios locales',
  'Especialista en IA con enfoque ético y aplicación real',
  'Escritora publicada — narrativa que conecta personas con tecnología',
  'Mentora de +100 personas que hoy construyen sus propias cosas',
]
