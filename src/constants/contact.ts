const WHATSAPP_ONLINE_NUMBER = '5493412734872';
const WHATSAPP_ONLINE_MESSAGE =
  'Hola Victoria, quisiera realizar una consulta online. ¿Podrías brindarme más información?';

const WHATSAPP_PRESENCIAL_NUMBER = '5493417190620';
const WHATSAPP_PRESENCIAL_MESSAGE =
  'Hola, quisiera consultar por turnos presenciales con la Dra. Victoria Girard en Espacio Boulevard.';

export const CONTACT_INFO = {
  name: 'Victoria Girard',
  professionsHero: 'Médica Generalista | Puericultora',
  professionsFull: 'Médica Generalista y Puericultora',
  whatsappDisplay: '3412 73-4872',
  whatsappUrl: `https://wa.me/${WHATSAPP_ONLINE_NUMBER}?text=${encodeURIComponent(WHATSAPP_ONLINE_MESSAGE)}`,
  presencial: {
    clinic: 'Rosario Consultorios Espacio Boulevard',
    address: 'Blvd. Seguí 1365, Rosario, Santa Fe',
    phoneDisplay: '341 719-0620',
    phoneHref: 'tel:+543417190620',
    whatsappUrl: `https://wa.me/${WHATSAPP_PRESENCIAL_NUMBER}?text=${encodeURIComponent(WHATSAPP_PRESENCIAL_MESSAGE)}`,
  },
  instagramHandle: '@solsticio.salud',
  instagramUrl: 'https://www.instagram.com/solsticio.salud?fqnt=dGhhOHFxbGV3cWRr',
} as const;
