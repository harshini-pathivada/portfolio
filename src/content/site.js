// ============================================================
// ALL SITE TEXT LIVES HERE. Edit the words between the quotes.
// Anything marked [FILL IN] is a placeholder you still need to supply.
// (Mirrors content.md.)
// ============================================================

export const nav = [
  { label: "home", href: "#home" },
  { label: "timeline", href: "#timeline" },
  { label: "work", href: "#work" },
  { label: "contact", href: "#contact" },
];

export const hero = {
  name: "HARSHINI PATHIVADA",
  // The blurb is split in two only so the first sentence can be bold on phones.
  // On desktop they read as one paragraph.
  blurbLead: "A brand strategist, creative lead, and data-minded marketer.",
  blurbRest:
    "I specialize in turning audience insights into visual identities, campaigns, and content that connects, backed by a data science and business background.",
  image: "/images/photostrip-portfolio.png",
  imageAlt: "Portrait of Harshini Pathivada",
};

// Words in the timeline that become links. Add a line here to link another word.
export const timelineLinks = {
  Wolomi: "https://wolomi.com/",
  Tactus: "https://www.tactusmusic.com/",
  "Women’s Interdisciplinary Society on Entrepreneurship": "https://www.northeasternwise.com/",
};

export const timeline = [
  {
    year: "2026",
    photo: { src: "/images/portfolio-image1.jpg", alt: "Polaroid portrait of Harshini Pathivada against a purple gradient", tilt: 3 },
    entries: [
      "Global Sourcing & Procurement, IT Category Management Co-op at TJX Companies",
      "VP of WeBrand (Women’s Interdisciplinary Society on Entrepreneurship)",
      "Brand Manager for Treble on Huntington",
    ],
  },
  {
    year: "2025",
    photo: { src: "/images/portfolio-image2.jpg", alt: "Polaroid portrait of Harshini Pathivada in a red velvet dress on a stool", tilt: -3 },
    entries: [
      "Data Analyst Co-op at D’Amore McKim School of Business",
      "Entrepreneur Intern at Wolomi, a maternal health platform",
      "Content Strategist at Scout for Tactus, wearable music-feeling technology",
      "Brand Manager for Treble on Huntington",
    ],
  },
  {
    year: "2024",
    photo: { src: "/images/portfolio-image3.jpg", alt: "Polaroid portrait of Harshini Pathivada smiling, seated in wide-leg jeans", tilt: 2 },
    entries: ["HP Tech Ventures Corporate VC & Business Analytics Externship"],
  },
];

