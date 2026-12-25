import type {
  Project,
  ProjectCard,
  ProjectSlug,
  Variant,
  VariantId,
} from "./types";

import croniumCanvas from "@/assets/projects/cronium/cronium-canvas.png";
import croniumDashboard from "@/assets/projects/cronium/cronium-dashboard.png";
import croniumEditor from "@/assets/projects/cronium/cronium-editor.png";
import croniumRun from "@/assets/projects/cronium/cronium-run.png";

import familyArchiveLetter from "@/assets/projects/family-archive/family-archive-letter.png";
import familyArchiveMedia from "@/assets/projects/family-archive/family-archive-media.png";
import familyArchiveProfile from "@/assets/projects/family-archive/family-archive-profile.png";
import familyArchiveTree from "@/assets/projects/family-archive/family-archive-tree.png";

import tradingHero from "@/assets/projects/trading-platforms/trading-platforms_hero.png";
import northLaptop from "@/assets/projects/trading-platforms/38North_laptop.png";
import oracleLaptop from "@/assets/projects/trading-platforms/oracle-insights_laptop.png";
import tradelabAnalytics from "@/assets/projects/trading-platforms/tradelab-analytics.png";
import tradelabMonitoring from "@/assets/projects/trading-platforms/tradelab-monitoring.png";
import tradelabOverview from "@/assets/projects/trading-platforms/tradelab-overview.png";
import tradelabPositions from "@/assets/projects/trading-platforms/tradelab-positions.png";
import tradelabResearch from "@/assets/projects/trading-platforms/tradelab-research.png";
import tradelabStrategy from "@/assets/projects/trading-platforms/tradelab-strategy.png";

import ayaAdminArrange from "@/assets/projects/freelance/aya-admin-arrange.jpg";
import ayaAdminGalleries from "@/assets/projects/freelance/aya-admin-galleries.jpg";
import ayaAdminNews from "@/assets/projects/freelance/aya-admin-news.jpg";
import ayaAdminPhoto from "@/assets/projects/freelance/aya-admin-photo.jpg";
import ayaAdminPost from "@/assets/projects/freelance/aya-admin-post.jpg";
import ayaGallery from "@/assets/projects/freelance/aya-gallery.jpg";
import ayaGrid from "@/assets/projects/freelance/aya-grid.jpg";
import ayaPhoneGallery from "@/assets/projects/freelance/aya-phone-gallery.jpg";
import ayaPhoneStillLife from "@/assets/projects/freelance/aya-phone-still-life.jpg";
import ayaSearch from "@/assets/projects/freelance/aya-search.jpg";
import ayaSingle from "@/assets/projects/freelance/aya-single.jpg";
import ayaStillLife from "@/assets/projects/freelance/aya-still-life.jpg";

import multicamHero from "@/assets/projects/multicam/multicam.png";
import multicam2 from "@/assets/projects/multicam/multicam2.gif";
// Despite the original .gif extension, this file is an AVIF image sequence.
import multicam3 from "@/assets/projects/multicam/multicam3.avif";
import multicam4 from "@/assets/projects/multicam/multicam4.gif";
import multicam5 from "@/assets/projects/multicam/multicam5.gif";
import multicamRig0 from "@/assets/projects/multicam/MultiCam_0.jpg";
import multicamRig1 from "@/assets/projects/multicam/MultiCam_1.jpg";

// Fictional data in the real apps. Cronium's jobs genuinely ran and FamilyArchive's
// Hartwell family is the demo archive its own marketing site shows.
const CRONIUM_CANVAS = {
  image: croniumCanvas,
  alt: "A Cronium workflow on the canvas, branching on success, failure and always",
  crisp: true,
};
const CRONIUM_DASHBOARD = {
  image: croniumDashboard,
  alt: "The Cronium dashboard, with event, execution and server counts above recent activity",
  crisp: true,
};
const CRONIUM_EDITOR = {
  image: croniumEditor,
  alt: "Editing a Python event's script in Cronium's code editor",
  crisp: true,
};
const CRONIUM_RUN = {
  image: croniumRun,
  alt: "A Cronium workflow run, with each step's status, duration and the data it passed on",
  crisp: true,
};

