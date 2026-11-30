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

// Variant B (brand style of monprice.app). Numbers are the main site's own claims (user confirmed 2026-11-30).
// Reviews are real App Store reviews shown on monprice.app; non-English versions are translations and are labeled as such.
export const TB = {
  es: {
    pill: 'La mejor app para escanear cartas', h1: '¿Cuánto valen tus cartas Pokémon?', tag: 'Escanea. Mira el precio. Colecciona.',
    sub: 'Apunta la cámara a cualquier carta y ve su valor de mercado al instante: TCGplayer, Cardmarket y eBay.',
    reviews: '+46.000 reseñas', stats: [['2.500.000+', 'descargas'], ['93.000', 'cartas en la base'], ['4,9 ★', 'calificación media'], ['3', 'juegos: Pokémon, One Piece, Magic']],
    revTitle: 'Lo que dicen los coleccionistas', translated: 'Reseña traducida del inglés',
    r: ['La más rápida escaneando cartas Pokémon viejas de la docena de apps que probé. Genial para coleccionistas.',
        'Súper rápida, fácil de usar y útil para valorar mi colección.',
        '¡Increíble! Muchos idiomas y escaneo rápido. Creo que es el mejor escáner de cartas.'],
    free: 'Gratis · App Store y Google Play',
  },
  pt: {
    pill: 'O melhor app para escanear cartas', h1: 'Quanto valem suas cartas Pokémon?', tag: 'Escaneie. Veja o preço. Colecione.',
    sub: 'Aponte a câmera para qualquer carta e veja o valor de mercado na hora: TCGplayer, Cardmarket e eBay.',
    reviews: '+46.000 avaliações', stats: [['2.500.000+', 'downloads'], ['93.000', 'cartas na base'], ['4,9 ★', 'nota média'], ['3', 'jogos: Pokémon, One Piece, Magic']],
    revTitle: 'O que dizem os colecionadores', translated: 'Avaliação traduzida do inglês',
    r: ['O mais rápido para escanear cartas Pokémon antigas entre os vários apps que testei. Ótimo para colecionadores.',
        'Super rápido, fácil de usar e útil para avaliar minha coleção.',
        'Incrível! Vários idiomas e escaneamento rápido. Acho que é o melhor scanner de cartas.'],
    free: 'Grátis · App Store e Google Play',
  },
  de: {
    pill: 'Der beste Karten-Scanner', h1: 'Was sind deine Pokémon-Karten wert?', tag: 'Scannen. Preis sehen. Sammeln.',
    sub: 'Halte die Kamera auf eine Karte und sieh sofort den Marktwert: TCGplayer, Cardmarket und eBay.',
    reviews: '46.000+ Bewertungen', stats: [['2.500.000+', 'Downloads'], ['93.000', 'Karten in der Datenbank'], ['4,9 ★', 'Durchschnitt'], ['3', 'Spiele: Pokémon, One Piece, Magic']],
    revTitle: 'Das sagen Sammler', translated: 'Aus dem Englischen übersetzt',
    r: ['Der schnellste Scanner für alte Pokémon-Karten von einem Dutzend Apps, die ich getestet habe. Super für Sammler.',
        'Superschnell, einfach und hilfreich, um meine Sammlung zu bewerten.',
        'Großartig! Viele Sprachen und schneller Scan. Für mich der beste Karten-Scanner.'],
    free: 'Kostenlos · App Store und Google Play',
  },
  en: {
    pill: 'The best TCG card scanner', h1: 'What are your Pokémon cards worth?', tag: 'Scan. Price. Collect.',
    sub: 'Point your camera at any card and see its market value instantly: TCGplayer, Cardmarket and eBay.',
    reviews: '46,000+ reviews', stats: [['2,500,000+', 'downloads'], ['93,000', 'cards in database'], ['4.9 ★', 'average rating'], ['3', 'games: Pokémon, One Piece, Magic']],
    revTitle: 'What collectors say', translated: '',
    r: ['Fastest at scanning old Pokemon cards out of the dozen apps I tried. Great app for collectors',
        'Super quick, easy to use, and helpful for valuing my collection',
        'This is amazing!!!! Many language supported and fast scan of the cards. I think is the best card scanner by far.'],
    free: 'Free · App Store and Google Play',
  },
};
export const REVIEWERS = [['Jen K', '/media/b/r1.webp'], ['TheMarlstar', '/media/b/r3.webp'], ['Jt Oquendo', '/media/b/r5.webp']];
