const env = import.meta.env;

export const siteConfig = {
  name: "Valentina Creativa",
  description: "Agendas y planners llenos de color para organizar tus días con estilo.",
  etsyUrl: env.PUBLIC_ETSY_URL || "https://www.etsy.com/",
  social: {
    instagram: env.PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/",
    tiktok: env.PUBLIC_TIKTOK_URL || "https://www.tiktok.com/",
    pinterest: env.PUBLIC_PINTEREST_URL || "https://www.pinterest.com/",
    facebook: env.PUBLIC_FACEBOOK_URL || "https://www.facebook.com/"
  }
} as const;