const FAMILY_ARCHIVE_TREE = {
  image: familyArchiveTree,
  alt: "The FamilyArchive family tree, with a person's details open beside it",
  crisp: true,
};
const FAMILY_ARCHIVE_MEDIA = {
  image: familyArchiveMedia,
  alt: "The FamilyArchive media library: portraits, letters, certificates and postcards",
  crisp: true,
};
const FAMILY_ARCHIVE_LETTER = {
  image: familyArchiveLetter,
  alt: "A scanned letter in FamilyArchive above the text read from it by OCR",
  crisp: true,
};
const FAMILY_ARCHIVE_PROFILE = {
  image: familyArchiveProfile,
  alt: "A person's profile in FamilyArchive's dark theme, with the media they are tagged in",
  crisp: true,
};

const TRADELAB_OVERVIEW = {
  image: tradelabOverview,
  alt: "TradeLab strategies overview with simulated Net P&L, capital deployed across Alpaca, Robinhood and Kalshi, and a table of strategies with 30-day sparklines",
  crisp: true,
};
const TRADELAB_ANALYTICS = {
  image: tradelabAnalytics,
  alt: "TradeLab analytics dashboard with cards for ROI, win rate and fees above charts of cumulative P&L, daily P&L and capital deployed",
  crisp: true,
};
const TRADELAB_STRATEGY = {
  image: tradelabStrategy,
  alt: "A TradeLab strategy page for a large-cap momentum strategy, with run-state controls, execution metrics and a P&L chart",
  crisp: true,
};
const TRADELAB_POSITIONS = {
  image: tradelabPositions,
  alt: "TradeLab positions page listing stocks, ETFs, multi-leg options spreads and an event contract, each with its unrealized P&L",
  crisp: true,
};
const TRADELAB_RESEARCH = {
  image: tradelabResearch,
  alt: "TradeLab inefficiency research candidate pipeline showing stage-gate counts and scored strategy candidates",
  crisp: true,
};
const TRADELAB_MONITORING = {
  image: tradelabMonitoring,
  alt: "TradeLab monitoring page showing host resources and the health, CPU and memory of each trading service",
  crisp: true,
};

// The site first, then the admin behind it. The Portraits grid isn't first because
// the hero already shows it.
const AYA_SHOTS = [
  {
    image: ayaStillLife,
    alt: "Aya Brackett's Still Life page, with each gallery named beneath its cover",
    crisp: true,
  },
  {
    image: ayaSingle,
    alt: "A single portrait on Aya Brackett's site, with its caption and place in the gallery",
    crisp: true,
  },
  {
    image: ayaSearch,
    alt: "Search results for flower on Aya Brackett's site",
    crisp: true,
  },
  {
    image: ayaGallery,
    alt: "The Portraits gallery on Aya Brackett's site, a three-column photo grid",
    crisp: true,
  },
  {
    image: ayaPhoneGallery,
    alt: "The Portraits gallery on a phone",
    crisp: true,
  },
  {
    image: ayaPhoneStillLife,
    alt: "The Still Life galleries on a phone",
    crisp: true,
  },
  {
    image: ayaAdminArrange,
    alt: "The admin showing galleries as visitors see them, ready to drag into a new order",
    crisp: true,
  },
  {
    image: ayaAdminGalleries,
    alt: "The admin's list of galleries, with controls for thumbnails, photos and deleting",
    crisp: true,
  },
  {
    image: ayaAdminPhoto,
    alt: "Editing a photo's caption, order and search tags in the admin",
    crisp: true,
  },
  {
    image: ayaAdminNews,
    alt: "The admin's news page, with a published post and its edit controls",
    crisp: true,
  },
  {
    image: ayaAdminPost,
    alt: "Editing a news post in the admin's rich text editor",
    crisp: true,
  },
];

