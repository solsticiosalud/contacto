const WHATSAPP_NUMBER = '5493412734872';
const WHATSAPP_MESSAGE =
  'Hola María Victoria, quisiera realizar una consulta. ¿Podrías brindarme más información?';

export const CONTACT_INFO = {
  name: 'María Victoria Girard',
  professionsHero: 'Médica Generalista | Puericultora',
  professionsFull: 'Médica Generalista y Puericultora',
  whatsappDisplay: '+54 9 3412 73-4872',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  instagramHandle: '@solsticio.salud',
  instagramUrl: 'https://www.instagram.com/solsticio.salud?fqnt=dGhhOHFxbGV3cWRr',
} as const;
