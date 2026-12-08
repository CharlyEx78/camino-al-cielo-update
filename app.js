/* ==========================================================================
   Herrera's Designs — Interactive Boutique Storefront Logic
   ========================================================================== */

const WHATSAPP_NUMBER = '573166275130';
const STORAGE_KEY = 'herreras_designs_cart_v2';

const formatCOP = (amount) =>
  '$' + Number(amount).toLocaleString('es-CO');

const WA_ICON_SVG = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
`;

/* ==========================================================================
   Catalog Data — 100% Real Studio Photos & Videos from ImagenesWEB
   ========================================================================== */
const SHIRTS = [
  {
    id: 'playera-fatima',
    name: 'Playera Virgen de Fátima',
    badge: 'Marfil · Perlas en Cuello',
    subtitle: 'Marfil con perlas aplicadas a mano',
    price: 90000,
    variantLabel: 'Talla disponible',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    description:
      'Diseño original de la Virgen de Fátima sobre algodón marfil suave con delicadas perlas cosidas a mano alrededor del cuello y destellos sobre las rosas.',
    highlights: [
      'Algodón peinado suave en tono marfil natural',
      'Perlas nacaradas aplicadas una por una en cuello y corona',
      'Ilustración devocional con destellos y caligrafía artesanal',
      'Disponible en tallas S, M y L · Envío a toda Colombia'
    ],
    images: [
      'assets/images/image-Doblada-Rosario-VFatima-WEB.jpg',
      'assets/images/image-Abierta-Rosario-VFatima-WEB.jpg',
      'assets/images/image-Combo-Rosario-VFatima-VMariaCerca-WEB.jpg'
    ],
    videos: [
      {
        src: 'assets/videos/detalles-perlas.mp4',
        poster: 'assets/videos/detalles-perlas-poster.jpg',
        label: 'Video perlas cuello'
      },
      {
        src: 'assets/videos/detalles-brillo.mp4',
        poster: 'assets/videos/detalles-brillo-poster.jpg',
        label: 'Video brillo macro'
      }
    ]
  },
  {
    id: 'playera-sfamilia',
    name: 'Playera Sagrada Familia',
    badge: 'Blanca · Destellos de Cristal',
    subtitle: 'Blanca clásica con pedrería sutil',
    price: 90000,
    variantLabel: 'Talla disponible',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    description:
      'Playera blanca clásica de corte cómodo con ilustración artística de la Sagrada Familia en el pecho, iluminada con cristales y destellos aplicados a mano.',
    highlights: [
      'Tela blanca de algodón suave y fresco',
      'Cristales aplicados a mano alrededor del halo y la caligrafía',
      'Estampado de alta definición estilo acuarela devocional',
      'Disponible en tallas S, M y L · Lista para regalar'
    ],
    images: [
      'assets/images/image-Doblada-SFamilia-WEB.jpg',
      'assets/images/image-Doblada-SFamilia-Detalle-WEB.jpg',
      'assets/images/image-Doblada-SFamiliaLejos-WEB.jpg'
    ],
    videos: []
  },
  {
    id: 'playera-vmaria-ovalo',
    name: 'Playera Virgen María Floral',
    badge: 'Blanca · Óvalo Floral',
    subtitle: 'Blanca con óvalo de rosas y cristales',
    price: 90000,
    variantLabel: 'Talla disponible',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    description:
      'Playera blanca de silueta elegante con óvalo floral de rosas blancas, la oración "Dios te Salve Reina y Madre de Misericordia" y destellos en tono turquesa.',
    highlights: [
      'Algodón blanco clásico con excelente caída',
      'Óvalo floral ilustrado con cristales turquesa y perlas',
      'Caligrafía fina "Dios te Salve Reina y Madre de Misericordia"',
      'Disponible en tallas S, M y L'
    ],
    images: [
      'assets/images/image-Doblada-VMariaAng1-WEB.jpg',
      'assets/images/Combo_Virgen_Maria_Madera_2-WEB.jpg',
      'assets/images/image-Doblada-RosarioElasticoAzul-VMaria-WEB.jpg'
    ],
    videos: []
  },
  {
    id: 'playera-vmaria-marfil',
    name: 'Playera Virgen María Marfil',
    badge: 'Marfil · Corona 12 Estrellas',
    subtitle: 'Marfil orgánica con corona de pedrería',
    price: 90000,
    variantLabel: 'Talla disponible',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    description:
      'Edición en algodón tono marfil con la Virgen María en manto azul, rosas blancas y corona de doce estrellas en pedrería dorada aplicada a mano.',
    highlights: [
      'Tono marfil cálido de estilo boutique',
      'Corona de 12 estrellas con pedrería dorada y detalles celestes',
      'Corte favorecedor y cuello acanalado premium',
      'Disponible en tallas S, M y L'
    ],
    images: [
      'assets/images/image-Doblada-VMaria-WEB.jpg',
      'assets/images/image-VMaria-Detalle-WEB.jpg',
      'assets/images/image-Abierto-RosarioElasticoCafe-VMaria-WEB.jpg'
    ],
    videos: []
  }
];

const ROSARIES = [
  {
    id: 'rosario-perlas-corazones',
    name: 'Rosario Perlas & Corazones Rojos',
    category: 'largo',
    badge: '58 cm · Rosario Largo',
    subtitle: '58 cm · Perlas blancas, corazones rojos y cruz dorada',
    price: 95000,
    description:
      'Rosario largo artesanal elaborado con perlas blancas nacaradas, cuentas en forma de corazón rojo rubí, centro devocional y crucifijo en baño dorado.',
    highlights: [
      'Longitud aproximada: 58 cm',
      'Perlas blancas suaves combinadas con corazones rojos',
      'Medalla central y cruz en tono dorado clásico'
    ],
    images: [
      'assets/images/image-RosarioLibro-WEB.jpg',
      'assets/images/image-Doblada-Rosario-VFatima-WEB.jpg',
      'assets/images/image-Abierta-Rosario-VFatima-WEB.jpg'
    ]
  },
  {
    id: 'rosario-turquesa-oro',
    name: 'Rosario Largo Turquesa & Oro',
    category: 'largo',
    badge: '58 cm · Rosario Largo',
    subtitle: '58 cm · Cuentas turquesa luminoso, medalla y cruz',
    price: 95000,
    description:
      'Rosario largo tejido cuenta por cuenta en tono turquesa cristalino con separadores dorados, medalla devocional plateada y crucifijo labrado.',
    highlights: [
      'Longitud aproximada: 58 cm',
      'Cuentas turquesa facetadas de gran luminosidad',
      'Medalla devocional y crucifijo metálico detallado'
    ],
    images: [
      'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamilia-WEB.jpg',
      'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamiliaAng1-WEB.jpg',
      'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamiliaAng2-WEB.jpg'
    ]
  },
  {
    id: 'rosario-pastel-medalla',
    name: 'Rosario Pastel Multicolor & Plata',
    category: 'largo',
    badge: '58 cm · Rosario Largo',
    subtitle: '58 cm · Madera crema, acentos pastel y Medalla Milagrosa',
    price: 95000,
    description:
      'Rosario largo de 58 cm en cuentas tono madera crema natural con delicados acentos pastel (menta, rosa, lila y turquesa), Medalla Milagrosa y cruz de San Benito.',
    highlights: [
      'Longitud aproximada: 58 cm',
      'Cuentas naturales combinadas con tonos pastel suaves',
      'Centro Medalla Milagrosa y cruz plateada de San Benito'
    ],
    images: [
      'assets/images/image-Combo-Rosario-VFatima-VMariaCerca-WEB.jpg',
      'assets/images/image-Combo-Rosario-VFatima-VMaria-Ang1-WEB.jpg',
      'assets/images/image-Combo-Rosario-VFatima-VMaria-Ang2-WEB.jpg'
    ]
  },
  {
    id: 'rosario-rubi-rosas',
    name: 'Rosario Cristal Rubí & Rosas',
    category: 'largo',
    badge: '55 cm · Cristal & San Benito',
    subtitle: '55 cm · Cristal rojo rubí, rosas rosadas y San Benito',
    price: 90000,
    description:
      'Rosario de 55 cm en cristal facetado rojo rubí profundo con cuentas talladas en forma de rosa, medallas de San Benito y crucifijo plateado.',
    highlights: [
      'Longitud aproximada: 55 cm',
      'Cristal facetado rojo intenso con cuentas de rosa',
      'Medalla protectora de San Benito y crucifijo plateado'
    ],
    images: ['assets/images/image-Manor-Rosario-Rosas-WEB.jpg']
  },
  {
    id: 'rosario-estrellas-rosa',
    name: 'Rosario Rosa Pastel & Estrellas',
    category: 'mediano',
    badge: '52 cm · Rosario Mediano',
    subtitle: '52 cm · Cuentas rosa palo con estrellitas pastel',
    price: 85000,
    description:
      'Delicado rosario artesanal de 52 cm en cuentas tono rosa pastel nacarado, detalles de estrellas multicolor suaves, medalla ovalada y crucifijo plateado.',
    highlights: [
      'Longitud aproximada: 52 cm',
      'Diseño ligero y femenino en rosa pastel con estrellas',
      'Ideal para primera comunión o regalo especial'
    ],
    images: ['assets/images/image-Mano-Rosario-Estrellas-WEB.jpg']
  },
  {
    id: 'rosario-elastico-azul',
    name: 'Rosario Elástico Azul Rey',
    category: 'mediano',
    badge: 'Mediano · Elástico Artesanal',
    subtitle: 'Cuentas azul rey vibrante con cruz metálica labrada',
    price: 85000,
    description:
      'Rosario elástico práctico y elegante en cuentas azul rey luminoso con acentos celestes, ideal para llevar siempre contigo o complementar la playera Virgen María.',
    highlights: [
      'Diseño elástico cómodo y resistente',
      'Cuentas en azul rey con separadores plateados',
      'Cruz metálica labrada de acabado fino'
    ],
    images: ['assets/images/image-Doblada-RosarioElasticoAzul-VMaria-WEB.jpg']
  },
  {
    id: 'set-madera-natural',
    name: 'Set Rosario + Denario Madera',
    category: 'set',
    badge: '56 cm + 18 cm · Set Dúo',
    subtitle: 'Rosario 56 cm + Pulsera Denario 18 cm en madera café',
    price: 100000,
    description:
      'Dúo artesanal completo compuesto por rosario de 56 cm y pulsera denario de 18 cm en cuentas de madera natural café con cruces talladas de madera oscura.',
    highlights: [
      'Incluye Rosario (56 cm) + Denario de muñeca (18 cm)',
      'Madera natural café liviana y atemporal',
      'Cruces de madera oscura de estilo clásico unisex'
    ],
    images: [
      'assets/images/Combo_Virgen_Maria_Madera_2-WEB.jpg',
      'assets/images/image-Abierto-RosarioElasticoCafe-VMaria-WEB.jpg'
    ]
  },
  {
    id: 'denario-individual',
    name: 'Denario Artesanal de Muñeca',
    category: 'set',
    badge: '18 cm · Pulsera Denario',
    subtitle: '18 cm · Cuentas artesanales con dije de cruz (Elige tono)',
    price: 40000,
    variantLabel: 'Tono del denario (18 cm)',
    variants: ['Rosa Pastel', 'Amarillo Solar', 'Madera Natural'],
    defaultVariant: 'Rosa Pastel',
    description:
      'Denario de muñeca de 18 cm tejido a mano con dije de cruz. Perfecto como detalle devocional diario o complemento para tu playera favorita.',
    highlights: [
      'Medida cómoda de muñeca: 18 cm',
      'Disponible en Rosa Pastel, Amarillo Solar o Madera Natural',
      'Excelente opción para recordatorios y regalos'
    ],
    images: [
      'assets/images/Coleccion_Completa_Estudio_2-WEB.jpg',
      'assets/images/Combo_Virgen_Maria_Madera_2-WEB.jpg'
    ]
  }
];

const COMBOS = [
  {
    id: 'combo-fatima-pastel',
    name: 'Combo Virgen de Fátima + Rosario Pastel',
    eyebrow: 'Set Completo Herrera\'s Designs',
    oldPrice: 225000,
    price: 200000,
    savings: 25000,
    variantLabel: 'Talla de la playera',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    includes: [
      'Playera Virgen de Fátima con perlas ($90.000)',
      'Rosario Pastel Multicolor 58 cm ($95.000)',
      'Denario artesanal de muñeca 18 cm ($40.000)'
    ],
    image: 'assets/images/image-Combo-Rosario-VFatima-VMaria-Ang1-WEB.jpg',
    gallery: [
      'assets/images/image-Combo-Rosario-VFatima-VMaria-Ang1-WEB.jpg',
      'assets/images/image-Combo-Rosario-VFatima-VMariaCerca-WEB.jpg',
      'assets/images/image-Combo-Rosario-VFatima-VMaria-Ang2-WEB.jpg'
    ]
  },
  {
    id: 'combo-vmaria-madera',
    name: 'Combo Virgen María + Set Madera Natural',
    eyebrow: 'Set Completo Herrera\'s Designs',
    oldPrice: 190000,
    price: 170000,
    savings: 20000,
    variantLabel: 'Talla de la playera',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    includes: [
      'Playera Virgen María Óvalo Floral ($90.000)',
      'Rosario Madera Natural 56 cm + Denario 18 cm ($100.000)',
      'Empaque de estudio listo para obsequio'
    ],
    image: 'assets/images/Combo_Virgen_Maria_Madera_2-WEB.jpg',
    gallery: [
      'assets/images/Combo_Virgen_Maria_Madera_2-WEB.jpg',
      'assets/images/image-Abierto-RosarioElasticoCafe-VMaria-WEB.jpg'
    ]
  },
  {
    id: 'combo-duo-turquesa',
    name: 'Combo Dúo Playeras + Rosario Turquesa',
    eyebrow: 'Ahorro Máximo · 3 Piezas',
    oldPrice: 275000,
    price: 245000,
    savings: 30000,
    variantLabel: 'Talla del dúo (puedes combinar en WhatsApp)',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    includes: [
      'Playera Virgen María Óvalo Floral ($90.000)',
      'Playera Sagrada Familia con cristales ($90.000)',
      'Rosario Largo Turquesa & Oro 58 cm ($95.000)'
    ],
    image: 'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamilia-WEB.jpg',
    gallery: [
      'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamilia-WEB.jpg',
      'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamiliaAng1-WEB.jpg',
      'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamiliaAng2-WEB.jpg'
    ]
  },
  {
    id: 'combo-fatima-perlas',
    name: 'Combo Virgen de Fátima + Rosario Perlas',
    eyebrow: 'Favorito de Regalo · Perlas & Oro',
    oldPrice: 185000,
    price: 165000,
    savings: 20000,
    variantLabel: 'Talla de la playera',
    variants: ['S', 'M', 'L'],
    defaultVariant: 'M',
    includes: [
      'Playera Virgen de Fátima marfil con perlas ($90.000)',
      'Rosario Perlas Blancas & Corazones Rojos 58 cm ($95.000)',
      'Combinación armónica de perlas en prenda y rosario'
    ],
    image: 'assets/images/image-Abierta-Rosario-VFatima-WEB.jpg',
    gallery: [
      'assets/images/image-Abierta-Rosario-VFatima-WEB.jpg',
      'assets/images/image-Doblada-Rosario-VFatima-WEB.jpg',
      'assets/images/image-RosarioLibro-WEB.jpg'
    ]
  }
];

/* Complete 21-photo Lookbook ensuring every single Drive photo is featured */
const LOOKBOOK_PHOTOS = [
  {
    src: 'assets/images/Coleccion_Completa_Estudio_2-WEB.jpg',
    caption: 'Colección Completa de Estudio — Playeras devocionales, rosarios y denarios',
    layout: 'tall'
  },
  {
    src: 'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamilia-WEB.jpg',
    caption: 'Dúo Virgen María & Sagrada Familia con Rosario Largo Turquesa',
    layout: 'wide'
  },
  {
    src: 'assets/images/image-RosarioLibro-WEB.jpg',
    caption: 'Rosario Perlas Blancas & Corazones Rojos con cruz dorada',
    layout: ''
  },
  {
    src: 'assets/images/image-VMaria-Detalle-WEB.jpg',
    caption: 'Macro pedrería — Corona de 12 estrellas en Virgen María Marfil',
    layout: ''
  },
  {
    src: 'assets/images/image-Doblada-SFamilia-Detalle-WEB.jpg',
    caption: 'Macro cristales — Sagrada Familia con destellos artesanales',
    layout: ''
  },
  {
    src: 'assets/images/image-Combo-Rosario-VFatima-VMariaCerca-WEB.jpg',
    caption: 'Detalle de perlas en cuello Virgen de Fátima y Rosario Pastel Multicolor',
    layout: 'tall'
  },
  {
    src: 'assets/images/image-Manor-Rosario-Rosas-WEB.jpg',
    caption: 'Rosario Cristal Rubí con rosas talladas y medalla de San Benito',
    layout: ''
  },
  {
    src: 'assets/images/image-Mano-Rosario-Estrellas-WEB.jpg',
    caption: 'Rosario Rosa Pastel con cuentas de estrellas suaves',
    layout: ''
  },
  {
    src: 'assets/images/Combo_Virgen_Maria_Madera_2-WEB.jpg',
    caption: 'Combo Virgen María Óvalo Floral + Set Madera Natural',
    layout: ''
  },
  {
    src: 'assets/images/image-Abierta-Rosario-VFatima-WEB.jpg',
    caption: 'Vista completa Playera Virgen de Fátima Marfil + Rosario Perlas',
    layout: ''
  },
  {
    src: 'assets/images/image-Doblada-Rosario-VFatima-WEB.jpg',
    caption: 'Playera Virgen de Fátima doblada con perlas en cuello y rosario',
    layout: ''
  },
  {
    src: 'assets/images/image-Abierto-RosarioElasticoCafe-VMaria-WEB.jpg',
    caption: 'Vista completa Playera Virgen María Marfil + Rosario Madera Café',
    layout: ''
  },
  {
    src: 'assets/images/image-Doblada-RosarioElasticoAzul-VMaria-WEB.jpg',
    caption: 'Playera Virgen María Óvalo Floral + Rosario Elástico Azul Rey',
    layout: ''
  },
  {
    src: 'assets/images/image-Doblada-VMaria-WEB.jpg',
    caption: 'Playera Virgen María Marfil — Vista de estudio',
    layout: ''
  },
  {
    src: 'assets/images/image-Doblada-VMariaAng1-WEB.jpg',
    caption: 'Playera Virgen María Óvalo Floral Blanca — Ángulo editorial',
    layout: ''
  },
  {
    src: 'assets/images/image-Doblada-SFamilia-WEB.jpg',
    caption: 'Playera Sagrada Familia Blanca — Ángulo de estudio',
    layout: ''
  },
  {
    src: 'assets/images/image-Doblada-SFamiliaLejos-WEB.jpg',
    caption: 'Playera Sagrada Familia — Presentación doblada clásica',
    layout: ''
  },
  {
    src: 'assets/images/image-Combo-Rosario-VFatima-VMaria-Ang1-WEB.jpg',
    caption: 'Set Virgen de Fátima y Virgen María con Rosario Pastel — Ángulo 1',
    layout: ''
  },
  {
    src: 'assets/images/image-Combo-Rosario-VFatima-VMaria-Ang2-WEB.jpg',
    caption: 'Set Virgen de Fátima y Virgen María con Rosario Pastel — Ángulo 2',
    layout: ''
  },
  {
    src: 'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamiliaAng1-WEB.jpg',
    caption: 'Combo Turquesa & Dúo Playeras — Ángulo diagonal',
    layout: ''
  },
  {
    src: 'assets/images/image-Dobladas-RosarioTurqueda-VMaria-SFamiliaAng2-WEB.jpg',
    caption: 'Combo Turquesa & Dúo Playeras — Vista superior',
    layout: ''
  }
];

/* ==========================================================================
   App State
   ========================================================================== */
const state = {
  selectedVariants: {},
  rosaryFilter: 'all',
  lookbookExpanded: false,
  cart: loadCart(),
  lightboxItems: [],
  lightboxIndex: 0
};

SHIRTS.forEach((s) => {
  state.selectedVariants[s.id] = s.defaultVariant;
});
ROSARIES.forEach((r) => {
  if (r.defaultVariant) state.selectedVariants[r.id] = r.defaultVariant;
});
COMBOS.forEach((c) => {
  state.selectedVariants[c.id] = c.defaultVariant;
});

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // ignore storage errors
  }
}

/* ==========================================================================
   Toast Helper
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2900);
}

/* ==========================================================================
   WhatsApp Helper
   ========================================================================== */
function openWhatsApp(text) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

/* ==========================================================================
   Render Section 01: Playeras
   ========================================================================== */
function renderShirts() {
  const grid = document.getElementById('shirtsGrid');
  if (!grid) return;

  grid.innerHTML = SHIRTS.map((item) => {
    const selectedSize = state.selectedVariants[item.id] || 'M';
    const hasVideos = item.videos && item.videos.length > 0;

    return `
      <article class="product-card" data-product-id="${item.id}">
        <div class="product-media">
          <img
            src="${item.images[0]}"
            alt="${item.name} — ${item.subtitle}"
            class="product-media-img"
           
            data-open-quickview="shirt:${item.id}"
          />
          <span class="product-badge">${item.badge}</span>
          ${
            hasVideos
              ? `<button
                   type="button"
                   class="product-video-chip"
                   data-open-video="${item.videos[0].src}"
                   data-video-title="${item.name} — Perlas y cristales en movimiento"
                   aria-label="Ver video real de ${item.name}"
                   title="Ver video real de detalles"
                 >
                   <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                     <polygon points="6 4 20 12 6 20 6 4"/>
                   </svg>
                 </button>`
              : ''
          }
          <button type="button" class="product-zoom-btn" data-open-quickview="shirt:${item.id}">
            Ver detalles ↗
          </button>
        </div>

        <div class="product-thumbs" aria-label="Vistas de ${item.name}">
          ${item.images
            .map(
              (src, idx) => `
            <button
              type="button"
              class="product-thumb-btn ${idx === 0 ? 'active' : ''}"
              data-swap-img="${src}"
              aria-label="Vista ${idx + 1} de ${item.name}"
            >
              <img src="${src}" alt="" />
            </button>`
            )
            .join('')}
          ${
            hasVideos
              ? `<button
                   type="button"
                   class="product-thumb-btn product-thumb-btn--video"
                   data-open-video="${item.videos[0].src}"
                   data-video-title="${item.name} — Detalles artesanales en video"
                   aria-label="Reproducir video de ${item.name}"
                   title="Ver video de detalles"
                 >▶</button>`
              : ''
          }
        </div>

        <div class="product-body">
          <span class="product-subtitle">${item.subtitle}</span>
          <h3 class="product-title">${item.name}</h3>
          <p class="product-desc">${item.description}</p>

          <div class="product-price-row">
            <span class="product-price">${formatCOP(item.price)} <small>COP</small></span>
            <span class="product-meta-note">Envío nacional</span>
          </div>

          <div class="variant-group">
            <span class="variant-label">${item.variantLabel}</span>
            <div class="variant-options" role="group" aria-label="Elegir talla para ${item.name}">
              ${item.variants
                .map(
                  (size) => `
                <button
                  type="button"
                  class="variant-btn ${selectedSize === size ? 'active' : ''}"
                  data-select-variant="${item.id}:${size}"
                >${size}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="product-actions">
            <button type="button" class="btn-add-card" data-add-item="shirt:${item.id}">
              Agregar al Pedido
            </button>
            <button
              type="button"
              class="btn-wa-icon"
              data-wa-item="shirt:${item.id}"
              aria-label="Consultar ${item.name} por WhatsApp"
              title="Pedir por WhatsApp"
            >
              ${WA_ICON_SVG}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   Render Section 02: Rosarios & Denarios
   ========================================================================== */
function renderRosaries() {
  const grid = document.getElementById('rosariesGrid');
  if (!grid) return;

  const filtered =
    state.rosaryFilter === 'all'
      ? ROSARIES
      : ROSARIES.filter((r) => r.category === state.rosaryFilter);

  grid.innerHTML = filtered
    .map((item) => {
      const selectedTone = item.variants ? state.selectedVariants[item.id] : null;

      return `
        <article class="product-card" data-product-id="${item.id}">
          <div class="product-media">
            <img
              src="${item.images[0]}"
              alt="${item.name} — ${item.subtitle}"
              class="product-media-img"
             
              data-open-quickview="rosary:${item.id}"
            />
            <span class="product-badge">${item.badge}</span>
            <button type="button" class="product-zoom-btn" data-open-quickview="rosary:${item.id}">
              Ver detalles ↗
            </button>
          </div>

          ${
            item.images.length > 1
              ? `<div class="product-thumbs" aria-label="Vistas de ${item.name}">
                  ${item.images
                    .map(
                      (src, idx) => `
                    <button
                      type="button"
                      class="product-thumb-btn ${idx === 0 ? 'active' : ''}"
                      data-swap-img="${src}"
                      aria-label="Vista ${idx + 1} de ${item.name}"
                    >
                      <img src="${src}" alt="" />
                    </button>`
                    )
                    .join('')}
                 </div>`
              : ''
          }

          <div class="product-body">
            <span class="product-subtitle">${item.subtitle}</span>
            <h3 class="product-title">${item.name}</h3>
            <p class="product-desc">${item.description}</p>

            <div class="product-price-row">
              <span class="product-price">${formatCOP(item.price)} <small>COP</small></span>
              <span class="product-meta-note">Hecho a mano</span>
            </div>

            ${
              item.variants
                ? `<div class="variant-group">
                     <span class="variant-label">${item.variantLabel}</span>
                     <div class="variant-options">
                       ${item.variants
                         .map(
                           (tone) => `
                         <button
                           type="button"
                           class="variant-btn ${selectedTone === tone ? 'active' : ''}"
                           data-select-variant="${item.id}:${tone}"
                         >${tone}</button>`
                         )
                         .join('')}
                     </div>
                   </div>`
                : ''
            }

            <div class="product-actions">
              <button type="button" class="btn-add-card" data-add-item="rosary:${item.id}">
                Agregar al Pedido
              </button>
              <button
                type="button"
                class="btn-wa-icon"
                data-wa-item="rosary:${item.id}"
                aria-label="Consultar ${item.name} por WhatsApp"
                title="Pedir por WhatsApp"
              >
                ${WA_ICON_SVG}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Render Section 03: Combos con Descuento
   ========================================================================== */
function renderCombos() {
  const grid = document.getElementById('combosGrid');
  if (!grid) return;

  grid.innerHTML = COMBOS.map((combo) => {
    const selectedSize = state.selectedVariants[combo.id] || 'M';

    return `
      <article class="combo-card" data-product-id="${combo.id}">
        <div class="combo-media" data-open-quickview="combo:${combo.id}">
          <img src="${combo.image}" alt="${combo.name}" />
          <span class="combo-savings-badge">Ahorra ${formatCOP(combo.savings)} COP</span>
        </div>

        <div class="combo-body">
          <span class="combo-eyebrow">${combo.eyebrow}</span>
          <h3 class="combo-title">${combo.name}</h3>

          <ul class="combo-includes">
            ${combo.includes.map((line) => `<li>${line}</li>`).join('')}
          </ul>

          <div class="combo-pricing">
            <span class="combo-old-price">${formatCOP(combo.oldPrice)}</span>
            <span class="combo-new-price">${formatCOP(combo.price)} COP</span>
            <span class="combo-save-text">-${formatCOP(combo.savings)}</span>
          </div>

          <div class="variant-group">
            <span class="variant-label">${combo.variantLabel}</span>
            <div class="variant-options">
              ${combo.variants
                .map(
                  (size) => `
                <button
                  type="button"
                  class="variant-btn ${selectedSize === size ? 'active' : ''}"
                  data-select-variant="${combo.id}:${size}"
                >${size}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="combo-actions">
            <button type="button" class="btn-add-combo" data-add-item="combo:${combo.id}">
              Agregar Combo al Pedido
            </button>
            <button
              type="button"
              class="btn-wa-icon"
              data-wa-item="combo:${combo.id}"
              aria-label="Consultar ${combo.name} por WhatsApp"
              title="Pedir Combo por WhatsApp"
            >
              ${WA_ICON_SVG}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   Render Studio Lookbook Gallery (8 initial, expandable to all 21)
   ========================================================================== */
function renderLookbook() {
  const grid = document.getElementById('lookbookGrid');
  const toggleBtn = document.getElementById('toggleLookbookBtn');
  if (!grid) return;

  const visiblePhotos = state.lookbookExpanded
    ? LOOKBOOK_PHOTOS
    : LOOKBOOK_PHOTOS.slice(0, 8);

  grid.innerHTML = visiblePhotos
    .map((photo, index) => {
      const extraClass =
        !state.lookbookExpanded && photo.layout === 'tall'
          ? 'lookbook-item--tall'
          : !state.lookbookExpanded && photo.layout === 'wide'
            ? 'lookbook-item--wide'
            : '';

      return `
        <button
          type="button"
          class="lookbook-item ${extraClass}"
          data-lookbook-index="${index}"
          aria-label="Ampliar: ${photo.caption}"
        >
          <img src="${photo.src}" alt="${photo.caption}" />
          <span class="lookbook-caption">${photo.caption}</span>
        </button>
      `;
    })
    .join('');

  if (toggleBtn) {
    toggleBtn.textContent = state.lookbookExpanded
      ? 'Mostrar vista destacada (8 fotos)'
      : `Ver todas las ${LOOKBOOK_PHOTOS.length} fotografías de estudio`;
  }
}

/* ==========================================================================
   Cart Operations
   ========================================================================== */
function findCatalogItem(type, id) {
  if (type === 'shirt') return SHIRTS.find((i) => i.id === id);
  if (type === 'rosary') return ROSARIES.find((i) => i.id === id);
  if (type === 'combo') return COMBOS.find((i) => i.id === id);
  return null;
}

function addToCart(type, id, forcedVariant) {
  const item = findCatalogItem(type, id);
  if (!item) return;

  const variant =
    forcedVariant ||
    state.selectedVariants[id] ||
    (item.defaultVariant ? item.defaultVariant : null);

  const variantDisplay =
    type === 'shirt' || type === 'combo'
      ? `Talla ${variant || 'M'}`
      : variant
        ? `Tono: ${variant}`
        : 'Estándar artesanal';

  const cartKey = `${id}__${variantDisplay}`;
  const existing = state.cart.find((entry) => entry.key === cartKey);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key: cartKey,
      id: item.id,
      type,
      name: item.name,
      variant: variantDisplay,
      price: item.price,
      savings: item.savings || 0,
      image: item.image || item.images[0],
      qty: 1
    });
  }

  saveCart();
  renderCart();
  bumpCartBadge();
  showToast(`✓ Agregado: ${item.name} (${variantDisplay})`);
}

function updateCartQty(key, delta) {
  const entry = state.cart.find((c) => c.key === key);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    state.cart = state.cart.filter((c) => c.key !== key);
  }
  saveCart();
  renderCart();
}

function removeFromCart(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCart();
  renderCart();
}

function bumpCartBadge() {
  const badge = document.getElementById('cartCountBadge');
  if (!badge) return;
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 260);
}

