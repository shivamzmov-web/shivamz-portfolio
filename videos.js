/* ==========================================================================
   SHIVAM YADAV — VIDEO PORTFOLIO CONFIGURATION (videos.js)
   ==========================================================================
   HOW TO ADD A NEW VIDEO:
   1. Upload your video to Vimeo and copy the link or ID
      (for example, https://vimeo.com/1251030965 -> "1251030965").
   2. Add a new line at the top of PORTFOLIO_VIDEOS below:
      { id: "YOUR_VIMEO_ID", title: "Video Title", category: "brand", label: "Personal Brand", featured: true },

   AVAILABLE CATEGORIES (`category`):
   - "brand"   -> Personal Brand
   - "motion"  -> Motion Graphics
   - "fizmaa"  -> Fizmaa
   - "ripple"  -> Ripple
   - "podcast" -> Podcast

   Set `featured: true` if you also want it to show on the Home page (index.html).
   ========================================================================== */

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
