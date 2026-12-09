/* ==========================================================================
   SHIVAM YADAV — PORTFOLIO VIDEOS & CLIENT PROFILES CONFIGURATION (videos.js)
   ==========================================================================
   1. HOW TO ADD A NEW CLIENT / CREATOR PROFILE:
      Add a new object to `window.CLIENT_PROFILES` below:
      {
        id: "unique-slug",
        name: "Creator or Brand Name",
        role: "Founder · YouTube Creator",
        handle: "@handle",
        avatar: "", // Optional image path e.g. "clients/alex.jpg" (blank = luminous orb initials)
        accent: "violet", // "violet" | "orange" | "rose" | "cobalt"
        year: "2026",
        summary: "Short description of what you edited & designed for them.",
        services: ["Video Editing", "Motion Graphics", "Sound Design"],
        // Either link by `videoIds: ["1251030965", ...]` OR by `category: "fizmaa"`
        videoIds: ["1251030965"]
      }

   2. HOW TO ADD A NEW VIDEO:
      Add a new line at the top of `window.PORTFOLIO_VIDEOS` below:
      { id: "YOUR_VIMEO_ID", title: "Video Title", category: "brand", label: "Personal Brand", featured: true },
   ========================================================================== */

window.CLIENT_PROFILES = [
  {
    id: "lokkeesh-goyel",
    name: "Lokkeesh Goyel",
    role: "Founder, Greyy Elephant · Personal Brand",
    handle: "Instagram Reels",
    avatar: "clients/lokkeesh-goyel.jpg",
    initials: "LG",
    accent: "violet",
    year: "2026",
    totalViews: "717K+",
    summary: "Viral short-form editing and kinetic visual pacing engineered for scroll-stopping hooks and deep watch-through across 3 standout Instagram Reels totaling 717K+ views.",
    services: ["Instagram Reels", "Retention Editing", "Kinetic Hooks", "Sound Design"],
    reels: [
      { title: "Viral Reel 01", views: "336K", url: "https://www.instagram.com/reel/DfXRotcvWP5/" },
      { title: "Viral Reel 02", views: "200K", url: "https://www.instagram.com/reel/Df91u0jP7sq/" },
      { title: "Viral Reel 03", views: "181K", url: "https://www.instagram.com/reel/DfH91PIJEP6/" }
    ]
  },
  {
    id: "rishav-sagar",
    name: "Rishav Sagar",
    role: "Brand Strategist & Creator · Instagram Reels",
    handle: "Instagram Reels",
    avatar: "clients/rishav-sagar.jpg",
    initials: "RS",
    accent: "orange",
    year: "2026",
    totalViews: "436K+",
    summary: "Multi-reel editing partnership pairing crisp rhythmic cuts, motion graphics callouts, and custom audio polish — led by a 328K-view breakout reel and 436K+ combined views.",
    services: ["Short-Form Editing", "Motion Graphics", "Rhythmic Pacing", "Audio Polish"],
    reels: [
      { title: "Featured Reel 01", views: "328K", url: "https://www.instagram.com/reel/DR13I5-k07D/" },
      { title: "Featured Reel 02", views: "70.4K", url: "https://www.instagram.com/reel/DQbfiNpk2Or/" },
      { title: "Featured Reel 03", views: "25.8K", url: "https://www.instagram.com/reel/DSUgOxoExoW/" },
      { title: "Featured Reel 04", views: "12.4K", url: "https://www.instagram.com/reel/DUauPj1k6f1/" }
    ]
  },
  {
    id: "shruti-marwah",
    name: "Dr. Shruti Marwah",
    role: "Aesthetics & Healthcare Creator · Personal Brand",
    handle: "Instagram Reels",
    avatar: "clients/shruti-marwah.jpg",
    initials: "SM",
    accent: "rose",
    year: "2026",
    totalViews: "126K+",
    summary: "High-impact personal brand reel crafted with clean editorial typography, visual pacing, and narrative polish — crossing 126K+ organic views.",
    services: ["Personal Brand", "Reels Editing", "Visual Storytelling", "Color & Audio"],
    reels: [
      { title: "Featured Reel", views: "126K", url: "https://www.instagram.com/reel/DgH9DrHzZ7q" }
    ]
  },
  {
    id: "disha-saraf",
    name: "Disha Saraf",
    role: "Creator · Editorial Short-Form Series",
    handle: "Instagram Reels",
    avatar: "clients/disha-saraf.jpg",
    initials: "DS",
    accent: "cobalt",
    year: "2026",
    totalViews: "9.5K+",
    summary: "Consistent 3-part Instagram Reels series built with clean framing, tasteful motion accents, and tight narrative flow tailored for personal brand authority.",
    services: ["Reels Series", "Clean Typography", "Editorial Pacing", "Brand Polish"],
    reels: [
      { title: "Series Reel 01", views: "4.2K", url: "https://www.instagram.com/reel/DgDMdrZKl_3/" },
      { title: "Series Reel 02", views: "3.3K", url: "https://www.instagram.com/reel/Dge9gxBx301/" },
      { title: "Series Reel 03", views: "2K", url: "https://www.instagram.com/reel/DfM-2yni1qX/" }
    ]
  }
];

