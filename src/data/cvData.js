import { toWebPCached } from '../utils/images.js';

// Import project images
const FrasesMarcosAlcon = toWebPCached(`${__CDN_URL__}/assets/images/frasesmarcosalcon/frasesmarcosalcon1.jpg`);
const TodoList = toWebPCached(`${__CDN_URL__}/assets/images/todolist/todolist6.jpg`);
const AlqueriaVillaCarmen = toWebPCached(`${__CDN_URL__}/assets/images/villacarmen/villacarmen-18.jpg`);
const CatStore = toWebPCached(`${__CDN_URL__}/assets/images/catstore/catstore1.jpg`);
const GuillermoFernandezNutricion = toWebPCached(`${__CDN_URL__}/images/guillermofernandeznutricion.webp`);
const TourToValencia = toWebPCached(`${__CDN_URL__}/images/tourtovalencia/tourtovalencia11.jpg`);
const HeroBudget = toWebPCached(`${__CDN_URL__}/assets/images/herobudget/herobudgeticon.png`);
const MiniTuiThumb = "/images/mini-tui/run.png";
const QaspecThumb = "/images/qaspec/li-1.png";
const EvoWeaiThumb = "/images/evo-weai/cover-4x3.webp";
const GrscupThumb = `${__CDN_URL__}/images/grscup/cover-4x3.webp`;