function renderCart() {
  const badge = document.getElementById('cartCountBadge');
  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');
  const summaryRows = document.getElementById('cartSummaryRows');

  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (badge) badge.textContent = String(totalCount);

  if (!container || !footer || !summaryRows) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" style="margin:0 auto; color:var(--gold-500);" aria-hidden="true">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <h3>Tu pedido está vacío</h3>
        <p style="font-size:0.86rem;">Explora nuestras playeras artesanales, rosarios o combos con ahorro para armar tu pedido.</p>
      </div>
    `;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';

  container.innerHTML = state.cart
    .map(
      (entry) => `
      <div class="cart-item">
        <img src="${entry.image}" alt="${entry.name}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span class="cart-item-title">${entry.name}</span>
            <button type="button" class="cart-remove-btn" data-cart-remove="${entry.key}" aria-label="Eliminar ${entry.name}">
              Quitar
            </button>
          </div>
          <span class="cart-item-variant">${entry.variant}</span>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" data-cart-dec="${entry.key}" aria-label="Disminuir cantidad">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-cart-inc="${entry.key}" aria-label="Aumentar cantidad">+</button>
            </div>
            <span class="cart-item-price">${formatCOP(entry.price * entry.qty)} COP</span>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalSavings = state.cart.reduce((sum, item) => sum + (item.savings || 0) * item.qty, 0);

  summaryRows.innerHTML = `
    <div class="cart-summary-row">
      <span>Artículos seleccionados (${totalCount})</span>
      <span>${formatCOP(subtotal)} COP</span>
    </div>
    ${
      totalSavings > 0
        ? `<div class="cart-summary-row cart-summary-row--savings">
             <span>Ahorro en Combos</span>
             <span>−${formatCOP(totalSavings)} COP</span>
           </div>`
        : ''
    }
    <div class="cart-summary-row">
      <span>Envío nacional Colombia</span>
      <span>A coordinar por WhatsApp</span>
    </div>
    <div class="cart-summary-row cart-summary-row--total">
      <span>Total estimado</span>
      <span>${formatCOP(subtotal)} COP</span>
    </div>
  `;
}

