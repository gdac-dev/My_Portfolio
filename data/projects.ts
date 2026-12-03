// Visual assets for each project case study, keyed by the `slug` in locales/*.json.
// Text content (title, challenge, solution, features…) lives in the locale files.

export interface ProjectShot {
  src: string;
  width: number;
  height: number;
  caption: { en: string; fr: string };
}

export interface ProjectMedia {
  /** Screenshots shown in the gallery; the first one is the card cover. */
  shots: ProjectShot[];
  /** Gradient used for the cover when there are no screenshots. */
  accent: [string, string];
  /** Icon key for the generated cover. */
  icon: "cart" | "invoice" | "payment" | "shield" | "receipt";
  /** Name of a testimonial in data/testimonials.ts written about this project. */
  testimonial?: string;
}

export const projectMedia: Record<string, ProjectMedia> = {
  "cocoa-ecommerce": {
    accent: ["#5b3a1e", "#a8672f"],
    icon: "cart",
    shots: [
      {
        src: "/images/catalohue.png",
        width: 1438,
        height: 812,
        caption: {
          en: "Product catalogue with category filters, search and sorting",
          fr: "Catalogue produits avec filtres par catégorie, recherche et tri",
        },
      },
      {
        src: "/images/a_propos_de_nous.png",
        width: 1837,
        height: 892,
        caption: {
          en: "Bilingual storefront: the brand story page",
          fr: "Vitrine bilingue : la page de présentation de la marque",
        },
      },
      {
        src: "/images/admin_dashboard.png",
        width: 1892,
        height: 892,
        caption: {
          en: "Admin dashboard: users, orders, revenue and products at a glance",
          fr: "Tableau de bord admin : utilisateurs, commandes, revenus et produits",
        },
      },
      {
        src: "/images/product_management_space.png",
        width: 1888,
        height: 891,
        caption: {
          en: "Product and stock management back-office",
          fr: "Back-office de gestion des produits et des stocks",
        },
      },
      {
        src: "/images/contact_mobile.png",
        width: 498,
        height: 802,
        caption: {
          en: "Responsive customer account screen on mobile",
          fr: "Écran de compte client responsive sur mobile",
        },
      },
    ],
  },
  "auto-invoicing": {
    accent: ["#1e3a8a", "#3b82f6"],
    icon: "invoice",
    shots: [],
    testimonial: "Joseph Ngoum",
  },
  "odoo-local-payments": {
    accent: ["#714b67", "#f59e0b"],
    icon: "payment",
    shots: [],
  },
  sentinelia: {
    accent: ["#0a0e17", "#14b8a6"],
    icon: "shield",
    shots: [
      {
        src: "/images/projects/sentinelia-home.webp",
        width: 1440,
        height: 810,
        caption: {
          en: "Home: two analysis modules, voice and image / video",
          fr: "Accueil : deux modules d'analyse, voix et image / vidéo",
        },
      },
      {
        src: "/images/projects/sentinelia-voice.webp",
        width: 1440,
        height: 810,
        caption: {
          en: "Voice module: record in the browser or upload an audio file",
          fr: "Module voix : enregistrement dans le navigateur ou import d'un fichier audio",
        },
      },
      {
        src: "/images/projects/sentinelia-vision.webp",
        width: 1440,
        height: 810,
        caption: {
          en: "Visual module: drag and drop an image or a video to check for deepfakes",
          fr: "Module visuel : glisser-déposer une image ou une vidéo pour détecter les deepfakes",
        },
      },
    ],
  },
  "pos-reprint-control": {
    accent: ["#0b0f19", "#facc15"],
    icon: "receipt",
    testimonial: "Elvis Kamgang",
    shots: [
      {
        src: "/images/projects/pos-reprint-banner.webp",
        width: 1120,
        height: 560,
        caption: {
          en: "Stop duplicate receipts: reprinting paid orders is locked for cashiers",
          fr: "Fini les duplicatas : la réimpression des commandes payées est bloquée pour les caissiers",
        },
      },
      {
        src: "/images/projects/pos-reprint-compare.webp",
        width: 1200,
        height: 520,
        caption: {
          en: "Same order, two users: the cashier has no Reprint button, the administrator does",
          fr: "Même commande, deux utilisateurs : pas de bouton Réimprimer pour le caissier, l'administrateur le garde",
        },
      },
    ],
  },
};
