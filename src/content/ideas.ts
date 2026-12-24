/** The ideas flying in the hero. Order = plane numbers (01, 02 ...). Adding an idea = adding one entry. */

export type Fact = readonly [label: string, value: string | readonly string[]];
export type Media = { src: string; w: number; h: number; alt: string; caption: string; wide?: boolean; /** a logo: shown small on a white card */ logo?: boolean };
/** A dated status note with the exact words of its source, e.g. why a project stopped. */
export type Notice = { label: string; text: string; quote: string; by: string; date: string; sourceUrl: string; sourceLabel: string };
export type Idea = {
  slug: string;
  title: string;
  year: string; // "—" when undated
  line: string; // one-line summary for the list
  lede: string;
  facts: readonly Fact[];
  url?: string;
  urlLabel?: string;
  icon?: string;
  /** One line that matters most, shown large under the lede. */
  highlight?: string;
  notice?: Notice;
  media?: readonly Media[];
};

export const IDEAS: readonly Idea[] = [
  {
    slug: "econsul", title: "eConsul", year: "2022", line: "Georgia's largest visa and immigration tech startup.",
    icon: "ideas/econsul-icon.png", url: "https://econsul.io/en", urlLabel: "econsul.io",
    lede: "Founded and scaled the largest visa and immigration tech startup in Georgia to $500K+ annual revenue and 22 employees, profitable within 3 months.",
    facts: [
      ["Role", "🚀 Co-Founder · 💡 Head of Product"],
      ["Scale", "$500K+ annual revenue · 22 employees · 10K+ users surveyed"],
      ["Quality", "NPS 79 · 17% fewer application errors · 30% faster Time-to-Yes"],
      ["Recognition", [
        "Winner, Tourism Tech Innovation · National Tourism Awards Georgia (2026)",
        "Winner, Tourism Tech Innovation of the Year (2024)",
        "GITA top startup, $60K grant (2022)",
        "Start-up Challenge winner: TBC Bank’s internal competition among employees (2021)",
      ]],
    ],
    media: [
      { src: "ideas/econsul-team.jpg", w: 1400, h: 934, alt: "The eConsul team, about twenty people, posing together in a sunlit forest", caption: "The eConsul team", wide: true },
      { src: "ideas/econsul-nta-2026.jpg", w: 900, h: 1125, alt: "National Tourism Awards Georgia 2026 poster naming eConsul a nominee for Tourism Tech Innovation", caption: "Nominated, then won: Tourism Tech Innovation · National Tourism Awards Georgia 2026" },
    ],
  },
  {
    slug: "ephoto", title: "ePhoto.AI", year: "2024", line: "A digital photo booth in your pocket: official ID photos in under a minute.",
    url: "https://ephoto.ai/", urlLabel: "ephoto.ai",
    lede: "A digital photo booth in your pocket. ePhoto.AI turns an everyday portrait into an official document photo: it removes the background, fits the photo to each country's rules and checks compliance before you download, all in under a minute. Built from scratch as a daughter startup of eConsul.",
    facts: [
      ["Role", "🚀 Co-Founder · 💡 Head of Product"],
      ["Traction", "8,000+ headshots processed · 8K+ users in the first year"],
      ["Coverage", "Passports, visas and IDs for 200+ countries"],
      ["Speed", "Under a minute from photo to preview"],
      ["Tech", "ML background removal and auto-sizing (CTO: Grigol)"],
      ["Principles", "Private by design · Clear compliance feedback · Digital + print ready"],
      ["How it works", [
        "Pick the country and document",
        "Upload an everyday portrait",
        "The background is removed and the photo is sized to the rules",
        "Review plain-language checks for background, position and quality",
        "Pay and download, ready for digital or print",
      ]],
    ],
    media: [{ src: "ideas/ephoto-booth.jpg", w: 1600, h: 909, alt: "ePhoto.AI promo: a phone showing a portrait framed as an ID photo, with the line Digital photo booth in your pocket", caption: "Digital photo booth in your pocket" }],
  },
  {
    slug: "greencard", title: "greencard.ge", year: "—", line: "Fill & Win: the US Green Card lottery in one place.",
    url: "https://greencard.ge/en", urlLabel: "greencard.ge",
    lede: "Everything you need for the US Green Card lottery in one place: fill out the application, take the official photo on your phone, and pay. The mission is to make the lottery accessible to everyone and create equal opportunities with technology. A sub-business of eConsul.",
    highlight: "The project that got me to the USA: I was its beta tester, and I won the Green Card.",
    notice: {
      label: "Why it stopped",
      text: "In December 2025 the US government paused the Diversity Visa (Green Card) lottery, so greencard.ge stopped taking applications.",
      quote: "At President Trump’s direction, I am immediately directing USCIS to pause the DV1 program to ensure no more Americans are harmed by this disastrous program.",
      by: "Kristi Noem, US Secretary of Homeland Security",
      date: "19 December 2025",
      sourceUrl: "https://x.com/Sec_Noem/status/2001873077089767435",
      sourceLabel: "Statement on X",
    },
    facts: [
      ["Role", "🚀 Co-Founder · 💡 Head of Product"],
      ["Traction", "10K+ users"],
      ["Tagline", "Fill & Win"],
      ["Press", "Featured in Forbes Georgia and Entrepreneur Georgia"],
      ["How it works", [
        "Fill out the application once and reuse it every year until you win",
        "Take the official photo at home with your phone",
        "Pay, and get status checks and support for winners",
      ]],
    ],
    media: [
      { src: "ideas/greencard-home.jpg", w: 1400, h: 802, alt: "greencard.ge home page: “Complete & Win” headline, a Submit button, and the Statue of Liberty drawing a flag from a lottery box", caption: "greencard.ge · Complete & Win", wide: true },
      { src: "ideas/greencard-logo.svg", w: 277, h: 39, alt: "greencard.ge logo", caption: "The greencard.ge logo", logo: true },
    ],
  },
  {
    slug: "ideasky", title: "IDEA SKY", year: "2026", line: "A public sky of ideas: share one, and watch it grow from paper plane to bird.",
    url: "https://rezoro05.github.io/IDEASKY/", urlLabel: "IDEA SKY",
    lede: "A public sky over the New York skyline. Anyone can fold an idea into a paper plane and send it up; others catch it, like it and comment. As its author brings it to life, the idea moves from Idea to In Progress to Live, and it changes form as it grows: a paper plane, then an airplane, then a bird.",
    facts: [
      ["Role", "Builder"],
      ["Status", "Live, 2026"],
      ["Origin", "Grew out of the public idea board that first flew on this site"],
      ["Tech", "Astro + TypeScript · Supabase · unit and browser tests"],
      ["How it works", [
        "Fold an idea into a paper plane and send it into the sky",
        "Anyone can catch it, read it, like it, comment, or share a link to it",
        "The author moves it from Idea to In Progress to Live and posts dated updates",
        "Each stage flies as its own form: paper plane, airplane, bird",
      ]],
    ],
    media: [
      { src: "ideas/ideasky-sky.jpg", w: 1400, h: 875, alt: "IDEA SKY home page: paper planes, airplanes and a bird labelled Idea1 to Idea5 flying over an illustrated New York skyline, with a Share Your Idea button", caption: "IDEA SKY · ideas in flight over New York", wide: true },
      { src: "ideas/ideasky-idea.jpg", w: 960, h: 540, alt: "An opened idea card: Idea4, a stage track at In Progress between Idea and Live, the idea text, its author and date, and like, comment and share buttons", caption: "An idea in progress, with likes, comments and sharing" },
    ],
  },
  {
    slug: "vinyl", title: "Vinyl Scanner", year: "2026", line: "Photograph a record cover, get the album, its tracks by side, and one tap to play it.",
    url: "https://rezoro05.github.io/Vinyl-Scanner-/", urlLabel: "Vinyl Scanner",
    lede: "Point your phone at a record cover and Vinyl Scanner tells you what it is: the album, its track list by side (A1, B2…), and one-tap links to play it on the service you use. Built to feel like a native app on the phone, for digging through crates.",
    facts: [
      ["Role", "Builder"],
      ["Status", "Live, 2026"],
      ["Tech", "AI cover recognition (Google Gemini) · track lists from MusicBrainz · Cloudflare Worker relay · GitHub Pages"],
      ["How it works", [
        "Scan a cover with the camera, pick a photo, or type the artist and album",
        "AI identifies the album; the real track list comes from MusicBrainz, sorted by side",
        "Play on Spotify, Apple Music, YouTube Music, YouTube, Amazon Music, Tidal, Deezer, SoundCloud or Bandcamp, switching without rescanning",
        "History keeps your last 100 records, with the date scanned",
      ]],
    ],
    media: [
      { src: "ideas/vinyl-app.jpg", w: 1400, h: 940, alt: "Two phone screens of Vinyl Scanner: the home screen with a yellow Kind of Blue example cover and a Scan a cover button, and the result screen with Play on Spotify and the track list by side A and side B", caption: "Vinyl Scanner · scan, then play by side", wide: true },
      { src: "ideas/vinyl-logo.svg", w: 64, h: 64, alt: "Vinyl Scanner logo: a black record inside a yellow scan frame", caption: "The Vinyl Scanner logo", logo: true },
    ],
  },
];

/** Ideas kept for later but not shown anywhere (no plane, page, list or sitemap entry). Move one into IDEAS to publish it. */
export const PARKED_IDEAS: readonly Idea[] = [
  {
    slug: "momo", title: "Momo", year: "2018", line: "Hackathon winner at Idea for Tbilisi.",
    lede: "Winning project at the Idea for Tbilisi 2018 hackathon. Full write-up coming.",
    facts: [["Result", "1st place, Idea for Tbilisi 2018 · 3,000 GEL prize"], ["Status", "Details to be added"]],
    media: [{ src: "about/award-idea-for-tbilisi-2018.jpg", w: 720, h: 960, alt: "Two team members holding the Idea for Tbilisi first-place cheque for 3,000 GEL in front of an Innovation wall", caption: "Idea for Tbilisi 2018 · 1st place" }],
  },
];

export const IDEA_SLUGS = IDEAS.map((i) => i.slug);
export const ideaBySlug = (slug: string): Idea | undefined => IDEAS.find((i) => i.slug === slug);
