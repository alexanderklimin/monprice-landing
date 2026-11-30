export const LANGS = ['es', 'pt', 'de', 'en'];
export const T = {
  es: {
    htmlLang: 'es-MX', title: 'MonPrice — ¿Cuánto valen tus cartas?',
    h1: '¿Cuánto valen tus cartas Pokémon?',
    sub: 'Escanéalas con la cámara y ve su precio real en segundos.',
    bullets: ['Escaneo instantáneo con la cámara', 'Precios reales de TCGplayer y Cardmarket', 'Sigue el valor de tu colección', 'Pokémon, Magic, One Piece y más'],
    rating: (v, n) => `${String(v).replace('.', ',')} en App Store · +${n} reseñas`,
    cta: 'Descargar gratis', free: 'Gratis en App Store y Google Play',
  },
  pt: {
    htmlLang: 'pt-BR', title: 'MonPrice — Quanto valem suas cartas?',
    h1: 'Quanto valem suas cartas Pokémon?',
    sub: 'Escaneie com a câmera e veja o preço real em segundos.',
    bullets: ['Escaneamento instantâneo com a câmera', 'Preços reais do TCGplayer e Cardmarket', 'Acompanhe o valor da sua coleção', 'Pokémon, Magic, One Piece e mais'],
    rating: (v, n) => `${String(v).replace('.', ',')} na App Store · +${n} avaliações`,
    cta: 'Baixar grátis', free: 'Grátis na App Store e no Google Play',
  },
  de: {
    htmlLang: 'de', title: 'MonPrice — Was sind deine Karten wert?',
    h1: 'Was sind deine Pokémon-Karten wert?',
    sub: 'Scanne sie mit der Kamera und sieh in Sekunden den echten Preis.',
    bullets: ['Sofort-Scan mit der Kamera', 'Echte Preise von TCGplayer und Cardmarket', 'Verfolge den Wert deiner Sammlung', 'Pokémon, Magic, One Piece und mehr'],
    rating: (v, n) => `${String(v).replace('.', ',')} im App Store · ${n}+ Bewertungen`,
    cta: 'Kostenlos laden', free: 'Kostenlos im App Store und bei Google Play',
  },
  en: {
    htmlLang: 'en', title: 'MonPrice — What are your cards worth?',
    h1: 'What are your Pokémon cards worth?',
    sub: 'Scan them with your camera and see the real price in seconds.',
    bullets: ['Instant camera scan', 'Real prices from TCGplayer and Cardmarket', 'Track your collection value', 'Pokémon, Magic, One Piece and more'],
    rating: (v, n) => `${v} on the App Store · ${n}+ ratings`,
    cta: 'Download free', free: 'Free on the App Store and Google Play',
  },
};
