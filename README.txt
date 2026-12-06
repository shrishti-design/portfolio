SHRISHTI CHAVAN — PORTFOLIO (static site)
=========================================

Open index.html in a browser to view it. To put it online, upload this whole
folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).
There is no build step.

Pages
  index.html     Work: the filterable grid
  about.html     Profile: photo, summary and the travel polaroids
  fun.html       Fun: side projects embedded live (edit the list in data.js)
  404.html       not-found page
  art-directing-ai / 3d-typography / ai-studio / events / momentum / thaalkaathi / spotdraft / loop /
  wednesday / generative / astronera .html   case studies

Where to edit
  assets/js/data.js    name, role, Profile text and
                       the project list (title, category, discipline for the
                       filter chips, year, cover, card shape)
  *.html               the text and images of each case study
  assets/css/site.css  colours (top of the file), type sizes, layout
  assets/js/site.js    sidebar, grid filters, reveals, contact form

Media still loaded from Framer's servers
  These files were on your Framer pages but not in the Creative Director
  folder, so the pages link to Framer's copy. They will stop loading if the
  Framer project is deleted. To make the site self-contained, save each one
  into assets/media/<project>/ and change the src in the page.
    ai-studio.html    2 stills in "Script to concept", 2 animations and the
                      last still in "Design to animation"
    events.html       the cover image
    thaalkaathi.html  the still under the first quote
    loop.html         cover, colour palette, 2D design, 2 renders, final loop

Video embeds (need an internet connection)
  AI Studio, Events, Momentum: Vimeo.  Thaalkaathi: YouTube.
  Momentum currently embeds the same Vimeo film as Events, as on the Framer page.

Fonts
  Geist, loaded from Google Fonts.
