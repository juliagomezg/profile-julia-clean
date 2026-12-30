// Contenido del caso de estudio de Raspados Tras las Rejas, en español e inglés.
// Viene del rediseño "Caso Raspados B - Editor".

export type Lang = 'es' | 'en'

export const raspadosCase = {
  es: {
    nav: { projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto', back: '← Todos los proyectos' },
    hero: {
      kicker: 'Caso 05 · Ecosistema para cliente',
      chips: ['Caso de estudio', 'Ecosistema digital', 'Hermosillo, Sonora', '5 productos'],
      title: 'Cinco productos para una refresquería con 30 años de historia',
      lead: 'Sitio de marca con eventos y catering, un videojuego, menú digital interactivo con QR, tarjeta para Apple Wallet y Google Wallet, y sistema POS de inventario y ventas instalable como app. Una sola identidad para todos.',
      img: 'Captura del sitio de marca',
      visit: 'Visitar el sitio →'
    },
    metrics: [
      { n: '5', l: 'productos que comparten identidad' },
      { n: '30', l: 'años de historia de la marca' },
      { n: '1', l: 'QR entre la mesa y el menú' },
      { n: '2', l: 'wallets: Apple y Google' }
    ],
    overview: {
      label: 'Resumen',
      title: 'Una marca con historia que contar',
      p1: 'Raspados Tras las Rejas es una refresquería con 30 años de historia en Hermosillo. Como muchos negocios locales con clientela fiel, su historia vivía en el local y en la memoria de quienes lo visitan.',
      p2: 'El proyecto fue construir su presencia digital completa: no un sitio suelto, sino cinco productos que comparten identidad y se hablan entre sí.',
      factsTitle: 'Ficha del proyecto',
      facts: [
        ['Cliente', 'Raspados Tras las Rejas'],
        ['Tipo', 'Ecosistema digital'],
        ['Rol', 'Estrategia, identidad y desarrollo'],
        ['Productos', 'Sitio · Juego · Menú QR · Wallet · POS'],
        ['Ciudad', 'Hermosillo, Sonora'],
        ['En línea', 'raspadostraslasrejas.com']
      ]
    },
    challenge: {
      label: 'El reto',
      title: 'Un negocio, tres momentos',
      intro: 'Quien descubre la marca, quien ya está en el local y quien atiende la caja necesitan cosas distintas. Resolverlas por separado habría dado herramientas sin relación entre sí.',
      items: [
        { t: 'Contar la historia', d: 'Presentar la marca y abrir dos líneas de negocio: eventos y catering.' },
        { t: 'Pedir sin fricción', d: 'Un menú que el cliente abre con un QR en la mesa, interactivo y desde su teléfono.' },
        { t: 'Operar el día a día', d: 'Ventas e inventario en un sistema que se instala como app en el equipo del local.' }
      ]
    },
    idea: {
      label: 'La solución',
      title: 'Un ecosistema, no páginas sueltas',
      intro: 'Sitio + app + sistema como un solo producto con identidad coherente.',
      products: [
        { name: 'Sitio de marca', tag: 'Web', desc: 'Presenta la historia de la refresquería y abre dos líneas de negocio: eventos y catering.', bullets: ['Historia', 'Eventos', 'Catering'], img: 'Captura · sitio de marca' },
        { name: 'Videojuego', tag: 'Juego', desc: 'Un videojuego dentro del sitio, con la identidad de la marca.', bullets: ['Web', 'Identidad de marca'], img: 'Captura · videojuego' },
        { name: 'Menú digital', tag: 'QR', desc: 'El cliente escanea un QR en la mesa y recorre un menú interactivo desde su teléfono.', bullets: ['Acceso por QR', 'Interactivo', 'Móvil'], img: 'Captura · menú en el teléfono' },
        { name: 'Tarjeta Wallet', tag: 'Wallet', desc: 'La marca vive en el teléfono del cliente con una tarjeta para Apple Wallet y Google Wallet.', bullets: ['Apple Wallet', 'Google Wallet'], img: 'Captura · tarjeta en Wallet' },
        { name: 'Sistema POS', tag: 'App', desc: 'Inventario y ventas en un solo sistema, instalable como app en el equipo del local.', bullets: ['Ventas', 'Inventario', 'Instalable'], img: 'Captura · pantalla del POS' }
      ]
    },
    journey: {
      label: 'Recorrido',
      title: 'Del sitio a la caja',
      intro: 'Los cinco productos cubren el recorrido completo de un cliente, de la primera visita a la venta registrada.',
      steps: [
        { t: 'Descubre', d: 'Conoce la marca y su historia', p: 'Sitio' },
        { t: 'Juega', d: 'Juega el videojuego de la marca', p: 'Juego' },
        { t: 'Cotiza', d: 'Pide un evento o catering', p: 'Sitio' },
        { t: 'Llega', d: 'Escanea el QR en la mesa', p: 'Menú' },
        { t: 'Elige', d: 'Recorre el menú interactivo', p: 'Menú' },
        { t: 'Paga', d: 'La venta queda registrada', p: 'POS' },
        { t: 'Guarda', d: 'Agrega la tarjeta a su Wallet', p: 'Wallet' },
        { t: 'Controla', d: 'Inventario y ventas al día', p: 'POS' }
      ]
    },
    quote: 'Cada producto que construyo tiene una historia que contar. La creatividad no es decoración — es la estrategia.',
    more: { label: 'Más proyectos', title: 'Otros builds', here: 'Estás aquí', open: 'Ver →', filters: { todos: 'Todos', propio: 'Productos propios', cliente: 'Para clientes' } },
    contact: { label: 'Conectemos', title: '¿Tienes un proyecto con impacto social?', cta: 'Escribir por WhatsApp →', footer: 'Julia Gómez © 2026 · Todos los derechos reservados' }
  },
  en: {
    nav: { projects: 'Projects', about: 'About', contact: 'Contact', back: '← All projects' },
    hero: {
      kicker: 'Case 05 · Client ecosystem',
      chips: ['Case study', 'Digital ecosystem', 'Hermosillo, Sonora', '5 products'],
      title: 'Five products for a shaved-ice shop with 30 years of history',
      lead: 'A brand site with events and catering, a video game, an interactive QR menu, an Apple Wallet and Google Wallet card, and an installable point-of-sale app for inventory and sales. One identity across all of them.',
      img: 'Brand site screenshot',
      visit: 'Visit the site →'
    },
    metrics: [
      { n: '5', l: 'products sharing one identity' },
      { n: '30', l: 'years of brand history' },
      { n: '1', l: 'QR code between table and menu' },
      { n: '2', l: 'wallets: Apple and Google' }
    ],
    overview: {
      label: 'Overview',
      title: 'A brand with a story to tell',
      p1: 'Raspados Tras las Rejas is a shaved-ice shop with 30 years of history in Hermosillo. Like many local businesses with loyal customers, its story lived inside the shop and in the memory of the people who visit.',
      p2: 'The project was to build its complete digital presence: not a standalone website, but five products that share an identity and talk to each other.',
      factsTitle: 'Project sheet',
      facts: [
        ['Client', 'Raspados Tras las Rejas'],
        ['Type', 'Digital ecosystem'],
        ['Role', 'Strategy, identity and build'],
        ['Products', 'Site · Game · QR menu · Wallet · POS'],
        ['City', 'Hermosillo, Sonora'],
        ['Live', 'raspadostraslasrejas.com']
      ]
    },
    challenge: {
      label: 'The challenge',
      title: 'One business, three moments',
      intro: 'People discovering the brand, people already at a table and the staff at the register all need different things. Solving them separately would have produced unrelated tools.',
      items: [
        { t: 'Tell the story', d: 'Present the brand and open two lines of business: events and catering.' },
        { t: 'Order without friction', d: 'A menu customers open with a QR code at the table, interactive and on their phone.' },
        { t: 'Run the day', d: 'Sales and inventory in one system, installed as an app on the shop’s device.' }
      ]
    },
    idea: {
      label: 'The solution',
      title: 'An ecosystem, not loose pages',
      intro: 'Site + app + system as a single product with a coherent identity.',
      products: [
        { name: 'Brand site', tag: 'Web', desc: 'Tells the shop’s story and opens two lines of business: events and catering.', bullets: ['Story', 'Events', 'Catering'], img: 'Screenshot · brand site' },
        { name: 'Video game', tag: 'Game', desc: 'A video game inside the site, built with the brand’s identity.', bullets: ['Web', 'Brand identity'], img: 'Screenshot · video game' },
        { name: 'Digital menu', tag: 'QR', desc: 'Customers scan a QR code at the table and browse an interactive menu on their phone.', bullets: ['QR access', 'Interactive', 'Mobile'], img: 'Screenshot · menu on phone' },
        { name: 'Wallet card', tag: 'Wallet', desc: 'The brand lives on the customer’s phone with a card for Apple Wallet and Google Wallet.', bullets: ['Apple Wallet', 'Google Wallet'], img: 'Screenshot · Wallet card' },
        { name: 'POS system', tag: 'App', desc: 'Inventory and sales in one system, installable as an app on the shop’s device.', bullets: ['Sales', 'Inventory', 'Installable'], img: 'Screenshot · POS screen' }
      ]
    },
    journey: {
      label: 'Journey',
      title: 'From the site to the register',
      intro: 'Together the five products cover a customer’s whole journey, from the first visit to the recorded sale.',
      steps: [
        { t: 'Discover', d: 'Meets the brand and its story', p: 'Site' },
        { t: 'Play', d: 'Plays the brand’s video game', p: 'Game' },
        { t: 'Quote', d: 'Requests an event or catering', p: 'Site' },
        { t: 'Arrive', d: 'Scans the QR at the table', p: 'Menu' },
        { t: 'Choose', d: 'Browses the interactive menu', p: 'Menu' },
        { t: 'Pay', d: 'The sale is recorded', p: 'POS' },
        { t: 'Save', d: 'Adds the card to their Wallet', p: 'Wallet' },
        { t: 'Track', d: 'Inventory and sales up to date', p: 'POS' }
      ]
    },
    quote: 'Every product I build has a story to tell. Creativity isn’t decoration — it’s the strategy.',
    more: { label: 'More projects', title: 'Other builds', here: 'You are here', open: 'View →', filters: { todos: 'All', propio: 'Own products', cliente: 'For clients' } },
    contact: { label: 'Let’s connect', title: 'Do you have a project with social impact?', cta: 'Message me on WhatsApp →', footer: 'Julia Gómez © 2026 · All rights reserved' }
  },
  projects: [
    { kind: 'propio', title: 'Tarjetas de lealtad digitales', link: 'https://lealtad.juliagomezg.com/', es: { group: 'Servicio propio', line: 'Tarjetas de sellos en Apple Wallet y Google Wallet.' }, en: { group: 'Own service', line: 'Digital stamp cards for Apple Wallet and Google Wallet.' } },
    { kind: 'propio', title: 'plAIground', link: 'https://tryplaiground.lovable.app/', es: { group: 'Producto propio', line: 'Simulador de carreras con IA real para adolescentes.' }, en: { group: 'Own product', line: 'Career simulator with real AI for teens.' } },
    { kind: 'propio', title: 'Borrador', es: { group: 'Producto propio', line: 'Estudio de escritura para tu primera historia.' }, en: { group: 'Own product', line: 'A writing studio for your first story.' } },
    { kind: 'propio', title: 'Grabadora IA', es: { group: 'Herramienta propia', line: 'Graba y transcribe en local con modelos propios.' }, en: { group: 'Own tool', line: 'Records and transcribes locally with its own models.' } },
    { kind: 'propio', title: 'Antifraude AI Kids', link: 'https://fraude-mvp.vercel.app/', es: { group: 'Taller de IA', line: 'Niños como analistas antifraude, con y sin IA.' }, en: { group: 'AI workshop', line: 'Kids as fraud analysts, with and without AI.' } },
    { kind: 'propio', title: 'Oficina Virtual', link: 'https://oficina-virtual-delta.vercel.app/', es: { group: 'Taller de IA', line: 'Equipos de secundaria que deciden cuándo confiar en la IA.' }, en: { group: 'AI workshop', line: 'Middle-school teams deciding when to trust AI.' } },
    { kind: 'propio', title: 'Impulsa tu idea con IA', link: 'https://impulsatuideai.lovable.app/', es: { group: 'Recursos de IA', line: 'Herramientas para que emprendedoras usen la IA.' }, en: { group: 'AI resources', line: 'Tools that help women founders start using AI.' } },
    { kind: 'propio', title: 'Astral Human Design', link: 'https://www.astralhumandesign.com/', es: { group: 'Marca propia', line: 'Sitio bilingüe de Carta Astral y Diseño Humano.' }, en: { group: 'Own brand', line: 'Bilingual site for astrology and Human Design readings.' } },
    { kind: 'propio', title: 'Algo se está cocinando', es: { group: 'Stealth', line: 'Personas y servicios locales, sin intermediarios.' }, en: { group: 'Stealth', line: 'People and local services, no middlemen.' } },
    { kind: 'cliente', title: 'Raspados Tras las Rejas', current: true, link: 'https://www.raspadostraslasrejas.com/', es: { group: 'Ecosistema digital', line: 'Sitio, juego, menú QR, wallet y POS para una refresquería.' }, en: { group: 'Digital ecosystem', line: 'Site, game, QR menu, wallet and POS for a shaved-ice shop.' } },
    { kind: 'cliente', title: 'Dra. Lirio Rubí', link: 'https://draliriorubiodontopediatra.com/', es: { group: 'Ecosistema digital', line: 'Sitio y app gamificada para odontopediatra.' }, en: { group: 'Digital ecosystem', line: 'Site and gamified app for a pediatric dentist.' } },
    { kind: 'cliente', title: 'Dr. Reynoso', es: { group: 'En desarrollo', line: 'Sitio en construcción para cirujano plástico.' }, en: { group: 'In development', line: 'Site in progress for a plastic surgeon.' } }
  ]
}

export type CaseText = (typeof raspadosCase)['es']
