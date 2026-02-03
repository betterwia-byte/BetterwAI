// ============================================
// CONFIGURATION CENTRALE - Modifie ici tes infos !
// ============================================

export interface Link {
  title: string;
  url: string;
  icon?: string; // Emoji ou nom d'icône
}

export interface Social {
  platform: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  title: string;
  bio?: string;
  avatar: string;
}

export interface Theme {
  background: string; // Classe Tailwind pour le fond
  cardBackground: string;
  cardHover: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
}

export interface Config {
  profile: Profile;
  links: Link[];
  socials: Social[];
  theme: Theme;
}

// ============================================
// CONFIGURATION - Personnalise tout ici !
// ============================================

const config: Config = {
  // Ton profil
  profile: {
    name: "BetterwAI",
    title: "Créateurs de contenu IA",
    bio: "Découvre le potentiel de l'IA",
    avatar: "/avatar.png",
  },

  // Tes liens principaux
  links: [
    {
      title: "Ma chaîne YouTube",
      url: "https://www.youtube.com/channel/UCufMRMZiZLEUZwvO-mu1K4Q",
    },
    {
      title: "Mon TikTok",
      url: "https://www.tiktok.com/@betterwai0",
    },
    {
      title: "Mon Instagram",
      url: "https://www.instagram.com/better.wai/",
    },
    {
      title: "Mon Facebook",
      url: "https://www.facebook.com/profile.php?id=61581472964926",
    },
  ],

  // Icônes réseaux sociaux (footer)
  socials: [
    {
      platform: "YouTube",
      url: "https://www.youtube.com/channel/UCufMRMZiZLEUZwvO-mu1K4Q",
      icon: "youtube",
    },
    {
      platform: "TikTok",
      url: "https://www.tiktok.com/@betterwai0",
      icon: "tiktok",
    },
    {
      platform: "Instagram",
      url: "https://www.instagram.com/better.wai/",
      icon: "instagram",
    },
    {
      platform: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61581472964926",
      icon: "facebook",
    },
  ],

  // Thème (personnalise les couleurs !)
  theme: {
    background: "bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900",
    cardBackground: "bg-white/10 backdrop-blur-sm",
    cardHover: "hover:bg-white/20 hover:scale-[1.02]",
    textPrimary: "text-white",
    textSecondary: "text-white/80",
    accent: "text-cyan-400",
  },
};

export default config;