window.PORTFOLIO_VIDEOS = [
  // --- NEWLY ADDED VIDEOS ---
  { id: "1251030965", title: "Medical Industry", category: "brand", label: "Personal Brand", featured: true },
  { id: "1251031021", title: "Storytelling", category: "brand", label: "Personal Brand", featured: true },
  { id: "1251030979", title: "Medical Industry 02", category: "brand", label: "Personal Brand", featured: true },
  { id: "1251030935", title: "Motion Graphics Cut", category: "motion", label: "Motion Graphics", featured: true },
  { id: "1251030866", title: "Design & Motion", category: "motion", label: "Motion Graphics", featured: true },

  // --- PERSONAL BRAND ---
  { id: "1149513578", title: "Creator Feature", category: "brand", label: "Personal Brand", featured: true },
  { id: "1149705565", title: "Brand Story", category: "brand", label: "Personal Brand", featured: true },
  { id: "1149504932", title: "Creator Edit 01", category: "brand", label: "Personal Brand", featured: true },
  { id: "1149507229", title: "Creator Edit 02", category: "brand", label: "Personal Brand", featured: false },
  { id: "1149352194", title: "Creator Edit 03", category: "brand", label: "Personal Brand", featured: false },
  { id: "1149507865", title: "Creator Edit 04", category: "brand", label: "Personal Brand", featured: false },
  { id: "1187830639", title: "Creator Edit 05", category: "brand", label: "Personal Brand", featured: false },

  // --- MOTION GRAPHICS ---
  { id: "1177309661", title: "Visual Rhythm", category: "motion", label: "Motion Graphics", featured: true },
  { id: "1187831157", title: "Loop Motion", category: "motion", label: "Motion Graphics", featured: true },
  { id: "1214323738", title: "Explainer Cut", category: "motion", label: "Motion Graphics", featured: true },
  { id: "1149512154", title: "Typography Motion", category: "motion", label: "Motion Graphics", featured: true },

  // --- FIZMAA ---
  { id: "1225020650", title: "Fizmaa 01", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020618", title: "Fizmaa 02", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020619", title: "Fizmaa 03", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020617", title: "Fizmaa 04", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020604", title: "Fizmaa 05", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020587", title: "Fizmaa 06", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020586", title: "Fizmaa 07", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020585", title: "Fizmaa 08", category: "fizmaa", label: "Fizmaa", featured: false },
  { id: "1225020583", title: "Fizmaa 09", category: "fizmaa", label: "Fizmaa", featured: false },

  // --- RIPPLE ---
  { id: "1225020447", title: "Ripple 01", category: "ripple", label: "Ripple", featured: false },
  { id: "1225019756", title: "Ripple 02", category: "ripple", label: "Ripple", featured: false },
  { id: "1225019755", title: "Ripple 03", category: "ripple", label: "Ripple", featured: false },
  { id: "1225019754", title: "Ripple 04", category: "ripple", label: "Ripple", featured: false },
  { id: "1225019753", title: "Ripple 05", category: "ripple", label: "Ripple", featured: false }
];