export const work = {
  heading: "my latest work",
  projects: [
    {
      id: "depop",
      layout: "demo", // button only: the playable demo lives at /depop
      // DRAFT COPY: written from the demo itself. Edit freely.
      title: "Depop Clickable Prototype Ideas",
      subtitle: "Personal project",
      // Shown only at the bottom of the full card, not on the cover.
      footnote: "Independent concept, not affiliated with Depop",
      goal: "Friends already send each other screenshots of listings and ask “should I?” in the group chat. I designed two Depop features that make that conversation part of the app, and built them as tappable prototypes inside a Depop-style phone.",
      approach: [
        "Closet board: a host starts a Closet, friends join by link, and everyone adds listings and reacts on one shared board, with the group’s favorite surfaced.",
        "Fit check: friends vote privately on up to three looks, the result is revealed together, and it turns into a shareable card.",
        "Built both as working demos with scripted friends, using a dark UI that matches the Depop app.",
      ],
      images: [{ src: "/images/depop-cover.jpg", alt: "The Depop feature ideas demo: a dark Depop-style home feed with Closet and Fit check stickers" }],
      button: { label: "Try the demo ↗", url: "/depop/", sameTab: true },
      results: [],
    },
    {
      id: "muse",
      layout: "slideshow", // "slideshow" = arrows, "grid" = 2x2 screenshots
      title: "MUSE Remix EP: Visual Identity & Social Campaign",
      subtitle: "Treble on Huntington × DJ Bala Studio",
      goal: "Treble on Huntington teamed up with DJ Bala Studio on a remix EP, and the campaign needed to introduce the collaboration to both audiences. The challenge was creating a look that kept the group’s polished brand while feeling trendier and more eye-catching, with DJ Bala’s branding woven in.",
      approach: [
        "I blended Treble’s polished brand with a bolder, more current style and wove in DJ Bala’s branding.",
        "Built a cohesive purple palette across the cover art, track cards, and promo posts, anchored by the “muse” logotype and disco-ball textures.",
        "Created track-by-track content, with a dedicated card for each song, plus a ticket/receipt-style flatlay for the “coming soon” announcement.",
        "Created a rollout plan over the course of a week, adding story posts, countdown, and release-day push.",
      ],
      // Slideshow images, in order. Files must exist in /public/images.
      images: [
        { src: "/images/muse-1-cover.jpg", alt: "Woman holding the “muse” cover art" },
        { src: "/images/muse-2-flatlay.jpg", alt: "Ticket/receipt flatlay with disco ball and phone showing 10.25.25" },
        { src: "/images/muse-3-track1.jpg", alt: "Track 1 card, “Di Mi Nombre”" },
        { src: "/images/muse-4-track2.jpg", alt: "Track 2 card, “Wisteria”" },
        { src: "/images/muse-5-track3.jpg", alt: "Track 3 card, “Oscar Winning Tears”" },
        { src: "/images/muse-6-remix.jpg", alt: "“muse” cover art, the remix" },
      ],
      results: ["6.12% overall Instagram engagement rate", "17K campaign views"],
    },
    {
      id: "redshift",
      layout: "slideshow",
      title: "REDSHIFT EP: Visual Identity, Cover Art & Music Video Promo",
      subtitle: "Treble on Huntington",
      goal: "The EP needed a visual identity that matched the EP’s story and a rollout that built attention for the music video release. The challenge was turning an arc from disorientation to clarity into something people could see in the cover art, the photoshoot, and the promo content.",
      approach: [
        "Built the creative direction around two ideas: the astrophysical phenomenon of redshift, paired with red string mythology.",
        "Designed the photoshoot concept to mirror the EP’s arc, moving from disorientation to clarity.",
        "Led the cover art and the overall visual identity for the EP.",
        "Edited 4 music video clips to promote the MV release.",
      ],
      images: [
        { src: "/images/redshift-1-cover.jpg", alt: "REDSHIFT cover art with red string and hands" },
        { src: "/images/redshift-2.jpg", alt: "Photoshoot frame: hands with red string" },
        { src: "/images/redshift-3.jpg", alt: "Photoshoot frame: hands with red string, close-up" },
        { src: "/images/redshift-4.jpg", alt: "Photoshoot frame: red string wrapped on hand" },
      ],
      // Video file is in /public/video. (To use a YouTube/Vimeo embed instead, set embedUrl.)
      videos: [
        {
          file: "/video/redshift-teaser.mp4", // local backup copy (used only if embedUrl is empty)
          embedUrl: "https://www.youtube.com/embed/rsCIue5B9KY?rel=0",
          thumbnail: "/images/redshift-video-thumb.jpg", // a frame taken from the video itself
          thumbnailAlt: "Thumbnail from the REDSHIFT music video teaser",
        },
      ],
      results: ["13K+ combined views across 4 music video clips", "11K views on the social media campaign"],
    },
    {
      id: "treble-site",
      layout: "grid",
      title: "Treble on Huntington Website: A Redesign",
      subtitle: "Treble on Huntington",
      goal: "I was tasked with redesigning the group’s website so it works as one place to get to know Treble, find our music, book us for gigs, and get audition information. It needed to serve three audiences at once: prospective members, people booking us, and fans.",
      approach: [
        "Organized the site around the group’s key jobs, with one page each for music, members, auditions, and booking, all reachable from a simple five-link nav.",
        "Built the look on a purple palette that matches the group’s EP artwork, so the website feels like part of the same brand.",
        "Added a booking form (name, email, event details) so inquiries come in without needing an email back-and-forth.",
      ],
      // Grid of 4 website screenshots
      images: [
        { src: "/images/site-1-home.jpg", alt: "Treble on Huntington website: homepage" },
        { src: "/images/site-2-music.jpg", alt: "Treble on Huntington website: music page" },
        { src: "/images/site-3-members.jpg", alt: "Treble on Huntington website: members page" },
        { src: "/images/site-4-bookings.jpg", alt: "Treble on Huntington website: bookings page" },
      ],
      button: { label: "Visit live site ↗", url: "https://trebleonhuntington.com" },
      results: ["1,600+ views", "10+ bookings from the site"],
    },
    {
      id: "tactus",
      layout: "videos", // no image slideshow: just the videos below
      title: "Tactus: Content Strategy for Inclusive Storytelling",
      subtitle: "Scout × Tactus",
      goal: "As a Content Strategist at Scout, I developed a research-backed content framework for Tactus, a wearable music-feeling technology company, focused on inclusive, disability-sensitive storytelling.",
      approach: [
        "Developed a research-backed content framework focused on inclusive, disability-sensitive storytelling.",
        "Analyzed top-performing Instagram and TikTok videos to identify trends in format, pacing, and structure.",
        "Applied those insights to shape interview testimonials around a clear hook, context, and narrative arc.",
        "Paired the testimonials with on-brand trending audio.",
      ],
      images: [],
      videos: [
        {
          file: "/video/tactus-andre.mp4",
          embedUrl: "https://www.youtube.com/embed/UfQBNLK_eVM?rel=0",
          portrait: true, // YouTube Short (tall video)
          thumbnail: "/images/tactus-andre-thumb.jpg", // a frame taken from the video itself
          thumbnailAlt: "Thumbnail from the Andre interview video",
        },
        {
          file: "/video/tactus-maya.mp4",
          embedUrl: "https://www.youtube.com/embed/FD77FtHGlic?rel=0",
          portrait: true, // YouTube Short (tall video)
          thumbnail: "/images/tactus-maya-thumb.jpg", // a frame taken from the video itself
          thumbnailAlt: "Thumbnail from the Maya interview video",
        },
      ],
      results: [], // none for this project (per content.md): no Results section is shown
    },
    {
      id: "trust-network",
      layout: "presentation", // shows the PDF deck below instead of a slideshow
      title: "Trust Network: A Pitch for WISE WeBuild 2026",
      subtitle: "WISE WeBuild 2026",
      goal: "Online shopping has a trust problem. Influencer marketing is growing through TikTok Shop, affiliate links, and sponsorships, so reviews are becoming monetized and shoppers can’t tell what’s genuine. I pitched Trust Network, a personalized trust network for smarter buying decisions, to give people curated, trustworthy insights instead of hundreds of reviews to sort through.",
      approach: [
        "Defined the problem: college students, online shoppers, and social media users cross-check multiple platforms and still feel unsure.",
        "Pitched Trust Network, a community platform and browser extension that shows recommendations from a trust circle, verified real-user reviews, and transparency signals such as sponsored content and long-term use.",
        "Proposed AI that filters reviews from people with similar profiles.",
        "Positioned it against current options: influencers (biased), Amazon reviews (manipulated), and Reddit (unstructured).",
        "Planned next steps: user interviews to understand trust behaviors, identify which signals make reviews feel authentic, and test the early concept with college students and frequent online shoppers.",
      ],
      images: [],
      // Card cover = the title slide of the deck ("contain" shows the whole slide, uncropped)
      cover: { src: "/images/trust-network-cover.jpg", alt: "Title slide of the Trust Network pitch deck", fit: "contain" },
      presentation: {
        pdf: "/trust-network-pitch.pdf", // file lives in /public
      },
      results: [], // none for this project (per content.md): no Results section is shown
    },
  ],
  labels: {
    goal: "THE GOAL:",
    approach: "MY APPROACH:",
    results: "RESULTS:",
    open: "View more +", // small hint on each preview card (my wording: change freely)
    close: "Close",
    openPdf: "Open the full presentation (PDF) ↗", // my wording: change freely
  },
};

export const skills = {
  heading: "skills",
  // Grouped tags: content.md lists only these tools plus certifications.
  groups: [
    { name: "Tools", tags: ["Figma", "Canva", "CapCut", "Adobe", "Excel", "SQL", "Tableau", "Python", "Claude", "ChatGPT", "Gemini"] },
    {
      name: "Certifications",
      tags: [
        "INSIDE LVMH Certificate – Creation & Branding, Operations & Supply Chain (2025)",
        "Lean Six Sigma Yellow Belt (2026, TJX Companies)",
        "HubSpot Social Media Marketing",
        "AWS Cloud Practitioner",
        "PCEP Python Programmer",
      ],
    },
  ],
};

export const contact = {
  heading: "contact me",
  email: "harshini.pathivada@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshinipathivada/",
};

export const footer = "© 2026 Harshini Pathivada";