export const projects: Project[] = [
  {
    slug: "cronium",
    title: "Cronium",
    description:
      "A self-hosted automation platform that schedules scripts, chains them into workflows, and runs them on your own servers.",
    hero: {
      kind: "product",
      main: CRONIUM_CANVAS,
      left: CRONIUM_DASHBOARD,
      right: CRONIUM_EDITOR,
    },
    titleOffset: { top: 875, left: -146 },
    card: {
      kicker: "Open source · Self-hosted",
      blurb:
        "A self-hosted automation platform for scheduling and monitoring scripts.",
    },
    framing: {
      data: {
        card: {
          kicker: "Open source · Self-hosted",
          blurb:
            "A self-hosted platform for scheduling and monitoring recurring data jobs.",
        },
      },
    },
    blocks: [
      {
        kind: "prose",
        title: "Summary",
        paragraphs: [
          "Cronium is a self-hosted automation platform. It schedules scripts written in Python, Node.js or Bash, chains them into workflows, and runs them inside isolated containers or on your own machines over SSH.",
          "A visual workflow builder branches on success, failure or a condition the script sets, and runs independent branches in parallel. Logs stream in real time, every execution is kept, and failures notify Slack, Discord, Teams or email.",
        ],
        cta: { label: "Visit the website →", href: "https://cronium.app" },
      },
      {
        kind: "stack",
        title: "Stack",
        columns: [
          ["TypeScript", "Next.js", "React"],
          ["Go", "PostgreSQL", "Shell"],
          ["Docker", "Docker Compose", "SSH"],
        ],
      },
      {
        kind: "carousel",
        variant: "single",
        label: "Cronium screenshots",
        images: [
          CRONIUM_DASHBOARD,
          CRONIUM_EDITOR,
          CRONIUM_RUN,
          CRONIUM_CANVAS,
        ],
      },
      {
        kind: "prose",
        title: "Security",
        paragraphs: [
          "Credentials are encrypted at rest and execution payloads are signed, so a runner only accepts work from the orchestrator it trusts. Roles are enforced on the server rather than in the interface, and API tokens allow events, workflows, servers and variables to be managed programmatically.",
        ],
      },
      {
        kind: "repoLink",
        title: "Github",
        label: "Cronium",
        href: "https://github.com/addison-moore/cronium",
      },
    ],
    nextAlign: "centered",
  },

  {
    slug: "family-archive",
    title: "FamilyArchive",
    description:
      "A free, self-hosted home for a family's tree, photos, home movies and scanned letters — searchable and private by default.",
    hero: {
      kind: "product",
      main: FAMILY_ARCHIVE_TREE,
      left: FAMILY_ARCHIVE_MEDIA,
      right: FAMILY_ARCHIVE_LETTER,
    },
    titleOffset: { top: 875, left: -256 },
    card: {
      kicker: "Open source · Self-hosted",
      blurb: "A private, self-hosted home for a family's photos and history.",
    },
    framing: {
      data: {
        card: {
          kicker: "Open source · Self-hosted",
          blurb:
            "A self-hosted archive that imports, merges and searches structured family records.",
        },
      },
    },
    blocks: [
      {
        kind: "prose",
        title: "Summary",
        paragraphs: [
          "FamilyArchive is a free, open-source, self-hosted home for a family's tree, photos, home movies and scanned letters — searchable, taggable and private by default. There is no company account, no cloud sync and no telemetry.",
          "Families import an existing tree from Ancestry, FamilySearch or Gramps over GEDCOM, and overlapping imports can be merged person by person. Scanned letters and certificates run through on-device OCR so the names inside them become searchable.",
        ],
        cta: {
          label: "Visit the website →",
          href: "https://family-archive.net",
        },
      },
      {
        kind: "stack",
        title: "Stack",
        columns: [
          ["TypeScript", "Next.js", "React"],
          ["Drizzle ORM", "PostgreSQL", "React Flow"],
          ["Docker", "Docker Compose", "S3-compatible storage"],
        ],
      },
      {
        kind: "carousel",
        variant: "single",
        label: "FamilyArchive screenshots",
        images: [
          FAMILY_ARCHIVE_MEDIA,
          FAMILY_ARCHIVE_LETTER,
          FAMILY_ARCHIVE_PROFILE,
          FAMILY_ARCHIVE_TREE,
        ],
      },
      {
        kind: "prose",
        // Short enough for the label column on a phone.
        title: "Teams",
        paragraphs: [
          "Admins and editors change things directly while contributors submit suggestions for an editor to review, and an audit log records what changed. Face detection runs locally, originals are never modified, and media lives on local disk or any S3-compatible storage.",
        ],
      },
      {
        kind: "repoLink",
        title: "Github",
        label: "FamilyArchive",
        href: "https://github.com/addison-moore/FamilyArchive",
      },
    ],
    nextAlign: "centered",
  },

  {
    slug: "trading-platforms",
    title: "Trading Platforms",
    description:
      "Three proprietary trading platforms: TradeLab for quantitative research and automated execution, 38North for crypto arbitrage, and Oracle Insights for prediction-market alerting.",
    hero: {
      kind: "banner",
      image: tradingHero,
      alt: "A candlestick trading chart",
      overlayTitle: "Trading Platforms",
    },
    titleOffset: { top: 700, left: -348 },
    card: {
      kicker: "TradeLab · 38North · Oracle Insights",
      blurb:
        "Quantitative research, automated execution, crypto arbitrage and prediction-market alerting.",
    },
    framing: {
      data: {
        card: {
          kicker: "TradeLab · 38North · Oracle Insights",
          blurb:
            "Quantitative research pipelines, analytics dashboards and automated trading systems.",
        },
      },
    },
    blocks: [
      {
        kind: "prose",
        title: "Summary",
        paragraphs: [
          "I've built three proprietary trading platforms from the ground up — most recently TradeLab, alongside earlier systems for cryptocurrency arbitrage and prediction-market alerting.",
          "TradeLab is a quantitative research and automated trading platform for stocks, options and prediction markets. Strategy ideas are scored, graded and red-teamed in a structured research pipeline, backtested against recorded market data, then run in simulation, on paper or live.",
          "The execution engine is built around an auditable ledger. Every order passes per-venue risk gates, and the ledger is reconciled against each venue every two minutes. A real-time dashboard covers positions, P&L analytics and trading controls, and monitors the services and data feeds behind them. The screenshots below use simulated data.",
        ],
      },
      {
        kind: "carousel",
        variant: "single",
        label: "TradeLab screenshots",
        images: [
          TRADELAB_OVERVIEW,
          TRADELAB_ANALYTICS,
          TRADELAB_STRATEGY,
          TRADELAB_POSITIONS,
          TRADELAB_RESEARCH,
          TRADELAB_MONITORING,
        ],
      },
      {
        // Deliberately unlabelled: the original used an empty heading here to
        // keep this paragraph aligned with the one above.
        kind: "prose",
        title: "",
        paragraphs: [
          "38North is a trading platform for identifying arbitrage opportunities and automating trading strategies between multiple cryptocurrency exchanges. It was originally built to take advantage of the 'Kimchi Premium' between US and South Korean exchanges.",
        ],
      },
      {
        kind: "image",
        image: {
          image: northLaptop,
          alt: "Laptop displaying 38 North trading",
        },
      },
      {
        // Deliberately unlabelled: the original used an empty heading here to
        // keep this paragraph aligned with the one above.
        kind: "prose",
        title: "",
        paragraphs: [
          "Oracle Insights is an application for analyzing and automating trading on PredictIt. It allows for easy configuration of volatility and arbitrage alerts.",
        ],
      },
      {
        kind: "image",
        image: {
          image: oracleLaptop,
          alt: "Laptop displaying Oracle Insights",
        },
      },
      {
        kind: "stack",
        title: "Stack",
        columns: [
          ["Python", "FastAPI", "Rust", "SQLAlchemy"],
          ["TypeScript", "Next.js", "React", "Node.js"],
          ["PostgreSQL", "DuckDB", "Polars", "MongoDB"],
          ["Docker", "Caddy", "Express", "NGINX"],
        ],
      },
    ],
    nextAlign: "centered",
  },

  {
    slug: "freelance",
    title: "Freelance",
    description:
      "Freelance web development: bespoke sites with custom content management, including photographer Aya Brackett's portfolio.",
    hero: {
      kind: "site",
      title: "Freelance",
      kicker: "AyaBrackett.com",
      grid: {
        image: ayaGrid,
        alt: "Portraits in the photo grid on Aya Brackett's website",
      },
    },
    titleOffset: { top: 770, left: -168 },
    card: {
      kicker: "AyaBrackett.com",
      blurb:
        "Beautiful sites with custom CMS, built as a freelance web developer.",
    },
    blocks: [
      {
        kind: "prose",
        title: "Summary",
        paragraphs: [
          "As a freelance web developer I've created beautifully designed websites with custom content management to suit my clients needs.",
          "I recently built a new website for photographer, Aya Brackett. The site features a custom built admin panel that allows for easy editing and and drag and drop reorganization of galleries, photos, and blog posts.",
        ],
        cta: {
          label: "Visit the website →",
          href: "https://www.ayabrackett.com/",
        },
      },
      {
        kind: "carousel",
        variant: "single",
        label: "AyaBrackett.com screenshots",
        images: AYA_SHOTS,
      },
      {
        kind: "stack",
        title: "Stack",
        columns: [
          ["React", "React DnD", "Sass"],
          ["Parcel", "Babel", "Eslint"],
          ["MongoDB", "Express", "Node.js"],
          ["Google OAuth", "JWT"],
        ],
      },
    ],
    nextAlign: "centered",
  },

  {
    slug: "multicam",
    title: "Multicam",
    description:
      "Product design, prototyping and manufacturing of the Multicam, a synchronised multi-camera rig built for The Bosco.",
    hero: {
      kind: "banner",
      image: multicamHero,
      alt: "The Multicam rig",
    },
    titleOffset: { top: 585, left: -163 },
    card: {
      kicker: "The Bosco",
      blurb: "Designed, prototyped and built a synchronised multi-camera rig.",
    },
    blocks: [
      {
        kind: "prose",
        title: "Summary",
        paragraphs: [
          "As product designer for The Bosco I had the opportunity to conceptualize and create several new products, including the Multicam. As lead designer on this project, I engineered, prototyped and commissioned manufacturing of the Multicam. I worked with our developers to design an elegant software solution for aligning, syncing, and simultaneously firing all of the cameras.",
        ],
      },
      {
        kind: "gallery",
        images: [
          {
            image: multicam2,
            alt: "Animation captured with the Multicam",
            unoptimized: true,
          },
          {
            image: multicam3,
            alt: "Animation captured with the Multicam",
            unoptimized: true,
          },
          {
            image: multicamRig0,
            alt: "The Multicam rig set up in a studio",
          },
          {
            image: multicamRig1,
            alt: "The Multicam rig capturing a jump",
          },
          {
            image: multicam4,
            alt: "Animation captured with the Multicam",
            unoptimized: true,
          },
          {
            image: multicam5,
            alt: "Animation captured with the Multicam",
            unoptimized: true,
          },
        ],
      },
    ],
    nextAlign: "left",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const projectSlugs = projects.map(
  (project) => project.slug,
) as ProjectSlug[];

/** The variant's projects, in its order. */
export function getProjectsFor(variant: Variant): Project[] {
  return variant.projects
    .map((slug) => getProject(slug))
    .filter((project): project is Project => project !== undefined);
}

export function cardFor(project: Project, id: VariantId): ProjectCard {
  return project.framing?.[id]?.card ?? project.card;
}

export function descriptionFor(project: Project, id: VariantId): string {
  return project.framing?.[id]?.description ?? project.description;
}

/**
 * Where the trailing button goes. The last project in a variant returns to the
 * home page, every other one advances — which reproduces the original chain
 * for the full ordering, and stays correct for a narrowed one.
 */
export function projectNav(
  variant: Variant,
  slug: ProjectSlug,
): { href: string; label: string } {
  const index = variant.projects.indexOf(slug);
  const next = index === -1 ? undefined : variant.projects[index + 1];
  return next
    ? { href: `/${next}`, label: "Next Project →" }
    : { href: "/", label: "Back to Portfolio →" };
}