function buildOrderText() {
  const name = (document.getElementById('customerName')?.value || '').trim();
  const city = (document.getElementById('customerCity')?.value || '').trim();
  const payment = document.getElementById('customerPayment')?.value || 'Nequi';

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalSavings = state.cart.reduce((sum, item) => sum + (item.savings || 0) * item.qty, 0);

  const lines = [
    `Hola Herrera's Designs, quiero confirmar el siguiente pedido:`,
    ''
  ];

  state.cart.forEach((entry, i) => {
    lines.push(
      `${i + 1}. ${entry.name} (${entry.variant}) x${entry.qty} — ${formatCOP(entry.price * entry.qty)} COP`
    );
  });

  lines.push('');
  lines.push(`Total estimado: ${formatCOP(subtotal)} COP`);
  if (totalSavings > 0) {
    lines.push(`Ahorro incluido por combos: ${formatCOP(totalSavings)} COP`);
  }
  lines.push(`Medio de pago preferido: ${payment}`);
  if (name) lines.push(`Nombre: ${name}`);
  if (city) lines.push(`Ciudad de envío: ${city}`);
  lines.push('');
  lines.push('Quedo atento(a) para confirmar disponibilidad y datos de envío.');

  return lines.join('\n');
}

/* ==========================================================================
   Cart Drawer Open / Close
   ========================================================================== */
