/* Everything you are likely to edit lives in this file:
   your name, role, contact details, the About page and the project list. */
window.SITE = {
  // Sidebar: your name, and the role line under it.
  name: ["Shrishti", "Chavan"],
  role: ["Multidisciplinary", "Designer"],
  copyright: "© 2026 Shrishti Chavan",


  // Sidebar groups of links that open other websites in a new tab (shown below Fun).
  external: [
    { label: "Product Design", items: [{ title: "Portfolio", url: "https://shrishti-c.netlify.app/" }] }
  ],

  // Fun: side projects that run live inside the Fun page and also open in a new tab.
  fun: {
    heading: ["Having fun", "building fun things!"],   // one entry per line
    intro: "Things I built for the joy of it. Play with them right here, or open them in a new tab.",
    items: [
      { slug: "daily-draft", title: "Daily Draft", kind: "Layout-fixing game", url: "https://daily-draftt.netlify.app/",
        text: "A daily layout-fixing game. Everyone gets the same poster with one thing holding it back: find the flaw, fix it against the clock and get a mark out of 100." },
      { slug: "bloom-and-blur", title: "Bloom & Blur", kind: "Open-source pattern generator", url: "https://shrishti-design.github.io/bloom-and-blur/",
        text: "An open-source pattern generator. It makes gradients and modern patterns twelve at a time, to save and export as PNG or SVG." }
    ]
  },

  // Profile page: photo and summary on the left, travel polaroids on the right.
  // The travel photos are listed at the bottom of this file (SITE.about.travel).
  about: {
    portrait: "assets/media/about/portrait.webp",
    summary: [
      "I’m a multidisciplinary designer working across product design, art direction, visual identity, digital design, and motion. Inspired by art, painting, travel, and visual culture, I enjoy exploring new perspectives and bringing ideas to life through thoughtful design and storytelling."
    ],
    // Links at the bottom of the left panel. A link with an empty url is not shown.
    links: [
      { label: "Resume", url: "https://drive.google.com/drive/folders/1b8qOnwC0EY3ydY68Qzlq5Dq9V2tsmzDQ?usp=sharing" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/shrishti-/" },
      { label: "Email", url: "mailto:shrishtichavan6@gmail.com" }
    ],
    travelTitle: "The art of noticing",
    // The title is set in Adobe Handwriting Ernie, which only loads through your own Adobe Fonts account.
    // In Adobe Fonts: add "Adobe Handwriting Ernie" to a web project, then paste the project's link here,
    // e.g. "https://use.typekit.net/abc1def.css". Until then a similar cursive font (Homemade Apple) is shown.
    adobeFontsKit: "https://use.typekit.net/crd0caz.css"
  }
};

// discipline drives the filter chips on the Work page; ratio is the card shape in the grid.
SITE.projects = [
  {
    "slug": "ai-studio",
    "title": "AI Studio",
    "category": "Product video",
    "discipline": "Motion",
    "year": "2026",
    "cover": "assets/media/covers/shot-2026-11-23-154456.webp",
    "ratio": "16/9",
    "video": null
  },
  {
    "slug": "events",
    "title": "Events",
    "category": "Product video",
    "discipline": "Motion",
    "year": "2026",
    "cover": "assets/media/covers/cover-events.webp",
    "ratio": "3/4",
    "video": null
  },
  {
    "slug": "art-directing-ai",
    "title": "Art Directing AI",
    "category": "AI image series",
    "discipline": "Personal",
    "year": "2026",
    "cover": "assets/media/covers/surreal-teacup-bus-stop-portrait.webp",
    "ratio": "1/1",
    "video": null
  },
  {
    "slug": "momentum",
    "title": "Momentum",
    "category": "Product video",
    "discipline": "Motion",
    "year": "2025",
    "cover": "assets/media/covers/cover-momentum.webp",
    "ratio": "1/1",
    "video": null
  },
  {
    "slug": "3d-typography",
    "title": "3D Typography",
    "category": "3D typography",
    "discipline": "Personal",
    "year": "2024",
    "cover": "assets/media/covers/cover-3d-typography.webp",
    "ratio": "1/1",
    "video": null
  },
  {
    "slug": "loop",
    "title": "Loop",
    "category": "Personal project",
    "discipline": "Personal",
    "year": "2023",
    "cover": "assets/media/covers/cover-loop.webp",
    "ratio": "1/1",
    "video": null
  },
  {
    "slug": "generative",
    "title": "Generative",
    "category": "Creative coding",
    "discipline": "Personal",
    "year": "2023",
    "cover": "assets/media/covers/cover-generative-art.webp",
    "ratio": "1/1",
    "video": "assets/media/covers/download-9.mp4"
  },
  {
    "slug": "spotdraft",
    "title": "SpotDraft",
    "category": "Product video",
    "discipline": "Motion",
    "year": "2023",
    "cover": "assets/media/covers/cover-spotdraft.webp",
    "ratio": "4/5",
    "video": null
  },
  {
    "slug": "eq8",
    "title": "EQ8 Earbuds",
    "category": "Product video",
    "discipline": "Motion",
    "year": "2021",
    "cover": "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/1342d4116751961.60685cf51e808.png",
    "ratio": "16/9",
    "video": null
  },
  {
    "slug": "thaalkaathi",
    "title": "Thaalkaathi",
    "category": "Documentary",
    "discipline": "Film",
    "year": "2020",
    "cover": "assets/media/covers/cover-thaalkaathi.webp",
    "ratio": "4/5",
    "video": null
  },
  {
    "slug": "wednesday",
    "title": "Wednesday",
    "category": "Campaign",
    "discipline": "Brand",
    "year": "2020",
    "cover": "assets/media/covers/cover-wednesday.webp",
    "ratio": "4/5",
    "video": null
  },
  {
    "slug": "astronera",
    "title": "Branding",
    "category": "Brand identity",
    "discipline": "Brand",
    "year": "2020",
    "cover": "assets/media/covers/cover-astronera.webp",
    "ratio": "5/4",
    "video": null
  },
  {
    "slug": "logos",
    "title": "Logo Designs",
    "category": "Logo design",
    "discipline": "Brand",
    "year": "2020",
    "cover": "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0031e697748897.5eccb2f5f349d.png",
    "ratio": "1/1",
    "video": null
  }
];

// Travel polaroids on the Profile page, in display order. caption is the place written under each photo; full is the larger copy shown when a photo is opened.
SITE.about.travel = [
  {"src": "assets/media/about/az1.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az1-large.webp"},
  {"src": "assets/media/about/az2.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az2-large.webp"},
  {"src": "assets/media/about/az3.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az3-large.webp"},
  {"src": "assets/media/about/az4.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az4-large.webp"},
  {"src": "assets/media/about/az5.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az5-large.webp"},
  {"src": "assets/media/about/az6.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az6-large.webp"},
  {"src": "assets/media/about/az7.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az7-large.webp"},
  {"src": "assets/media/about/az8.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az8-large.webp"},
  {"src": "assets/media/about/az9.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az9-large.webp"},
  {"src": "assets/media/about/az10.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az10-large.webp"},
  {"src": "assets/media/about/az11.webp", "caption": "Baku, Azerbaijan", "full": "assets/media/about/az11-large.webp"},
  {"src": "assets/media/about/goa1.webp", "caption": "Goa, India", "full": "assets/media/about/goa1-large.webp"},
  {"src": "assets/media/about/jai1.webp", "caption": "Jaipur, India", "full": "assets/media/about/jai1-large.webp"},
  {"src": "assets/media/about/jai2.webp", "caption": "Jaipur, India", "full": "assets/media/about/jai2-large.webp"},
  {"src": "assets/media/about/jai3.webp", "caption": "Jaipur, India", "full": "assets/media/about/jai3-large.webp"},
  {"src": "assets/media/about/jai4.webp", "caption": "Jaipur, India", "full": "assets/media/about/jai4-large.webp"},
  {"src": "assets/media/about/kz1.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kz1-large.webp"},
  {"src": "assets/media/about/kz2.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kz2-large.webp"},
  {"src": "assets/media/about/kz3.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kz3-large.webp"},
  {"src": "assets/media/about/kaz5.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kaz5-large.webp"},
  {"src": "assets/media/about/kz6.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kz6-large.webp"},
  {"src": "assets/media/about/kz7.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kz7-large.webp"},
  {"src": "assets/media/about/kz8.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kz8-large.webp"},
  {"src": "assets/media/about/kz9.webp", "caption": "Almaty, Kazakhstan", "full": "assets/media/about/kz9-large.webp"},
  {"src": "assets/media/about/mal-1.jpg", "video": "assets/media/about/mal-1.mp4", "caption": "Maldives"},
  {"src": "assets/media/about/mal-2.webp", "caption": "Maldives", "full": "assets/media/about/mal-2-large.webp"},
  {"src": "assets/media/about/mal3.webp", "caption": "Maldives", "full": "assets/media/about/mal3-large.webp"},
  {"src": "assets/media/about/mal4.webp", "caption": "Maldives", "full": "assets/media/about/mal4-large.webp"},
  {"src": "assets/media/about/mal5.webp", "caption": "Maldives", "full": "assets/media/about/mal5-large.webp"},
  {"src": "assets/media/about/mal6.webp", "caption": "Maldives", "full": "assets/media/about/mal6-large.webp"},
  {"src": "assets/media/about/mal7.webp", "caption": "Maldives", "full": "assets/media/about/mal7-large.webp"},
  {"src": "assets/media/about/mal8.webp", "caption": "Maldives", "full": "assets/media/about/mal8-large.webp"},
  {"src": "assets/media/about/mal9.jpg", "video": "assets/media/about/mal9.mp4", "caption": "Maldives"}
];