const cvData = {
    en: {
        personal: {
            name: "Jaime Digital Studio",
            title: "Full Stack Developer & SEO Specialist",
            summary: "Passionate full stack developer with extensive experience in modern web technologies. Specialized in creating interactive and high-performance applications with React, Next.js and Astro. Strong focus on user experience and clean, maintainable code.",
            email: "jaimevillalcon@hotmail.com",
            phone: "+34 692747052",
            location: "Valencia, Spain",
            website: "jaimedigitalstudio.com",
            socials: [
                {
                    name: "LinkedIn",
                    url: "https://linkedin.com/in/jaimedigitalstudio",
                    icon: "linkedin"
                },
                {
                    name: "GitHub",
                    url: "https://github.com/jaivial",
                    icon: "github"
                },
                {
                    name: "Instagram",
                    url: "https://instagram.com/jaimedigitalstudio",
                    icon: "instagram"
                }
            ]
        },
        experience: [
            {
                position: "Full-Stack Developer",
                company: "GRSCUP",
                location: "Valencia, Spain",
                period: "2026",
                description: "End-to-end championship platform for the GRS Cup powerlifting event (grscup.com & backoffice.grscup.com) built with React/Preact, TypeScript, Three.js + Rapier 3D physics, ASP.NET Core 8, SignalR and MySQL.",
                achievements: [
                    "Cinematic 3D public frontend with scroll-driven crystal trophy, Rapier physics medals, live streaming and real-time SignalR chat",
                    "Free mobile QR ticketing system managing 1,200 seats across 3 sessions with live occupancy and automatic waitlists",
                    "Live gamification engine with GRS Fantasy 5-athlete squads and La Porra prediction markets (1.9M virtual coins)",
                    "Mission-critical operations backoffice with KPI telemetry, Cmd+K search, camera QR door check-in, conflict-aware versioned schedules and 24-month audit log"
                ]
            },
            {
                position: "Developer",
                company: "Hero Budget App",
                location: "Valencia, Spain",
                period: "March 2025 - October 2025",
                description: "Complete personal finance management mobile application developed with React Native and TypeScript. Offline-first architecture with real-time synchronization across multiple devices, Go backend with microservices on VPS.",
                achievements: [
                    "Complete multilingual support with over 20 languages including i18next",
                    "Offline-first architecture with real-time delta-sync synchronization",
                    "Social authentication with Google and Apple Sign-In using OAuth 2.0",
                    "Go backend with microservices architecture deployed on VPS",
                    "Complete system for managing income, expenses, recurring bills and savings goals"
                ]
            },
            {
                position: "Frontend React Developer",
                company: "Knowmad Mood",
                location: "Remote",
                period: "3 months in 2025",
                description: "Frontend development with React, implementing best practices and code scalability.",
                achievements: [
                    "Building reusable components",
                    "Testing with Jest and React Testing Library",
                    "Implementation of reactive data flows with RxJS",
                    "Performance optimization in web applications"
                ]
            },
            {
                position: "Full-Stack Developer",
                company: "Tour to Valencia",
                location: "Valencia, Spain",
                period: "2025",
                description: "Development of local tourism platform focused on personalized experiences and online bookings.",
                achievements: [
                    "Dynamic booking manager for tours",
                    "Dynamic tour page generator",
                    "AI connection via OpenRouter for page translation",
                    "PayPal payment gateway integrated with client account",
                    "Email system for booking confirmations"
                ]
            },
            {
                position: "Web Developer",
                company: "Centro Neuro Expresión",
                location: "Valencia, Spain",
                period: "2025",
                description: "Development of informational website for psychopedagogy center with integrated contact form.",
                achievements: [
                    "Informational page about psychopedagogy services",
                    "Detailed sections about center specialties",
                    "Contact form integrated with email",
                    "Fully responsive design adapted to all devices"
                ]
            },
            {
                position: "Web Developer",
                company: "Guillermo Fernández Nutrition",
                location: "Valencia, Spain",
                period: "2023",
                description: "Development of professional website for nutritionist with consultation form and nutritional content blog.",
                achievements: [
                    "Responsive design adapted to mobile and tablets",
                    "Consultation form integrated with email",
                    "Blog with nutritional content categories",
                    "Search engine optimization"
                ]
            },
            {
                position: "Full-Stack Developer & SEO Specialist",
                company: "Alquería Villacarmen",
                location: "Valencia, Spain",
                period: "2022 - Present",
                description: "Web development, technical SEO and content strategy for Alquería Villa Carmen, the restaurant and event venue now running on the new Preact + Go platform. Ongoing optimisation of crawlability, structured data and key landing pages.",
                achievements: [
                    "2,453 organic clicks, 26.4M impressions and 9.3% CTR in Google Search Console (3-month window)",
                    "414 pages indexed, 55 valid breadcrumbs, 54 HTTPS pages and 8 product snippets",
                    "Top local queries: 'villa carmen catarroja' (346 clicks) and 'alqueria villa carmen' (334 clicks)",
                    "Online booking system, dynamic menu management and custom administration panel",
                    "AI-generated food photography and visual content with MenuStudio AI for menus and campaigns"
                ]
            }
        ],
        education: [
            {
                degree: "Higher Degree in Multiplatform Application Development",
                institution: "Florida Universitaria",
                location: "Valencia, Spain",
                period: "2022-2024",
                description: "Training in multiplatform application development, acquiring knowledge of programming, databases, interfaces and mobile development.",
                achievements: [
                    "Mobile application development with React Native and Android Studio",
                    "Management of relational (MySQL) and non-relational (MongoDB) databases",
                    "Object-oriented programming with Java and C#",
                    "Version control with Git and Bash commands"
                ]
            }
        ],
        skills: {
            technical: [
                { name: "React", level: 90 },
                { name: "SEO", level: 92 },
                { name: "Google Search Console", level: 90 },
                { name: "AI Image Generation", level: 85 },
                { name: "JavaScript", level: 95 },
                { name: "TypeScript", level: 80 },
                { name: "Next.js", level: 85 },
                { name: "Remix", level: 80 },
                { name: "Astro", level: 90 },
                { name: "Tailwind CSS", level: 95 },
                { name: "HTML/CSS", level: 95 },
                { name: "MongoDB", level: 85 },
                { name: "MySQL", level: 80 },
                { name: "PostgreSQL", level: 75 },
                { name: "PHP", level: 70 },
                { name: "Node.js", level: 80 },
                { name: "Git", level: 85 },
                { name: "React Native", level: 75 },
                { name: "Java", level: 70 },
                { name: "Go", level: 60 },
            ],
            languages: [
                { name: "Spanish", level: "Native" },
                { name: "English", level: "Fluent (C1)" }
            ],
            soft: [
                "Problem solving",
                "Team collaboration",
                "Project management",
                "Client communication",
                "Time management",
                "Adaptability",
                "Creativity"
            ]
        },
        projects: [
            {
                title: "GRSCUP (Frontend & Backoffice)",
                description: "End-to-end powerlifting championship platform uniting grscup.com (3D scroll choreography, Rapier physics medals, live broadcast + SignalR chat, free QR passes, .ics schedules, GRS Fantasy & La Porra) and backoffice.grscup.com (executive KPIs, Cmd+K search, door QR scanner, conflict-aware versioned schedules, broadcast studio, audited market settlement and 24-month audit trail).",
                technologies: ["React 18", "Preact", "TypeScript", "Three.js", "ASP.NET Core 8", "SignalR", "MySQL", "Tailwind CSS", "Stripe", "OpenLifter"],
                link: "https://grscup.com",
                thumbnail: GrscupThumb
            },
            {
                title: "evo-weai",
                description: "A WhatsApp REST API in Rust, compatible with Evolution API: the WhatsApp Web protocol (Noise, Signal, QR or code linking, LID) in a single binary with encrypted SQLite, and events over webhooks, WebSocket, RabbitMQ, SQS, NATS, Kafka and Pusher. Replaced a Baileys-based Evolution API fork in production without changing its clients.",
                technologies: ["Rust", "Tokio", "Axum", "SQLite", "WhatsApp Web", "Signal Protocol", "WebSocket", "Webhooks"],
                link: "https://github.com/jaivial/evo-weai",
                thumbnail: EvoWeaiThumb
            },
            {
                title: "qaspec",
                description: "A single-binary Rust CLI for agentic end-to-end tests: declare goals and expectations like a QA checklist and an agent drives a real browser, checking screen, console, network and state. Built for coding agents too (AGENTS.md, JSON/ndjson output, clear exit codes).",
                technologies: ["Rust", "Chromium", "CDP", "CLI", "E2E Testing", "AI Agents", "ndjson"],
                link: "https://github.com/jaivial/qaspec",
                thumbnail: QaspecThumb
            },
            {
                title: "mini-tui",
                description: "A pretty terminal UI for mini-swe-agent built with OpenTUI (React + Bun): Claude Code-style multiline prompt bar, command palette, one clean card per bash step, sessions saved in SQLite with /resume, BYOK providers with /connect and real markdown rendering for final answers - the agent harness runs completely untouched.",
                technologies: ["TypeScript", "React 19", "OpenTUI", "Bun", "SQLite", "Python", "mini-swe-agent", "litellm", "TUI"],
                link: "https://github.com/jaivial/mini-tui",
                thumbnail: MiniTuiThumb
            },
            {
                title: "Hero Budget",
                description: "Complete personal finance management mobile application with offline-first architecture, real-time synchronization, multilingual support (20+ languages), and comprehensive features for tracking income, expenses, bills and savings goals.",
                technologies: ["React Native", "TypeScript", "Go", "SQLite", "OAuth 2.0", "Jest", "Detox", "RESTful API", "VPS", "Nginx"],
                link: "https://herobudgetapp.jaimedigitalstudio.com",
                thumbnail: HeroBudget
            },
            {
                title: "Frases Marcos Alcón",
                description: "Interactive web application built with Go that displays a collection of phrases and poems by Marcos Alcón in an elegant book format with page flip animations.",
                technologies: ["Go", "HTML", "Javascript", "CSS", "StPageFlip", "Responsive Design"],
                link: "https://frasesmarcosalcon.com",
                thumbnail: FrasesMarcosAlcon
            },
            {
                title: "Tour To Valencia",
                description: "Modern, multilingual web application built with Remix and React for discovering, exploring, and booking tours and experiences in Valencia, Spain.",
                technologies: ["React", "Remix", "TypeScript", "Tailwind CSS", "MongoDB", "PayPal", "Stripe", "Responsive Design"],
                link: "https://www.tourtovalencia.com",
                thumbnail: TourToValencia
            },
            {
                title: "Todo List",
                description: "Complete task management application developed with Next.js 15, TypeScript, Tailwind CSS 4 and PostgreSQL with user authentication, drag & drop task management, and multilingual support.",
                technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Responsive Design"],
                link: "https://todolist.jaimedigitalstudio.com/",
                thumbnail: TodoList
            },
            {
                title: "Guillermo Fernandez Nutrición",
                description: "Website to advertise nutritional consultation services and increase customer acquisition with responsive design adaptable to desktop, tablet, and mobile sizes.",
                technologies: ["Javascript", "CSS", "Astro", "Express.js", "Responsive Design"],
                link: "https://guillermofernandeznutricion.es/",
                thumbnail: GuillermoFernandezNutricion
            },
            {
                title: "Alqueria Villa Carmen",
                description: "Website creation to promote Alqueria Villa Carmen, a restaurant and event hall, featuring daily menus, weekend menus and wine list, plus online reservation capability.",
                technologies: ["PHP", "HTML", "Javascript", "CSS", "MySQL", "Responsive Design"],
                link: "https://alqueriavillacarmen.com/",
                thumbnail: AlqueriaVillaCarmen
            },
            {
                title: "Cat Store",
                description: "Web application for an online cat store developed with PHP, MySQL, HTML, CSS and JavaScript with authentication system, session persistence through cookies, and mobile-responsive design.",
                technologies: ["HTML", "Javascript", "CSS", "PHP", "MySQL", "Responsive Design"],
                link: "https://catstore.jaimedigitalstudio.com",
                thumbnail: CatStore
            }
        ],
        certifications: [
            {
                name: "Higher Degree in Multiplatform Application Development",
                issuer: "Florida Universitaria",
                timespan: "2022 - 2024",
                url: "https://www.floridauniversitaria.es/"
            }
        ]
    },
    es: {
        personal: {
            name: "Jaime Digital Studio",
            title: "Desarrollador Full Stack & Especialista SEO",
            summary: "Desarrollador full stack apasionado con amplia experiencia en tecnologías web modernas. Especializado en la creación de aplicaciones interactivas y de alto rendimiento con React, Next.js y Astro. Fuerte enfoque en la experiencia del usuario y código limpio y mantenible.",
            email: "jaimevillalcon@hotmail.com",
            phone: "+34 692747052",
            location: "Valencia, España",
            website: "jaimedigitalstudio.com",
            socials: [
                {
                    name: "LinkedIn",
                    url: "https://linkedin.com/in/jaimedigitalstudio",
                    icon: "linkedin"
                },
                {
                    name: "GitHub",
                    url: "https://github.com/jaivial",
                    icon: "github"
                },
                {
                    name: "Instagram",
                    url: "https://instagram.com/jaimedigitalstudio",
                    icon: "instagram"
                }
            ]
        },
        experience: [
            {
                position: "Desarrollador Full-Stack",
                company: "GRSCUP",
                location: "Valencia, España",
                period: "2026",
                description: "Plataforma integral para el campeonato de powerlifting GRS Cup (grscup.com y backoffice.grscup.com) construida con React/Preact, TypeScript, Three.js + física Rapier 3D, ASP.NET Core 8, SignalR y MySQL.",
                achievements: [
                    "Frontend público cinematográfico 3D con trofeo scroll-driven, medallas físicas Rapier, retransmisión en directo y chat SignalR",
                    "Sistema de entradas gratuitas con QR móvil para 1.200 plazas en 3 sesiones, aforo en vivo y lista de espera automática",
                    "Motor gamificado con GRS Fantasy (alineaciones de 5 atletas) y La Porra en directo (1,9 M de monedas virtuales)",
                    "Backoffice operativo con KPIs en vivo, búsqueda Cmd+K, lector QR en puerta, horarios versionados con detección de conflictos y auditoría de 24 meses"
                ]
            },
            {
                position: "Developer",
                company: "Hero Budget App",
                location: "Valencia, España",
                period: "Marzo 2025 - Octubre 2025",
                description: "Aplicación móvil completa de gestión de finanzas personales desarrollada con React Native y TypeScript. Arquitectura offline-first con sincronización en tiempo real entre múltiples dispositivos, backend en Go con microservicios en VPS.",
                achievements: [
                    "Soporte multiidioma completo con más de 20 idiomas incluyendo i18next",
                    "Arquitectura offline-first con sincronización delta-sync en tiempo real",
                    "Autenticación social con Google y Apple Sign-In usando OAuth 2.0",
                    "Backend en Go con arquitectura de microservicios desplegada en VPS",
                    "Sistema completo de gestión de ingresos, gastos, facturas recurrentes y metas de ahorro"
                ]
            },
            {
                position: "Frontend React Developer",
                company: "Knowmad Mood",
                location: "Remoto",
                period: "3 meses en 2025",
                description: "Desarrollo frontend con React, implementando buenas prácticas y escalabilidad de código.",
                achievements: [
                    "Construcción de componentes reutilizables",
                    "Testing con Jest y React Testing Library",
                    "Implementación de flujos de datos reactivos con RxJS",
                    "Optimización de rendimiento en aplicaciones web"
                ]
            },
            {
                position: "Desarrollador Full-Stack",
                company: "Tour to Valencia",
                location: "Valencia, España",
                period: "2025",
                description: "Desarrollo de plataforma de turismo local con enfoque en experiencias personalizadas y reservas online.",
                achievements: [
                    "Gestor de reservas dinámico para tours",
                    "Generador de páginas para tours de forma dinámica",
                    "Conexión a IA por OpenRouter para traducción de páginas",
                    "Pasarela de pago PayPal integrada con cuenta del cliente",
                    "Sistema de emails para confirmación de reservas"
                ]
            },
            {
                position: "Desarrollador Web",
                company: "Centro Neuro Expresión",
                location: "Valencia, España",
                period: "2025",
                description: "Desarrollo de sitio web informativo para centro de psicopedagogía con formulario de contacto integrado.",
                achievements: [
                    "Página informativa sobre servicios de psicopedagogía",
                    "Secciones detalladas sobre especialidades del centro",
                    "Formulario de contacto integrado con email",
                    "Diseño totalmente responsive adaptado a todos los dispositivos"
                ]
            },
            {
                position: "Desarrollador Web",
                company: "Guillermo Fernández Nutrición",
                location: "Valencia, España",
                period: "2023",
                description: "Desarrollo de sitio web profesional para nutricionista con formulario de consulta y blog de contenido nutricional.",
                achievements: [
                    "Diseño responsive adaptado a móviles y tablets",
                    "Formulario de consulta integrado con email",
                    "Blog con categorías de contenido nutricional",
                    "Optimización para motores de búsqueda"
                ]
            },
            {
                position: "Desarrollador Full-Stack & Especialista SEO",
                company: "Alquería Villacarmen",
                location: "Valencia, España",
                period: "2022 - Actualidad",
                description: "Desarrollo web, SEO técnico y estrategia de contenido para Alquería Villa Carmen, el restaurante y salón de eventos que hoy funciona sobre la nueva plataforma Preact + Go. Optimización continua de rastreo, datos estructurados y páginas clave.",
                achievements: [
                    "2.453 clics orgánicos, 26,4 M de impresiones y 9,3 % de CTR en Google Search Console (3 meses)",
                    "414 páginas indexadas, 55 rutas de exploración válidas, 54 páginas HTTPS y 8 fragmentos de productos",
                    "Consultas locales destacadas: «villa carmen catarroja» (346 clics) y «alquería villa carmen» (334 clics)",
                    "Sistema de reservas online, carta digital dinámica y panel de administración personalizado",
                    "Fotografía gastronómica y contenido visual generado con IA (MenuStudio AI) para cartas y campañas"
                ]
            }
        ],
        education: [
            {
                degree: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma",
                institution: "Florida Universitaria",
                location: "Valencia, España",
                period: "2022-2024",
                description: "Formación en desarrollo de aplicaciones multiplataforma, adquiriendo conocimientos de programación, bases de datos, interfaces y desarrollo móvil.",
                achievements: [
                    "Desarrollo de aplicaciones móviles con React Native y Android Studio",
                    "Gestión de bases de datos relacionales (MySQL) y no relacionales (MongoDB)",
                    "Programación orientada a objetos con Java y C#",
                    "Control de versiones con Git y comandos Bash"
                ]
            }
        ],
        skills: {
            technical: [
                { name: "React", level: 90 },
                { name: "SEO", level: 92 },
                { name: "Google Search Console", level: 90 },
                { name: "AI Image Generation", level: 85 },
                { name: "JavaScript", level: 95 },
                { name: "TypeScript", level: 80 },
                { name: "Next.js", level: 85 },
                { name: "Remix", level: 80 },
                { name: "Astro", level: 90 },
                { name: "Tailwind CSS", level: 95 },
                { name: "HTML/CSS", level: 95 },
                { name: "MongoDB", level: 85 },
                { name: "MySQL", level: 80 },
                { name: "PostgreSQL", level: 75 },
                { name: "PHP", level: 70 },
                { name: "Node.js", level: 80 },
                { name: "Git", level: 85 },
                { name: "React Native", level: 75 },
                { name: "Java", level: 70 },
                { name: "Go", level: 60 },
            ],
            languages: [
                { name: "Español", level: "Nativo" },
                { name: "Inglés", level: "Fluido (C1)" }
            ],
            soft: [
                "Resolución de problemas",
                "Colaboración en equipo",
                "Gestión de proyectos",
                "Comunicación con clientes",
                "Gestión del tiempo",
                "Adaptabilidad",
                "Creatividad"
            ]
        },
        projects: [
            {
                title: "GRSCUP (Frontend y Backoffice)",
                description: "Plataforma integral para el campeonato de powerlifting GRS Cup que une grscup.com (coreografía 3D, medallas físicas Rapier, directo con chat SignalR, entradas QR, horarios .ics, GRS Fantasy y La Porra) y backoffice.grscup.com (dashboard ejecutivo, búsqueda Cmd+K, escáner QR de puerta, horarios versionados con detección de conflictos, estudio de retransmisión y auditoría de 24 meses).",
                technologies: ["React 18", "Preact", "TypeScript", "Three.js", "ASP.NET Core 8", "SignalR", "MySQL", "Tailwind CSS", "Stripe", "OpenLifter"],
                link: "https://grscup.com",
                thumbnail: GrscupThumb
            },
            {
                title: "evo-weai",
                description: "API REST de WhatsApp en Rust, compatible con Evolution API: el protocolo de WhatsApp Web (Noise, Signal, vinculación por QR o código, LID) en un único binario con SQLite cifrado, y eventos por webhooks, WebSocket, RabbitMQ, SQS, NATS, Kafka y Pusher. Sustituyó en producción a un fork de Evolution API basado en Baileys sin cambiar sus clientes.",
                technologies: ["Rust", "Tokio", "Axum", "SQLite", "WhatsApp Web", "Signal Protocol", "WebSocket", "Webhooks"],
                link: "https://github.com/jaivial/evo-weai",
                thumbnail: EvoWeaiThumb
            },
            {
                title: "qaspec",
                description: "CLI en Rust de un unico binario para tests end-to-end agenticos: declaras objetivos y expectativas como un checklist de QA y un agente maneja un navegador real revisando pantalla, consola, red y estado. Pensado tambien para agentes de codigo (AGENTS.md, salida JSON/ndjson, codigos de salida claros).",
                technologies: ["Rust", "Chromium", "CDP", "CLI", "E2E Testing", "AI Agents", "ndjson"],
                link: "https://github.com/jaivial/qaspec",
                thumbnail: QaspecThumb
            },
            {
                title: "mini-tui",
                description: "Terminal UI bonita para mini-swe-agent construida con OpenTUI (React + Bun): prompt bar multilinea estilo Claude Code, command palette, una tarjeta limpia por paso de bash, sesiones guardadas en SQLite con /resume, proveedores BYOK con /connect y renderizado real de markdown en la respuesta final - el harness del agente corre completamente intacto.",
                technologies: ["TypeScript", "React 19", "OpenTUI", "Bun", "SQLite", "Python", "mini-swe-agent", "litellm", "TUI"],
                link: "https://github.com/jaivial/mini-tui",
                thumbnail: MiniTuiThumb
            },
            {
                title: "Hero Budget",
                description: "Aplicación móvil completa de gestión de finanzas personales con arquitectura offline-first, sincronización en tiempo real, soporte multiidioma (más de 20 idiomas) y funcionalidades completas para rastrear ingresos, gastos, facturas y metas de ahorro.",
                technologies: ["React Native", "TypeScript", "Go", "SQLite", "OAuth 2.0", "Jest", "Detox", "RESTful API", "VPS", "Nginx"],
                link: "https://herobudgetapp.jaimedigitalstudio.com",
                thumbnail: HeroBudget
            },
            {
                title: "Frases Marcos Alcón",
                description: "Aplicación web interactiva construida con Go que muestra una colección de frases y poemas de Marcos Alcón en un elegante formato de libro con animaciones de paso de página.",
                technologies: ["Go", "HTML", "Javascript", "CSS", "StPageFlip", "Responsive Design"],
                link: "https://frasesmarcosalcon.com",
                thumbnail: FrasesMarcosAlcon
            },
            {
                title: "Tour To Valencia",
                description: "Aplicación web moderna y multilingüe construida con Remix y React para descubrir, explorar y reservar tours y experiencias en Valencia, España.",
                technologies: ["React", "Remix", "TypeScript", "Tailwind CSS", "MongoDB", "PayPal", "Stripe", "Responsive Design"],
                link: "https://www.tourtovalencia.com",
                thumbnail: TourToValencia
            },
            {
                title: "Todo List",
                description: "Aplicación completa de gestión de tareas desarrollada con Next.js 15, TypeScript, Tailwind CSS 4 y PostgreSQL con autenticación de usuarios, gestión de tareas con sistema de arrastrar y soltar, y soporte multilingüe.",
                technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Responsive Design"],
                link: "https://todolist.jaimedigitalstudio.com/",
                thumbnail: TodoList
            },
            {
                title: "Guillermo Fernandez Nutrición",
                description: "Página web para anunciar los servicios de consulta nutricional y aumentar la captación de clientes con diseño responsivo adaptable a tamaños de escritorio, tablet y móviles.",
                technologies: ["Javascript", "CSS", "Astro", "Express.js", "Responsive Design"],
                link: "https://guillermofernandeznutricion.es/",
                thumbnail: GuillermoFernandezNutricion
            },
            {
                title: "Alqueria Villa Carmen",
                description: "Creación de página web para promocionar Alqueria Villa Carmen, un restaurante y salón de eventos, mostrando los Menús del Día, de Fin de Semana y la carta de vinos, además de permitir reservas online.",
                technologies: ["PHP", "HTML", "Javascript", "CSS", "MySQL", "Responsive Design"],
                link: "https://alqueriavillacarmen.com/",
                thumbnail: AlqueriaVillaCarmen
            },
            {
                title: "Cat Store",
                description: "Aplicación web para una tienda online de gatos desarrollada con PHP, MySQL, HTML, CSS y JavaScript con sistema de autenticación, persistencia de sesión mediante cookies y diseño adaptable a dispositivos móviles.",
                technologies: ["HTML", "Javascript", "CSS", "PHP", "MySQL", "Responsive Design"],
                link: "https://catstore.jaimedigitalstudio.com",
                thumbnail: CatStore
            }
        ],
        certifications: [
            {
                name: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma",
                issuer: "Florida Universitaria",
                timespan: "2022 - 2024",
                url: "https://www.floridauniversitaria.es/"
            }
        ]
    },
    de: {
        personal: {
            name: "Jaime Digital Studio",
            title: "Full-Stack-Entwickler & SEO-Spezialist",
            summary: "Leidenschaftlicher Full-Stack-Entwickler mit umfangreicher Erfahrung in modernen Webtechnologien. Spezialisiert auf die Entwicklung interaktiver und leistungsstarker Anwendungen mit React, Next.js und Astro. Starker Fokus auf Benutzererfahrung und sauberen, wartbaren Code.",
            email: "jaimevillalcon@hotmail.com",
            phone: "+34 692747052",
            location: "Valencia, Spanien",
            website: "jaimedigitalstudio.com",
            socials: [
                {
                    name: "LinkedIn",
                    url: "https://linkedin.com/in/jaimedigitalstudio",
                    icon: "linkedin"
                },
                {
                    name: "GitHub",
                    url: "https://github.com/jaivial",
                    icon: "github"
                },
                {
                    name: "Instagram",
                    url: "https://instagram.com/jaimedigitalstudio",
                    icon: "instagram"
                }
            ]
        },
        experience: [
            {
                position: "Full-Stack Entwickler",
                company: "GRSCUP",
                location: "Valencia, Spanien",
                period: "2026",
                description: "Ganzheitliche Wettkampf-Plattform für die Powerlifting-Meisterschaft GRS Cup (grscup.com & backoffice.grscup.com), entwickelt mit React/Preact, TypeScript, Three.js + Rapier-3D-Physik, ASP.NET Core 8, SignalR und MySQL.",
                achievements: [
                    "Filmisches 3D-Frontend mit scroll-gesteuerter Kristalltrophäe, Rapier-Physikmedaillen, Livestream und SignalR-Echtzeit-Chat",
                    "Kostenloses mobiles QR-Ticketsystem für 1.200 Plätze in 3 Sessions mit Live-Auslastung und automatischer Warteliste",
                    "Live-Gamification-Engine mit GRS-Fantasy-Teams (5 Athleten) und La-Porra-Märkten (1,9 Mio. virtuelle Münzen)",
                    "Operatives Backoffice mit Live-KPIs, Cmd+K-Suche, QR-Einlassscanner, versionierten Zeitplänen mit Konflikterkennung und 24-Monats-Audit"
                ]
            },
            {
                position: "Entwickler",
                company: "Hero Budget App",
                location: "Valencia, Spanien",
                period: "März 2025 - Oktober 2025",
                description: "Vollständige mobile Anwendung zur Verwaltung persönlicher Finanzen, entwickelt mit React Native und TypeScript. Offline-First-Architektur mit Echtzeit-Synchronisation über mehrere Geräte, Go-Backend mit Microservices auf VPS.",
                achievements: [
                    "Vollständige mehrsprachige Unterstützung mit über 20 Sprachen einschließlich i18next",
                    "Offline-First-Architektur mit Echtzeit-Delta-Sync-Synchronisation",
                    "Soziale Authentifizierung mit Google und Apple Sign-In unter Verwendung von OAuth 2.0",
                    "Go-Backend mit Microservices-Architektur auf VPS bereitgestellt",
                    "Vollständiges System zur Verwaltung von Einnahmen, Ausgaben, wiederkehrenden Rechnungen und Sparzielen"
                ]
            },
            {
                position: "Frontend React Entwickler",
                company: "Knowmad Mood",
                location: "Remote",
                period: "3 Monate im Jahr 2025",
                description: "Frontend-Entwicklung mit React, Implementierung bewährter Praktiken und Code-Skalierbarkeit.",
                achievements: [
                    "Erstellung wiederverwendbarer Komponenten",
                    "Testing mit Jest und React Testing Library",
                    "Implementierung reaktiver Datenflüsse mit RxJS",
                    "Leistungsoptimierung in Webanwendungen"
                ]
            },
            {
                position: "Full-Stack Entwickler",
                company: "Tour to Valencia",
                location: "Valencia, Spanien",
                period: "2025",
                description: "Entwicklung einer lokalen Tourismusplattform mit Fokus auf personalisierte Erlebnisse und Online-Buchungen.",
                achievements: [
                    "Dynamischer Buchungsmanager für Touren",
                    "Dynamischer Tour-Seitengenerator",
                    "KI-Verbindung über OpenRouter für Seitenübersetzung",
                    "PayPal-Zahlungsgateway in Kundenkonto integriert",
                    "E-Mail-System für Buchungsbestätigungen"
                ]
            },
            {
                position: "Webentwickler",
                company: "Centro Neuro Expresión",
                location: "Valencia, Spanien",
                period: "2025",
                description: "Entwicklung einer Informationswebsite für ein Psychopädagogik-Zentrum mit integriertem Kontaktformular.",
                achievements: [
                    "Informationsseite über Psychopädagogik-Dienstleistungen",
                    "Detaillierte Abschnitte über Zentrumspezialisierungen",
                    "Kontaktformular mit E-Mail-Integration",
                    "Vollständig responsives Design für alle Geräte"
                ]
            },
            {
                position: "Webentwickler",
                company: "Guillermo Fernández Ernährung",
                location: "Valencia, Spanien",
                period: "2023",
                description: "Entwicklung einer professionellen Website für Ernährungsberater mit Beratungsformular und Ernährungsinhalts-Blog.",
                achievements: [
                    "Responsives Design für Mobilgeräte und Tablets",
                    "Beratungsformular mit E-Mail-Integration",
                    "Blog mit Kategorien für Ernährungsinhalte",
                    "Suchmaschinenoptimierung"
                ]
            },
            {
                position: "Full-Stack-Entwickler & SEO-Spezialist",
                company: "Alquería Villacarmen",
                location: "Valencia, Spanien",
                period: "2022 - Heute",
                description: "Webentwicklung, technisches SEO und Content-Strategie für Alquería Villa Carmen, das Restaurant und Eventlocation heute auf der neuen Preact-+-Go-Plattform. Laufende Optimierung von Crawlability, strukturierten Daten und wichtigen Landingpages.",
                achievements: [
                    "2.453 organische Klicks, 26,4 Mio. Impressionen und 9,3 % CTR in der Google Search Console (3 Monate)",
                    "414 indexierte Seiten, 55 gültige Breadcrumbs, 54 HTTPS-Seiten und 8 Produkt-Snippets",
                    "Top-lokale Suchanfragen: „villa carmen catarroja“ (346 Klicks) und „alqueria villa carmen“ (334 Klicks)",
                    "Online-Buchungssystem, dynamische Speisekarte und benutzerdefiniertes Administrationspanel",
                    "KI-generierte Food-Fotografie und visuelle Inhalte mit MenuStudio AI für Speisekarten und Kampagnen"
                ]
            }
        ],
        education: [
            {
                degree: "Höhere Berufsbildung in Multiplattform-Anwendungsentwicklung",
                institution: "Florida Universitaria",
                location: "Valencia, Spanien",
                period: "2022-2024",
                description: "Spezialisierung auf die Entwicklung von Anwendungen für mehrere Plattformen mit Schwerpunkt auf Web- und Mobile-Technologien.",
                achievements: [
                    "Durchschnittsnote: 8.5/10",
                    "Abschlussprojekt mit Auszeichnung bewertet",
                    "Spezialisierung auf React und Node.js"
                ]
            }
        ],
        skills: {
            technical: [
                { name: "React", level: 95 },
                { name: "SEO", level: 92 },
                { name: "Google Search Console", level: 90 },
                { name: "AI Image Generation", level: 85 },
                { name: "JavaScript", level: 90 },
                { name: "TypeScript", level: 85 },
                { name: "Next.js", level: 90 },
                { name: "Astro", level: 88 },
                { name: "Node.js", level: 85 },
                { name: "Express.js", level: 80 },
                { name: "MongoDB", level: 75 },
                { name: "PostgreSQL", level: 70 },
                { name: "Git", level: 85 },
                { name: "Docker", level: 70 },
                { name: "Tailwind CSS", level: 90 },
                { name: "HTML5", level: 95 },
                { name: "CSS3", level: 90 },
                { name: "PHP", level: 75 },
                { name: "MySQL", level: 75 }
            ],
            languages: [
                { name: "Spanisch", level: "Muttersprache" },
                { name: "Englisch", level: "Fließend (C1)" },
                { name: "Deutsch", level: "Grundkenntnisse (A2)" }
            ],
            soft: [
                "Problemlösung",
                "Teamarbeit",
                "Effektive Kommunikation",
                "Anpassungsfähigkeit",
                "Kontinuierliches Lernen",
                "Kritisches Denken",
                "Projektmanagement",
                "Kundenorientierung"
            ]
        },
        projects: [
            {
                title: "GRSCUP (Frontend & Backoffice)",
                description: "Ganzheitliche Powerlifting-Meisterschaftsplattform aus grscup.com (3D-Scroll-Choreografie, Rapier-Physikmedaillen, Livestream mit SignalR-Chat, kostenlose QR-Tickets, .ics-Zeitpläne, GRS Fantasy & La Porra) und backoffice.grscup.com (Executive-KPIs, Cmd+K-Suche, QR-Einlassscanner, Konfliktprüfung bei Zeitplänen, Broadcast-Studio, auditierte Spielabrechnung und 24-Monats-Audit).",
                technologies: ["React 18", "Preact", "TypeScript", "Three.js", "ASP.NET Core 8", "SignalR", "MySQL", "Tailwind CSS", "Stripe", "OpenLifter"],
                link: "https://grscup.com",
                thumbnail: GrscupThumb
            },
            {
                title: "evo-weai",
                description: "WhatsApp-REST-API in Rust, kompatibel mit Evolution API: das WhatsApp-Web-Protokoll (Noise, Signal, Verknüpfung per QR oder Code, LID) in einer einzigen Binärdatei mit verschlüsseltem SQLite, und Events über Webhooks, WebSocket, RabbitMQ, SQS, NATS, Kafka und Pusher. Ersetzte in Produktion einen Baileys-basierten Evolution-API-Fork, ohne die Clients zu ändern.",
                technologies: ["Rust", "Tokio", "Axum", "SQLite", "WhatsApp Web", "Signal Protocol", "WebSocket", "Webhooks"],
                link: "https://github.com/jaivial/evo-weai",
                thumbnail: EvoWeaiThumb
            },
            {
                title: "qaspec",
                description: "Ein Rust-CLI als einzelne Binaerdatei fuer agentische End-to-End-Tests: Ziele und Erwartungen wie eine QA-Checkliste deklarieren, ein Agent steuert einen echten Browser und prueft Bildschirm, Konsole, Netzwerk und Zustand. Auch fuer Coding-Agenten gebaut (AGENTS.md, JSON/ndjson-Ausgabe, klare Exit-Codes).",
                technologies: ["Rust", "Chromium", "CDP", "CLI", "E2E Testing", "AI Agents", "ndjson"],
                link: "https://github.com/jaivial/qaspec",
                thumbnail: QaspecThumb
            },
            {
                title: "mini-tui",
                description: "Schone Terminal-UI fur mini-swe-agent, gebaut mit OpenTUI (React + Bun): mehrzeilige Prompt-Leiste im Claude-Code-Stil, Command-Palette, eine saubere Karte pro Bash-Schritt, SQLite-Sitzungen mit /resume, BYOK-Provider mit /connect und echtes Markdown-Rendering fur Antworten - der Agent-Harness bleibt vollstandig unverandert.",
                technologies: ["TypeScript", "React 19", "OpenTUI", "Bun", "SQLite", "Python", "mini-swe-agent", "litellm", "TUI"],
                link: "https://github.com/jaivial/mini-tui",
                thumbnail: MiniTuiThumb
            },
            {
                title: "Hero Budget",
                description: "Vollständige mobile Anwendung zur Verwaltung persönlicher Finanzen mit Offline-First-Architektur, Echtzeit-Synchronisation, mehrsprachiger Unterstützung (über 20 Sprachen) und umfassenden Funktionen zur Verfolgung von Einnahmen, Ausgaben, Rechnungen und Sparzielen.",
                technologies: ["React Native", "TypeScript", "Go", "SQLite", "OAuth 2.0", "Jest", "Detox", "RESTful API", "VPS", "Nginx"],
                link: "https://herobudgetapp.jaimedigitalstudio.com",
                thumbnail: HeroBudget
            },
            {
                title: "Marcos Alcón Frases",
                description: "Digitales Buchprojekt mit interaktiven Seiten und responsivem Design.",
                technologies: ["Go", "HTML", "Javascript", "CSS", "StPageFlip", "Responsive Design"],
                link: "https://frasesmarcosalcon.com",
                thumbnail: FrasesMarcosAlcon
            },
            {
                title: "Tour To Valencia",
                description: "Tourismusplattform mit Zahlungsintegration und Buchungssystem.",
                technologies: ["React", "Remix", "TypeScript", "Tailwind CSS", "MongoDB", "PayPal", "Stripe", "Responsive Design"],
                link: "https://www.tourtovalencia.com",
                thumbnail: TourToValencia
            },
            {
                title: "Todo List",
                description: "Aufgabenverwaltungsanwendung mit Benutzerauthentifizierung und Datenbank.",
                technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Responsive Design"],
                link: "https://todolist.jaimedigitalstudio.com/",
                thumbnail: TodoList
            },
            {
                title: "Guillermo Fernandez Ernährung",
                description: "Informative Website für Ernährungsberatung mit Kontaktformular.",
                technologies: ["Javascript", "CSS", "Astro", "Express.js", "Responsive Design"],
                link: "https://guillermofernandeznutricion.es/",
                thumbnail: GuillermoFernandezNutricion
            },
            {
                title: "Alqueria Villa Carmen",
                description: "Website für ein ländliches Tourismusunternehmen mit Buchungssystem.",
                technologies: ["PHP", "HTML", "Javascript", "CSS", "MySQL", "Responsive Design"],
                link: "https://alqueriavillacarmen.com/",
                thumbnail: AlqueriaVillaCarmen
            },
            {
                title: "Cat Store",
                description: "E-Commerce-Plattform für Katzenprodukte mit Warenkorb und Zahlungssystem.",
                technologies: ["HTML", "Javascript", "CSS", "PHP", "MySQL", "Responsive Design"],
                link: "https://catstore.jaimedigitalstudio.com",
                thumbnail: CatStore
            }
        ],
        certifications: [
            {
                name: "Höhere Berufsbildung in Multiplattform-Anwendungsentwicklung",
                issuer: "Florida Universitaria",
                timespan: "2022 - 2024",
                url: "https://www.floridauniversitaria.es/"
            }
        ]
    }
};

export default cvData; 