function setCartOpen(isOpen) {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (!drawer || !backdrop) return;
  drawer.classList.toggle('open', isOpen);
  backdrop.classList.toggle('open', isOpen);
  drawer.setAttribute('aria-hidden', String(!isOpen));
  document.body.classList.toggle('no-scroll', isOpen);
}

/* ==========================================================================
   Quick-View Product Modal
   ========================================================================== */
function openQuickView(type, id) {
  const item = findCatalogItem(type, id);
  const overlay = document.getElementById('productModalOverlay');
  const content = document.getElementById('productModalContent');
  if (!item || !overlay || !content) return;

  const mediaList = [];
  const imgs = item.images || item.gallery || [item.image];
  imgs.forEach((src) => mediaList.push({ kind: 'image', src }));
  if (item.videos) {
    item.videos.forEach((v) => mediaList.push({ kind: 'video', src: v.src, poster: v.poster, label: v.label }));
  }

  let currentVariant = state.selectedVariants[id] || item.defaultVariant || null;

  const renderModalMedia = (idx) => {
    const m = mediaList[idx] || mediaList[0];
    const stage = content.querySelector('#modalStage');
    if (!stage) return;
    if (m.kind === 'video') {
      stage.innerHTML = `<video src="${m.src}" poster="${m.poster}" controls autoplay muted loop playsinline></video>`;
    } else {
      stage.innerHTML = `<img src="${m.src}" alt="${item.name}" />`;
    }
    content.querySelectorAll('.modal-thumb-row .product-thumb-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });
  };

  content.innerHTML = `
    <button type="button" class="close-icon-btn modal-close-float" id="closeQuickViewBtn" aria-label="Cerrar vista rápida">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>

    <div class="modal-gallery">
      <div class="modal-main-stage" id="modalStage"></div>
      <div class="modal-thumb-row">
        ${mediaList
          .map((m, idx) =>
            m.kind === 'video'
              ? `<button type="button" class="product-thumb-btn product-thumb-btn--video" data-modal-media="${idx}" title="${m.label}">▶</button>`
              : `<button type="button" class="product-thumb-btn ${idx === 0 ? 'active' : ''}" data-modal-media="${idx}"><img src="${m.src}" alt="" /></button>`
          )
          .join('')}
      </div>
    </div>

    <div class="modal-details">
      <span class="eyebrow" style="margin-bottom:6px;">${item.badge || item.eyebrow || "Herrera's Designs"}</span>
      <h2 class="product-title" id="modalProductTitle">${item.name}</h2>
      <div class="product-price">
        ${
          item.oldPrice
            ? `<span class="combo-old-price" style="margin-right:8px;">${formatCOP(item.oldPrice)}</span>`
            : ''
        }
        ${formatCOP(item.price)} <small>COP</small>
      </div>
      <p style="font-size:0.9rem; color:var(--ink-500); line-height:1.65;">
        ${item.description || 'Set armado de estudio con descuento directo en pesos colombianos.'}
      </p>

      <ul class="modal-highlights">
        ${(item.highlights || item.includes || []).map((h) => `<li>${h}</li>`).join('')}
      </ul>

      ${
        item.variants
          ? `<div class="variant-group">
               <span class="variant-label">${item.variantLabel}</span>
               <div class="variant-options" id="modalVariantOptions">
                 ${item.variants
                   .map(
                     (v) => `
                   <button type="button" class="variant-btn ${currentVariant === v ? 'active' : ''}" data-modal-variant="${v}">${v}</button>`
                   )
                   .join('')}
               </div>
             </div>`
          : ''
      }

      <div style="display:flex; flex-direction:column; gap:10px; margin-top:auto;">
        <button type="button" class="btn ${type === 'combo' ? 'btn-rust' : 'btn-primary'}" id="modalAddBtn" style="width:100%;">
          Agregar al Pedido · ${formatCOP(item.price)} COP
        </button>
        <button type="button" class="btn btn-secondary" id="modalWaBtn" style="width:100%;">
          Consultar disponibilidad por WhatsApp
        </button>
      </div>
    </div>
  `;

  renderModalMedia(0);
  overlay.classList.add('open');
  document.body.classList.add('no-scroll');

  content.querySelector('#closeQuickViewBtn')?.addEventListener('click', closeQuickView);
  content.querySelectorAll('[data-modal-media]').forEach((btn) => {
    btn.addEventListener('click', () => renderModalMedia(Number(btn.dataset.modalMedia)));
  });

  content.querySelectorAll('[data-modal-variant]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentVariant = btn.dataset.modalVariant;
      state.selectedVariants[id] = currentVariant;
      content.querySelectorAll('[data-modal-variant]').forEach((b) =>
        b.classList.toggle('active', b === btn)
      );
      syncCardVariantUI(id, currentVariant);
    });
  });

  content.querySelector('#modalAddBtn')?.addEventListener('click', () => {
    addToCart(type, id, currentVariant);
    closeQuickView();
  });

  content.querySelector('#modalWaBtn')?.addEventListener('click', () => {
    const detail = currentVariant ? ` (${type === 'rosary' ? 'Tono' : 'Talla'} ${currentVariant})` : '';
    openWhatsApp(
      `Hola Herrera's Designs, estoy viendo "${item.name}"${detail} de ${formatCOP(item.price)} COP y quisiera consultar disponibilidad.`
    );
  });
}

