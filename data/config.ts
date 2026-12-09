// ============================================
// CONFIGURATION CENTRALE : modifie ici les textes et les liens.
// Les couleurs sont dans app/globals.css (bloc :root), les memes que le site BetterwAI.
// ============================================

export type IconName = "discord" | "youtube" | "tiktok" | "instagram" | "facebook";

export interface Link {
  title: string;
  /** Petite phrase sous le titre */
  subtitle: string;
  url: string;
  icon: IconName;
  /** true = grande fiche noire mise en avant (une seule) */
  featured?: boolean;
  /** Etiquette jaune au-dessus du titre, ex. "Nouveau" */
  tag?: string;
}

export interface Profile {
  name: string;
  kicker: string;
  /** Titre en trois morceaux : avant, mot surligne en jaune, apres */
  headline: { before: string; highlight: string; after: string };
  bio: string;
  hint: string;
  image: { src: string; width: number; height: number; alt: string };
}

export interface Config {
  profile: Profile;
  links: Link[];
  footer: { left: string; right: string };
}

const config: Config = {
  profile: {
    name: "BetterwAI",
    kicker: "Dossier · Mes liens",
    headline: { before: "Suis l’", highlight: "enquête", after: " partout." },
    bio: "Des agents IA spécialisés, pour des besoins réels. Écho et Atlas te montrent tout ce qu’ils trouvent en chemin.",
    hint: "Choisis ta piste ↓",
    image: {
      src: "/images/duo-pose-carnet.webp",
      width: 722,
      height: 1400,
      alt: "Écho et Atlas, les deux enquêteurs de BetterwAI, carnet à la main.",
    },
  },

  links: [
    {
      title: "Rejoins le Discord",
      subtitle: "La communauté : questions, entraide, coulisses.",
      url: "https://discord.gg/uqfkUEpEKj",
      icon: "discord",
      featured: true,
      tag: "Nouveau",
    },
    {
      title: "Ma chaîne YouTube",
      subtitle: "Les vidéos longues, pas à pas.",
      url: "https://www.youtube.com/channel/UCufMRMZiZLEUZwvO-mu1K4Q",
      icon: "youtube",
    },
    {
      title: "Mon TikTok",
      subtitle: "L’IA en une minute.",
      url: "https://www.tiktok.com/@betterwai0",
      icon: "tiktok",
    },
    {
      title: "Mon Instagram",
      subtitle: "Les découvertes du moment.",
      url: "https://www.instagram.com/better.wai/",
      icon: "instagram",
    },
    {
      title: "Mon Facebook",
      subtitle: "Les nouvelles de BetterwAI.",
      url: "https://www.facebook.com/profile.php?id=61581472964926",
      icon: "facebook",
    },
  ],

  footer: { left: "© 2026 BetterwAI", right: "Écho & Atlas mènent l’enquête" },
};

export default config;
