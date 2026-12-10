/**
 * ============================================================================
 * KONFIGURASI LANDING PAGE PORTFOLIO UGC
 * ============================================================================
 * Cara mengganti konten, foto brand, dan video secara manual:
 * 1. Taruh file foto/logo brand di folder: assets/brands/
 * 2. Taruh file video (.mp4) dan thumbnail/poster (.jpg/.png) di: assets/videos/
 * 3. Taruh video/foto hero di: assets/hero/
 * 4. Jika nama file berbeda, cukup ubah path-nya di bawah ini.
 *    Selama file belum dimasukkan, website akan otomatis menampilkan
 *    placeholder rapi agar tampilan tetap bagus.
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  pageTitle: "Ricky UGC — Tech, AI & SaaS UGC Creator",

  // --------------------------------------------------------------------------
  // 1. HERO SECTION
  // --------------------------------------------------------------------------
  hero: {
    greeting: "Hi, I’m Ricky Ahmad 🇮🇩",
    headlineBefore: "I make UGC videos for",
    headlineBold: "tech, AI and SaaS",
    headlineAfter: "brands",
    subheadline:
      "Based in Indonesia, a massive mobile-first market where nearly everyone uses gadgets daily. I help brands unlock big growth opportunities in Indonesia. With over a year of experience in the IT industry, I deliver in-depth tech reviews and help software companies turn complex tools into clear, engaging short-form videos.",

    // Foto atau video di dalam mockup iPhone pada Hero Section
    media: {
      type: "photo", // Gunakan "photo" untuk foto statis, atau "video" jika ingin pakai video
      photo: "foto-section.jpg",
      video: "", // Isi misal "assets/hero/hero-video.mp4" jika type diubah ke "video"
      poster: "",
      fallbackOverlayTop: "UGC creator\n+ content creator",
      fallbackOverlayBottom: "content creator"
    },

    // Statistik di bawah foto (kosongkan [] jika tidak ingin ditampilkan)
    stats: []
  },

  // --------------------------------------------------------------------------
  // 2. CLIENTS SECTION ("Clients I've worked with")
  // --------------------------------------------------------------------------
  clientsSection: {
    title: "Clients I’ve worked with",
    // Masukkan logo brand ke folder assets/brands/ sesuai nama file di bawah
    items: [
      { name: "Gizmo Ai", logo: "assets/brands/gizmo.jpg", bg: "#003B73", textColor: "#FFFFFF", short: "Gizmo Ai" },
      { name: "Goprep Ai", logo: "assets/brands/goprep.jpg", bg: "#FF4500", textColor: "#FFFFFF", short: "Goprep Ai" },
      { name: "Loom", logo: "assets/brands/loom.png", bg: "#1E6FD9", textColor: "#FFFFFF", short: "Loom" },
      { name: "Bloxks App", logo: "assets/brands/bloxks.jpg", bg: "#14233C", textColor: "#FFFFFF", short: "Bloxks App" },
      { name: "Mercor", logo: "assets/brands/mercor.jpg", bg: "#0B0C0C", textColor: "#FFFFFF", short: "Mercor" },

      { name: "Marg Voice", logo: "assets/brands/margvoice.jpg", bg: "#FFFFFF", textColor: "#FF5B00", short: "Marg Voice" },
      { name: "Localsend", logo: "assets/brands/localsend.png", bg: "#B8FF65", textColor: "#1B1B1B", short: "Localsend" },
      { name: "Outlier", logo: "assets/brands/outlier.jpg", bg: "#FF6A1A", textColor: "#FFFFFF", short: "Outlier" },
      { name: "Napkin Ai", logo: "assets/brands/napkin.png", bg: "#1A2220", textColor: "#FFFFFF", short: "Napkin Ai" }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. FEATURED PORTFOLIO SECTION ("Featured portfolio")
  // --------------------------------------------------------------------------
  portfolioSection: {
    title: "Featured portfolio",
    items: [
      {
        brand: "Bloxks App",
        product: "Ai App Builder",
        style: "Problem - Demo",
        logo: "assets/brands/bloxks.jpg",
        video: "assets/videos/BlokxsApp.mp4",
        poster: "assets/videos/BlokxsApp.jpg",
        badgeBg: "#0A0A0A",
        badgeText: "B",
        badgeColor: "#FFFFFF",
        hookPreview: "3 Code Secret for Claude"
      },
      {
        brand: "Bloxks App",
        product: "Ai App Builder",
        style: "Problem - Solution",
        logo: "assets/brands/bloxks.jpg",
        video: "assets/videos/BloxksApp1.mp4",
        poster: "assets/videos/BloxksApp1.jpg",
        badgeBg: "#0A0A0A",
        badgeText: "B",
        badgeColor: "#FFFFFF",
        hookPreview: "Part Time Job vs Sell App"
      },
      {
        brand: "Bloxks App",
        product: "Ai App Builder",
        style: "Good - Better - Best",
        logo: "assets/brands/bloxks.jpg",
        video: "assets/videos/BloxksApp2.mp4",
        poster: "assets/videos/BloxksApp2.jpg",
        badgeBg: "#0A0A0A",
        badgeText: "B",
        badgeColor: "#FFFFFF",
        hookPreview: "Good, Better, Best"
      },
      {
        brand: "Gizmo Ai",
        product: "Ai Learning Platform",
        style: "Demo",
        logo: "assets/brands/gizmo.jpg",
        video: "assets/videos/GizmoAi.mp4",
        poster: "assets/videos/GizmoAi.jpg",
        badgeBg: "#000000",
        badgeText: "G",
        badgeColor: "#00A8FF",
        hookPreview: "Study smarter with Gizmo Ai"
      },
      {
        brand: "Goprep Ai",
        product: "AI English Tutor",
        style: "Problem - Solution (Indonesia)",
        logo: "assets/brands/goprep.jpg",
        video: "assets/videos/Goprep.mp4",
        poster: "assets/videos/Goprep.jpg",
        badgeBg: "#FF4500",
        badgeText: "G",
        badgeColor: "#FFFFFF",
        hookPreview: "Day 14 belajar ngomong Inggris bareng AI tutor"
      },
      {
        brand: "Loom",
        product: "Comunication Platform",
        style: "Problem - Solution",
        logo: "assets/brands/loom.png",
        video: "assets/videos/Loom.mp4",
        poster: "assets/videos/Loom.jpg",
        badgeBg: "#FF5B00",
        badgeText: "L",
        badgeColor: "#FFFFFF",
        hookPreview: "20 minutes explaining... again?"
      },
      {
        brand: "Strava",
        product: "Platform Sport",
        style: "Demo",
        logo: "",
        video: "assets/videos/Strava.mp4",
        poster: "assets/videos/Strava.jpg",
        badgeBg: "#FC4C02",
        badgeText: "S",
        badgeColor: "#FFFFFF",
        hookPreview: "Are you someone who's into any sport"
      },
      {
        brand: "Episoden",
        product: "Platform Learn English",
        style: "Problem - solution (Indonesia)",
        logo: "",
        video: "assets/videos/Episoden.mp4",
        poster: "assets/videos/Episoden.jpg",
        badgeBg: "#178A9C",
        badgeText: "E",
        badgeColor: "#FFFFFF",
        hookPreview: "Before & after English speaking"
      },
      {
        brand: "Outlier",
        product: "Platform Remote Job",
        style: "Problem - solution (Indonesia)",
        logo: "assets/brands/outlier.jpg",
        video: "assets/videos/Outlier.mp4",
        poster: "assets/videos/Outlier.jpg",
        badgeBg: "#FF6A1A",
        badgeText: "O",
        badgeColor: "#FFFFFF",
        hookPreview: "Platform remote job AI"
      },
      {
        brand: "Napkin Ai",
        product: "AI Create Diagram & Slide",
        style: "Curiosity - solution (Indonesia)",
        logo: "assets/brands/napkin.png",
        video: "assets/videos/Napkin.mp4",
        poster: "assets/videos/Napkin.jpg",
        badgeBg: "#1A2220",
        badgeText: "N",
        badgeColor: "#FFFFFF",
        hookPreview: "AI Create Diagram & Slide"
      },
      {
        brand: "Pelajarin Ai",
        product: "AI Learning Platform",
        style: "Storytelling (Indonesia)",
        logo: "",
        video: "assets/videos/Pelajarin Ai.mp4",
        poster: "assets/videos/Pelajarin Ai.jpg",
        badgeBg: "#111827",
        badgeText: "PA",
        badgeColor: "#FFFFFF",
        hookPreview: "Pelajarin Ai demo (Indonesia)"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 4. WHY TECH COMPANIES WORK WITH ME
  // --------------------------------------------------------------------------
  reasonsSection: {
    title: "Why Tech companies work with me",
    items: [
      {
        icon: "brain",
        title: "I understand software products",
        type: "paragraph",
        text: "With over a year of experience in the IT industry, I deliver in-depth tech reviews and help software companies turn complex tools into clear, engaging short-form videos."
      },
      {
        icon: "phone",
        title: "What makes me fit in this role?",
        type: "list",
        bullets: [
          "Make a proven viral scripts & formats",
          "Real advice for a better content quality",
          "Ensuring that every video has a good conversion value"
        ]
      },
      {
        icon: "platforms",
        title: "Content designed for modern platforms",
        type: "paragraph",
        text: "Videos built around strong hooks and native storytelling that perform naturally on TikTok, Reels and Shorts."
      },
      {
        icon: "handshake",
        title: "Professional collaboration",
        type: "paragraph",
        text: "Clear communication, fast turnaround and a smooth process from concept to delivery."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 5. BRAND I'VE MANAGED
  // --------------------------------------------------------------------------
  managedBrandsSection: {
    title: "Brand I've Managed",
    items: [
      {
        brand: "Goprep Ai",
        niche: "Ai English Tutor",
        badgeText: "G",
        badgeBg: "#FF4500",
        badgeColor: "#FFFFFF",
        logo: "assets/brands/goprep.jpg",
        metricsSummary: [
          "11.5K Views in 3 Days,",
          "4.9K Engaged Views,",
          "46.4% Stayed to Watch"
        ],
        analyticsImage: "analitic-viewers.jpg",
        analyticsAlt: "Channel insights analytics showing 11.5K views and 4.9K engaged views",
        fitTitle: "What makes me fit in this role?",
        fitPoints: [
          "Make a proven viral scripts & formats",
          "Real advice for a better content quality",
          "Ensuring that every video has a good conversion value",
          "Available 24 hours a day"
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. PROCESS & CONTACT SECTION ("Process" & "Let's work!")
  // --------------------------------------------------------------------------
  processSection: {
    title: "Process",
    steps: [
      {
        icon: "strategy",
        title: "Strategy",
        description:
          "Discussing ideas, expectations, and logistics through email or setting up a phone call."
      },
      {
        icon: "creating",
        title: "Creating",
        description: "Scripting and editing the first video for approval."
      },
      {
        icon: "edits",
        title: "Edits",
        description: "Incorporating the brand’s feedback."
      },
      {
        icon: "delivery",
        title: "Delivery",
        description: "Average timeline:\n5-7 business days"
      }
    ]
  },

  contactSection: {
    title: "Let’s cook with me!",
    emailLabel: "Email:",
    email: "rickyahmadugc@gmail.com",
    responseNote: "I typically respond within 24 hours."
  }
};
