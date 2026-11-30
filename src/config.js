/* ============================================
   CONFIGURACION DEL SITIO - NEXO SOFTWARE SPA
   Edita estos valores para personalizar la web
   ============================================ */

export const SITE_CONFIG = {
  companyName: 'Nexo Software',
  tagline: 'Desarrollo de Software a Medida',
  slogan: 'Conecto tu negocio con la tecnología que necesita',
  logoPath: '/nexo-logo.png',
};

export const SEO_CONFIG = {
  language: 'es-CL',
  locale: 'es_CL',
  countryCode: 'CL',
  siteUrl: 'https://nexosoftware.cl',
  defaultTitle: 'Nexo Software SPA | Software a medida hecho en Chile',
  defaultDescription:
    'Estudio independiente de desarrollo a medida en Quillota. Plataformas SaaS, sistemas POS, aplicaciones móviles y landings de conversión.',
  ogImagePath: '/nexo-logo.png',
  themeColor: '#F7F7F4',
};

export const CONTACT_INFO = {
  phone: '+56 9 8196 4119',
  phoneClean: '56981964119',
  whatsapp: '56981964119',
  whatsappMessage: 'Hola, me gustaría consultar sobre el desarrollo de un proyecto de software.',
  email: 'contacto@nexosoftware.cl',
  address: 'Quillota, Chile',
  city: 'Quillota',
  region: 'Región de Valparaíso',
  schedule: 'Siempre disponible',
};

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/company/nexo-software-spa/',
  github: 'https://github.com/tomasvergaraj',
  instagram: 'https://www.instagram.com/tomasvergar4/',
};

export const getWhatsAppLink = (message) => {
  const msg = encodeURIComponent(message || CONTACT_INFO.whatsappMessage);
  return `https://wa.me/${CONTACT_INFO.whatsapp}?text=${msg}`;
};

export const getPhoneLink = () => `tel:${CONTACT_INFO.phoneClean}`;

export const getEmailLink = (subject, body) => {
  const params = [];

  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);

  const query = params.join('&');
  return `mailto:${CONTACT_INFO.email}${query ? `?${query}` : ''}`;
};

export const PRODUCT_ACTIONS = {
  'hambuscador': [
    {
      label: 'Visitar Hambuscador',
      url: 'https://hambuscador.cl',
      kind: 'external',
      newTab: true,
    },
  ],
  'nexo-fitness': [
    {
      label: 'Acceder a Nexo Fitness',
      url: 'https://nexofitness.cl',
      kind: 'external',
      newTab: true,
    },
  ],
  'nexo-pos': [
    {
      label: 'Contactar por WhatsApp',
      url: getWhatsAppLink('Hola, me interesa conocer Nexo POS.'),
      kind: 'whatsapp',
      newTab: true,
    },
    {
      label: 'Contactar por correo',
      url: getEmailLink(
        'Consulta sobre Nexo POS',
        'Hola, me interesa conocer Nexo POS.',
      ),
      kind: 'email',
      newTab: false,
    },
  ],
  'nexo-factura': [
    {
      label: 'Contactar por WhatsApp',
      url: getWhatsAppLink('Hola, me interesa conocer Nexo Factura.'),
      kind: 'whatsapp',
      newTab: true,
    },
    {
      label: 'Contactar por correo',
      url: getEmailLink(
        'Consulta sobre Nexo Factura',
        'Hola, me interesa conocer Nexo Factura.',
      ),
      kind: 'email',
      newTab: false,
    },
  ],
  'nexocotiza': [
    {
      label: 'Visitar NexoCotiza',
      url: 'https://cotiza.nexosoftware.cl',
      kind: 'external',
      newTab: true,
    },
  ],
  'nexo-transcriptor': [
    {
      label: 'Visitar Nexo Transcriptor',
      url: 'https://transcribe.nexosoftware.cl',
      kind: 'external',
      newTab: true,
    },
  ],
  'bugueno-hormigones': [
    {
      label: 'Visitar sitio',
      url: 'https://buguenohormigones.cl/',
      kind: 'external',
      newTab: true,
    },
  ],
  'fertomart-landing': [
    {
      label: 'Visitar sitio',
      url: 'https://fertomart.cl/',
      kind: 'external',
      newTab: true,
    },
  ],
};
