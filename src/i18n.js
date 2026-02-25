import i18next from 'i18next'
import I18NextVue from 'i18next-vue'
import LanguageDetector from 'i18next-browser-languagedetector'

const es = {
  translation: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      services: 'Servicios',
      contact: 'Contacto',
      toggle_lang: 'Cambiar idioma',
      toggle_theme: 'Cambiar tema'
    },
    hero: {
      eyebrow: 'Protocolo · Ceremonial · Eventos',
      tagline: 'Especialista en ceremonial, relaciones públicas y organización de eventos — públicos, privados y empresariales.',
      pills: ['Sector Público', 'Sector Privado', 'Hotelería', 'Capacitaciones']
    },
    about: {
      title: 'Sobre mí',
      bio: 'Técnico en Dirección de Protocolo, Organización de Eventos y Relaciones Públicas.',
      bio_em: 'Más de una década asesorando instituciones, empresas y particulares.',
      creds: [
        {
          institution: 'Universidad Empresarial Siglo XXI',
          text: 'Técnico en Dirección de Protocolo, Organización de Eventos y RR.PP.'
        },
        {
          institution: 'Universidad Católica de Cuyo',
          text: 'Diplomado en Logística, Imagen y Ceremonial.'
        },
        {
          institution: 'Especialidades',
          text: 'Ceremonial · Relaciones Públicas · Organización de Eventos'
        }
      ]
    },
    services: {
      title: 'Servicios',
      list: [
        {
          num: '01',
          title: 'Actos & Ceremonias Públicas',
          desc: 'Asesoramiento y coordinación de ceremonias oficiales, actos protocolarios, conferencias gubernamentales y presentaciones institucionales.',
          tags: ['Sector Público', 'Protocolo']
        },
        {
          num: '02',
          title: 'Eventos Privados & Empresariales',
          desc: 'Planificación integral de bodas, eventos corporativos, lanzamientos, ferias comerciales y reuniones de networking.',
          tags: ['Sector Privado', 'Logística']
        },
        {
          num: '03',
          title: 'Hotelería & Gastronomía',
          desc: 'Capacitación en atención al cliente, montaje de mesas, vajillas, vestimenta y protocolo para recepcionistas y camareros.',
          tags: ['Talleres', 'RR.PP.']
        },
        {
          num: '04',
          title: 'Capacitaciones Educativas',
          desc: 'Charlas y talleres sobre actos escolares, símbolos patrios, redacción protocolar y comunicación efectiva.',
          tags: ['Instituciones', 'Formación']
        },
        {
          num: '05',
          title: 'Asesoramiento Personalizado',
          desc: 'Consultoría a medida para hoteles, restaurantes, empresas e instituciones que buscan elevar su imagen protocolar.',
          tags: ['Consultoría', 'Imagen']
        },
        {
          num: '✦',
          title: '¿Tenés un evento especial?',
          desc: 'Cada evento es único. Consultá sin compromiso y diseñamos juntos la propuesta ideal.',
          special: true,
          cta: 'Escribime'
        }
      ]
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Hablemos.',
      desc: 'Estoy disponible para nuevos proyectos y consultas.'
    },
    home: {
      definitions: {
        ceremonial: {
          title: 'El Arte de las Formas',
          desc: 'Conjunto de formalidades y rituales que rigen los actos públicos y solemnes. Da el marco estético y simbólico.',
          note: 'La puesta en escena del respeto.'
        },
        protocolo: {
          title: 'El Orden de la Norma',
          desc: 'Normativa que determina el orden de jerarquías y precedencias en actos oficiales y privados.',
          note: 'La regla que facilita la convivencia.'
        }
      }
    }
  }
}

const en = {
  translation: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
      toggle_lang: 'Change language',
      toggle_theme: 'Change theme'
    },
    hero: {
      eyebrow: 'Protocol · Ceremonial · Events',
      tagline: 'Specialist in ceremonial, public relations, and event organization — public, private, and corporate.',
      pills: ['Public Sector', 'Private Sector', 'Hospitality', 'Training']
    },
    about: {
      title: 'About me',
      bio: 'Technician in Protocol Direction, Event Organization, and Public Relations.',
      bio_em: 'More than a decade advising institutions, companies, and individuals.',
      creds: [
        {
          institution: 'Siglo XXI University',
          text: 'Technician in Protocol Direction, Event Organization, and PR.'
        },
        {
          institution: 'Catholic University of Cuyo',
          text: 'Diploma in Logistics, Image, and Ceremonial.'
        },
        {
          institution: 'Specialties',
          text: 'Ceremonial · Public Relations · Event Organization'
        }
      ]
    },
    services: {
      title: 'Services',
      list: [
        {
          num: '01',
          title: 'Public Acts & Ceremonies',
          desc: 'Advice and coordination of official ceremonies, protocol acts, government conferences, and institutional presentations.',
          tags: ['Public Sector', 'Protocol']
        },
        {
          num: '02',
          title: 'Private & Corporate Events',
          desc: 'Comprehensive planning of weddings, corporate events, launches, trade fairs, and networking meetings.',
          tags: ['Private Sector', 'Logistics']
        },
        {
          num: '03',
          title: 'Hospitality & Gastronomy',
          desc: 'Training in customer service, table setting, dinnerware, attire, and protocol for receptionists and servers.',
          tags: ['Workshops', 'PR']
        },
        {
          num: '04',
          title: 'Educational Training',
          desc: 'Talks and workshops on school acts, national symbols, protocol writing, and effective communication.',
          tags: ['Institutions', 'Training']
        },
        {
          num: '05',
          title: 'Personalized Advice',
          desc: 'Tailor-made consultancy for hotels, restaurants, companies, and institutions seeking to elevate their protocol image.',
          tags: ['Consultancy', 'Image']
        },
        {
          num: '✦',
          title: 'Have a special event?',
          desc: 'Each event is unique. Consult without obligation and we will design the ideal proposal together.',
          special: true,
          cta: 'Write me'
        }
      ]
    },
    contact: {
      title: 'Contact',
      subtitle: "Let's talk.",
      desc: 'I am available for new projects and inquiries.'
    },
    home: {
      definitions: {
        ceremonial: {
          title: 'The Art of Forms',
          desc: 'Set of formalities and rituals that govern public and solemn acts. It provides the aesthetic and symbolic framework.',
          note: 'The staging of respect.'
        },
        protocolo: {
          title: 'The Order of the Norm',
          desc: 'Regulations that determine the order of hierarchies and precedences in official and private acts.',
          note: 'The rule that facilitates coexistence.'
        }
      }
    }
  }
}

i18next
  .use(LanguageDetector)
  .init({
    debug: false,
    fallbackLng: 'es',
    resources: {
      es,
      en
    }
  })

export default function (app) {
  app.use(I18NextVue, { i18next })
  return app
}