function closeQuickView() {
  const overlay = document.getElementById('productModalOverlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  const stage = overlay.querySelector('#modalStage');
  if (stage) stage.innerHTML = '';
  document.body.classList.remove('no-scroll');
}

function syncCardVariantUI(productId, selectedValue) {
  document.querySelectorAll(`[data-select-variant^="${productId}:"]`).forEach((btn) => {
    const val = btn.dataset.selectVariant.split(':')[1];
    btn.classList.toggle('active', val === selectedValue);
  });
}

/* ==========================================================================
   Fullscreen Lightbox (Images & Videos)
   ========================================================================== */
function openLightbox(items, startIndex = 0) {
  state.lightboxItems = items;
  state.lightboxIndex = startIndex;
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay) return;
  renderLightboxSlide();
  overlay.classList.add('open');
  document.body.classList.add('no-scroll');
}

function renderLightboxSlide() {
  const stage = document.getElementById('lightboxStage');
  const caption = document.getElementById('lightboxCaption');
  const prevBtn = document.getElementById('lightboxPrevBtn');
  const nextBtn = document.getElementById('lightboxNextBtn');
  if (!stage || !caption) return;

  const item = state.lightboxItems[state.lightboxIndex];
  if (!item) return;

  if (item.kind === 'video') {
    stage.innerHTML = `<video src="${item.src}" controls autoplay loop playsinline></video>`;
  } else {
    stage.innerHTML = `<img src="${item.src}" alt="${item.caption || ''}" />`;
  }

  const counter =
    state.lightboxItems.length > 1
      ? ` (${state.lightboxIndex + 1} / ${state.lightboxItems.length})`
      : '';
  caption.textContent = `${item.caption || ''}${counter}`;

  const showNav = state.lightboxItems.length > 1;
  if (prevBtn) prevBtn.style.visibility = showNav ? 'visible' : 'hidden';
  if (nextBtn) nextBtn.style.visibility = showNav ? 'visible' : 'hidden';
}

function closeLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  const stage = document.getElementById('lightboxStage');
  if (!overlay) return;
  overlay.classList.remove('open');
  if (stage) stage.innerHTML = '';
  document.body.classList.remove('no-scroll');
}

/* ==========================================================================
   Size Guide Modal
   ========================================================================== */
function setSizeGuideOpen(isOpen) {
  const overlay = document.getElementById('sizeGuideOverlay');
  if (!overlay) return;
  overlay.classList.toggle('open', isOpen);
  document.body.classList.toggle('no-scroll', isOpen);
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */
function bindGlobalEvents() {
  // Sticky header shadow & floating WhatsApp button visibility
  const header = document.getElementById('siteHeader');
  const floatingWa = document.getElementById('floatingWaBtn');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 18);
    if (floatingWa) floatingWa.classList.toggle('visible', y > 360);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile Menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Hero visual click handlers
  document.getElementById('heroMainShowcase')?.addEventListener('click', () => {
    openLightbox(
      [
        {
          kind: 'image',
          src: 'assets/images/image-Combo-Rosario-VFatima-VMariaCerca-WEB.jpg',
          caption: 'Colección Original — Virgen de Fátima, Virgen María y Rosario Pastel Multicolor'
        },
        ...LOOKBOOK_PHOTOS.map((p) => ({ kind: 'image', src: p.src, caption: p.caption }))
      ],
      0
    );
  });

  document.getElementById('heroVideoTile')?.addEventListener('click', () => {
    openLightbox(
      [
        {
          kind: 'video',
          src: 'assets/videos/detalles-perlas.mp4',
          caption: 'Video de estudio — Perlas aplicadas una a una en cuello Virgen de Fátima'
        },
        {
          kind: 'video',
          src: 'assets/videos/detalles-brillo.mp4',
          caption: 'Video macro — Destellos de cristal a la luz natural'
        }
      ],
      0
    );
  });

  document.getElementById('heroRosaryTile')?.addEventListener('click', () => {
    openQuickView('rosary', 'rosario-perlas-corazones');
  });

  // Cart drawer controls
  document.getElementById('openCartBtn')?.addEventListener('click', () => setCartOpen(true));
  document.getElementById('closeCartBtn')?.addEventListener('click', () => setCartOpen(false));
  document.getElementById('cartBackdrop')?.addEventListener('click', () => setCartOpen(false));

  document.getElementById('checkoutWaBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    openWhatsApp(buildOrderText());
  });

  document.getElementById('copyOrderBtn')?.addEventListener('click', async () => {
    if (state.cart.length === 0) return;
    const summary = buildOrderText();
    try {
      await navigator.clipboard.writeText(summary);
      showToast('✓ Resumen copiado. Pégalo en tu chat de WhatsApp.');
    } catch {
      showToast('Usa el botón verde para abrir WhatsApp directamente.');
    }
  });

  // Rosary filter tabs
  document.getElementById('rosaryFilterBar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.rosaryFilter = btn.dataset.filter;
    document.querySelectorAll('#rosaryFilterBar .filter-pill').forEach((pill) => {
      const active = pill === btn;
      pill.classList.toggle('active', active);
      pill.setAttribute('aria-selected', String(active));
    });
    renderRosaries();
  });

  // Lookbook expand toggle
  document.getElementById('toggleLookbookBtn')?.addEventListener('click', () => {
    state.lookbookExpanded = !state.lookbookExpanded;
    renderLookbook();
  });

  // Size guide modal
  document.getElementById('openSizeGuideBtn')?.addEventListener('click', () => setSizeGuideOpen(true));
  document.getElementById('closeSizeGuideBtn')?.addEventListener('click', () => setSizeGuideOpen(false));
  document.getElementById('sizeGuideDoneBtn')?.addEventListener('click', () => setSizeGuideOpen(false));
  document.getElementById('sizeGuideOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'sizeGuideOverlay') setSizeGuideOpen(false);
  });

  // Product quickview backdrop click
  document.getElementById('productModalOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'productModalOverlay') closeQuickView();
  });

  // Lightbox navigation
  document.getElementById('closeLightboxBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightboxOverlay') closeLightbox();
  });
  document.getElementById('lightboxPrevBtn')?.addEventListener('click', () => {
    state.lightboxIndex =
      (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxSlide();
  });
  document.getElementById('lightboxNextBtn')?.addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    renderLightboxSlide();
  });

  // Keyboard shortcuts for modals & lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeQuickView();
      setSizeGuideOpen(false);
      setCartOpen(false);
    }
    const lbOpen = document.getElementById('lightboxOverlay')?.classList.contains('open');
    if (lbOpen && state.lightboxItems.length > 1) {
      if (e.key === 'ArrowRight') {
        state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
        renderLightboxSlide();
      } else if (e.key === 'ArrowLeft') {
        state.lightboxIndex =
          (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
        renderLightboxSlide();
      }
    }
  });

  // FAQ Accordion
  document.getElementById('faqList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-btn');
    if (!btn) return;
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  // Delegated clicks across catalog, atelier, lookbook, and cart
  document.addEventListener('click', (e) => {
    // 1. Swap product card thumbnail
    const swapBtn = e.target.closest('[data-swap-img]');
    if (swapBtn) {
      const card = swapBtn.closest('.product-card');
      const mainImg = card?.querySelector('.product-media-img');
      if (mainImg) {
        mainImg.src = swapBtn.dataset.swapImg;
        card.querySelectorAll('[data-swap-img]').forEach((b) =>
          b.classList.toggle('active', b === swapBtn)
        );
      }
      return;
    }

    // 2. Select size or tone variant on card
    const variantBtn = e.target.closest('[data-select-variant]');
    if (variantBtn) {
      const [productId, val] = variantBtn.dataset.selectVariant.split(':');
      state.selectedVariants[productId] = val;
      syncCardVariantUI(productId, val);
      return;
    }

    // 3. Add to cart
    const addBtn = e.target.closest('[data-add-item]');
    if (addBtn) {
      const [type, id] = addBtn.dataset.addItem.split(':');
      addToCart(type, id);
      return;
    }

    // 4. Direct WhatsApp inquiry on card
    const waBtn = e.target.closest('[data-wa-item]');
    if (waBtn) {
      const [type, id] = waBtn.dataset.waItem.split(':');
      const item = findCatalogItem(type, id);
      if (!item) return;
      const v = state.selectedVariants[id];
      const suffix = v ? ` (${type === 'rosary' ? 'Tono' : 'Talla'} ${v})` : '';
      openWhatsApp(
        `Hola Herrera's Designs, me interesa "${item.name}"${suffix} — ${formatCOP(item.price)} COP. ¿Tienen disponibilidad?`
      );
      return;
    }

    // 5. Open Quick-View modal
    const qvTarget = e.target.closest('[data-open-quickview]');
    if (qvTarget) {
      const [type, id] = qvTarget.dataset.openQuickview.split(':');
      openQuickView(type, id);
      return;
    }

    // 6. Toggle Atelier video play/pause
    const toggleVidBtn = e.target.closest('[data-toggle-video]');
    if (toggleVidBtn) {
      const vid = document.getElementById(toggleVidBtn.dataset.toggleVideo);
      if (vid) {
        if (vid.paused) {
          vid.play();
          toggleVidBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
        } else {
          vid.pause();
          toggleVidBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
        }
      }
      return;
    }

    // 7. Open Video Lightbox
    const openVidBtn = e.target.closest('[data-open-video]');
    if (openVidBtn) {
      const src = openVidBtn.dataset.openVideo;
      const title = openVidBtn.dataset.videoTitle || "Detalle artesanal Herrera's Designs";
      openLightbox([{ kind: 'video', src, caption: title }], 0);
      return;
    }

    // 8. Macro strip lightbox image
    const macroBtn = e.target.closest('[data-lightbox-img]');
    if (macroBtn) {
      openLightbox(
        [
          {
            kind: 'image',
            src: macroBtn.dataset.lightboxImg,
            caption: macroBtn.dataset.lightboxCaption
          }
        ],
        0
      );
      return;
    }

    // 9. Lookbook gallery item
    const lbBtn = e.target.closest('[data-lookbook-index]');
    if (lbBtn) {
      const idx = Number(lbBtn.dataset.lookbookIndex);
      openLightbox(
        LOOKBOOK_PHOTOS.map((p) => ({ kind: 'image', src: p.src, caption: p.caption })),
        idx
      );
      return;
    }

    // 10. Cart item controls
    const incBtn = e.target.closest('[data-cart-inc]');
    if (incBtn) {
      updateCartQty(incBtn.dataset.cartInc, 1);
      return;
    }
    const decBtn = e.target.closest('[data-cart-dec]');
    if (decBtn) {
      updateCartQty(decBtn.dataset.cartDec, -1);
      return;
    }
    const remBtn = e.target.closest('[data-cart-remove]');
    if (remBtn) {
      removeFromCart(remBtn.dataset.cartRemove);
      return;
    }
  });
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderShirts();
  renderRosaries();
  renderCombos();
  renderLookbook();
  renderCart();
  bindGlobalEvents();
  initScrollReveal();
});
