import React, { useCallback, useState } from "react";
import { TbArrowUpRight, TbChevronDown, TbArrowsExchange, TbBraces, TbBrandOauth, TbBuildingBank, TbCoins, TbFileCheck, TbFileText, TbPlugConnected, TbServer2, TbTopologyStar3 } from "react-icons/tb";
import { SiClaude, SiZoho } from "react-icons/si";
import { motion } from "framer-motion";
import Section from "./Section";
import ProjectModal from "./ProjectModal";
import { EASE_OUT, viewportOnce } from "../lib/motion";

import BH1 from "../assets/img/projectsimg/BH1.webp";
import BH2 from "../assets/img/projectsimg/BH2.webp";
import BH3 from "../assets/img/projectsimg/BH3.webp";
import BH4 from "../assets/img/projectsimg/BH4.webp";
import BH5 from "../assets/img/projectsimg/BH5.webp";
import TS1 from "../assets/img/projectsimg/TS1.webp";
import TS2 from "../assets/img/projectsimg/TS2.webp";
import TS3 from "../assets/img/projectsimg/TS3.webp";
import VR1 from "../assets/img/projectsimg/VR1.webp";
import VR2 from "../assets/img/projectsimg/VR2.webp";
import VR3 from "../assets/img/projectsimg/VR3.webp";
import VR4 from "../assets/img/projectsimg/VR4.webp";
// Client work cannot be screenshotted, so its tiles carry stock photos of the
// field instead, under the Unsplash License. The photographers are credited
// in the README.
import StockFix from "../assets/img/projectsimg/stock-fix.webp";
import StockMcp from "../assets/img/projectsimg/stock-mcp.webp";
import StockFpr from "../assets/img/projectsimg/stock-fpr.webp";
import StockIp from "../assets/img/projectsimg/stock-ip.webp";

// Cards carry `summary`; `points` is the detail that opens in the dialog.
const professional = [
  {
    name: "JB FIX System",
    subtitle: "Private-Bank Order-Routing Connector (FIX 4.4)",
    category: "Integration engineering",
    role: "CRM Developer Associate",
    year: "2026",
    summary:
      "A runnable FIX 4.4 order-routing service connecting an external asset manager to a private bank through the Broadridge/NYFIX hub, built against the bank's Rules of Engagement: pre-trade validation, a persist-before-send pipeline, session recovery, and a tamper-evident audit trail.",
    tech: [
      "Python",
      "FIX 4.4",
      "QuickFIX/J",
      "quickfix",
      "Mutual TLS",
      "SQLite",
      "pytest",
    ],
    cover: {
      src: StockFix,
      alt: "Trader working figures on a calculator in front of market charts",
    },
    diagram: {
      nodes: [
        { Icon: TbBuildingBank, label: "Asset manager" },
        { Icon: TbArrowsExchange, label: "FIX 4.4", sub: "mutual TLS" },
        { Icon: TbTopologyStar3, label: "NYFIX hub" },
        { Icon: TbBuildingBank, label: "Private bank" },
      ],
      footnote: "validate → persist → send · SHA-256 hash-chained audit trail",
    },
    points: [
      "Engineered a runnable FIX 4.4 order-routing service connecting an external asset manager to a private bank via the Broadridge/NYFIX hub, conforming to the bank's FIX Rules of Engagement with pre-trade validation and a persist-before-send order pipeline.",
      "Implemented resilience and security: auto-reconnect with Order Status reconciliation, sequence gap-fill recovery, idempotent order handling, mutual-TLS transport, and a tamper-evident SHA-256 hash-chained audit trail.",
      "Evaluated production FIX engines (QuickFIX/J vs quickfix), added outbound rate-limiting and a Prometheus metrics/alerting endpoint, and proved the system end-to-end against a bank/NYFIX simulator with a 58-test automated suite.",
    ],
  },
  {
    name: "Enterprise MCP Connectors",
    subtitle: "Identity-Aware Integrations on Azure",
    category: "Cloud & identity",
    role: "CRM Developer Associate",
    year: "2026",
    summary:
      "Three Model Context Protocol connectors on Azure that expose enterprise systems to AI assistants under per-user identity and audit control. Microsoft Graph mail search, Purview eDiscovery, and Bexio accounting, each on least-privilege scopes with no long-lived secrets.",
    tech: [
      "Node.js",
      "Microsoft Azure",
      "Microsoft Graph",
      "Microsoft Entra ID",
      "OAuth 2.0",
      "Azure Key Vault",
      "GitHub Actions",
    ],
    cover: {
      src: StockMcp,
      alt: "Laptop on a desk showing an AI integration screen",
    },
    diagram: {
      nodes: [
        { Icon: SiClaude, label: "Claude" },
        {
          Icon: TbPlugConnected,
          label: "MCP server",
          sub: "Azure App Service",
        },
        { Icon: TbBrandOauth, label: "Entra ID", sub: "OAuth 2.0 · PKCE" },
        {
          Icon: TbServer2,
          label: "Enterprise APIs",
          sub: "Graph · Purview · Bexio",
        },
      ],
      footnote: "least-privilege scopes · per-user identity · audit logging",
    },
    connectors: [
      {
        name: "MWC Mail Search",
        desc: "Read-only email search across Exchange Online mailboxes via Microsoft Graph, secured with Microsoft Entra ID OAuth 2.0 (PKCE), an approved-user allowlist, and Exchange Online Application Access Policy scoping.",
      },
      {
        name: "MWC Purview eDiscovery",
        desc: "Full Purview eDiscovery workflow (case, KQL search, review set, tamper-evident export) across the tenant, with least-privilege app-only permissions, audit logging to Application Insights, and resilient retry/backoff on throttling.",
      },
      {
        name: "BexioMCP",
        desc: "Natural-language access to Bexio accounting data across 40 read and write tools, with Microsoft Entra ID OAuth 2.0 (PKCE), Azure Key Vault secret management, and GitHub Actions CI/CD for a zero-long-lived-secret deployment pipeline.",
      },
    ],
  },
  {
    name: "Financial Planning Report Automation",
    subtitle: "CRM-Driven Document Generation in Zoho",
    category: "Document automation",
    role: "IT Intern → CRM Developer Associate",
    year: "2026",
    summary:
      "End-to-end automation of the Financial Planning Report in Zoho: a Writer template driven by a Deluge function that maps CRM client records into a finished, adviser-ready document, extended across two regulatory regimes, each with its own template and business logic.",
    tech: ["Zoho CRM", "Zoho Writer", "Zoho Deluge", "Document automation"],
    cover: {
      src: StockFpr,
      alt: "Finance tracker and budget sheets on a desk",
    },
    diagram: {
      nodes: [
        { Icon: SiZoho, label: "CRM record" },
        { Icon: TbBraces, label: "Deluge function" },
        { Icon: TbFileText, label: "Writer template" },
        { Icon: TbFileCheck, label: "Client report" },
      ],
      footnote: "two regulatory regimes · conditional sections and pages",
    },
    points: [
      "Built the Financial Planning Report (FPR) generator end to end: a Zoho Writer template covering report layout, sections, field placement, and conditional pages, driven by a Deluge function that maps Zoho CRM client records into the finished document.",
      "Mapped CRM fields to Writer merge fields and validated the output against the existing Excel-based reports, correcting compounding and annual-versus-monthly calculations, and reviewing logs for template and computation faults.",
      "Generated beta reports across multiple client records rather than a single sample, and worked around Zoho Writer limits, chart configuration constraints and page breaks that produced blank pages.",
      "Revised retirement analysis and social retirement benefit handling on adviser feedback, separating automated values from those needing manual adviser input, then documented the template and function for handover.",
    ],
  },
  {
    name: "Investment Proposal Automation",
    subtitle: "Portfolio Proposals from CRM Holdings Data",
    category: "Document automation",
    role: "IT Intern → CRM Developer Associate",
    year: "2026",
    summary:
      "Automated generation of client investment proposals in Zoho, assembling portfolio structure, holdings, ISIN, KIID and factsheet data out of CRM into adviser-ready output, including multi-currency totals converted back to each holding's own currency rather than the account's.",
    tech: [
      "Zoho CRM",
      "Zoho Writer",
      "Zoho Deluge",
      "Multi-currency handling",
      "Document automation",
    ],
    cover: {
      src: StockIp,
      alt: "Adviser walking a client through portfolio charts and a report",
    },
    diagram: {
      nodes: [
        { Icon: SiZoho, label: "CRM holdings" },
        { Icon: TbBraces, label: "Deluge mapping" },
        { Icon: TbCoins, label: "Currency logic", sub: "base → original" },
        { Icon: TbFileCheck, label: "Proposal" },
      ],
      footnote: "portfolio · holdings · property · pension sections",
    },
    points: [
      "Analysed the investment proposal workflow end to end, covering portfolio structure, holdings, and the output advisers expect, then mapped the data fields needed to generate it.",
      "Mapped investment holdings, ISIN, KIID, and factsheet data across related Zoho CRM modules into the proposal template, so a proposal assembles from records already on file instead of manual re-entry.",
      "Validated the calculations behind the cash, investments, medium-term investments, property, and pension sections against the existing Excel references, correcting compounding and annual-versus-monthly errors.",
      "Fixed multi-currency handling so total asset values convert back to each holding's original currency rather than reporting everything in the account currency, and built multi-currency test cases before sign-off.",
      "Extended the automation across six investment providers, each with its own template and business logic, then documented the templates and left maintenance notes for handover.",
    ],
  },
];

const personal = [
  {
    name: "TechSelect",
    subtitle: "Job Board for Software, Web and Automation Work",
    category: "Full-stack web development",
    role: "Developer",
    year: "2026",
    summary:
      "A job board where freelancers are judged on evidence rather than keywords: an external portfolio, a GitHub, or project write-ups in the app. Matching runs semantically in both directions, so a brief finds developers and a developer finds briefs. Anyone may list; clients decide who to hire.",
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "pgvector",
      "Drizzle ORM",
      "Zod",
      "Vitest",
    ],
    images: [
      { src: TS1, alt: "The TechSelect landing page" },
      { src: TS2, alt: "How matching works, end to end" },
      { src: TS3, alt: "What the board is for, and who it is for" },
    ],
    points: [
      "Modelled the domain as 20 Postgres tables behind 42 row-level security policies, treating RLS as the authorization boundary rather than the middleware, so a bypassed route still cannot read rows it does not own.",
      "Built semantic matching on pgvector with Gemini embeddings and re-ranking, scored against a hand-labelled evaluation set so a change to the pipeline can be shown to help rather than assumed to.",
      "Moved ranking out of the request path entirely: a re-rank measured 238 seconds against a 300-second serverless cap, so rankings are precomputed hourly by a GitHub Action and a page with no cached ranking says so instead of waiting.",
      "Made every optional integration degrade to an honest empty state rather than an error, and shipped a health endpoint that reports not just which keys are set but whether the service-role key actually works — a gap that had hidden a fortnight of silently failed email.",
      "Removed the publish gate that required a bio and either a portfolio or two projects: thin profiles now rank badly rather than being refused a hearing, and a test asserts the old constraint stays absent so it cannot return by accident.",
    ],
    link: "https://techselect.vercel.app",
    repo: "https://github.com/codew3y/niche-job-board",
  },
  {
    name: "BarberHouse",
    subtitle: "Barbershop Booking Website",
    category: "Full-stack web development",
    role: "Developer",
    year: "2026",
    summary:
      "A booking site for a Quezon City barbershop: pick a barber, pick a service, pick a slot, and hold the chair with a 20% downpayment paid by QR. Availability is live per barber, and customers reschedule or cancel from their own dashboard instead of calling the shop.",
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "REST API",
      "Vercel",
    ],
    images: [
      { src: BH1, alt: "BarberHouse landing page" },
      { src: BH2, alt: "The menu, priced per barber" },
      { src: BH3, alt: "The three barbers, each bookable directly" },
      { src: BH4, alt: "Booking step one: barber and service" },
      { src: BH5, alt: "House rules: deposit, free moves and the grace period" },
    ],
    points: [
      "Built a three-step booking flow: barber and service, then date and time, then review and checkout, with each step gated on the one before it.",
      "Modelled pricing per barber rather than per service, so the same cut carries a different price and downpayment depending on whose chair it is.",
      "Generated live availability per barber in 15-minute slots, split across morning and afternoon, with service duration and buffers taken off the open times.",
      "Held chairs on a 20% downpayment paid by QR through GCash, Maya, or a bank app, confirmed automatically, with the balance settled at the shop.",
      "Gave customers an authenticated dashboard to reschedule or cancel on their own, releasing the slot back to the queue immediately, and served shop, staff, and service data over a versioned REST API so the site is not tied to one shop's content.",
    ],
    link: "https://barberhouseph.vercel.app",
    repo: "https://github.com/codew3y/barber-shop-system",
  },
  {
    name: "VistaVR",
    subtitle: "Virtual Reality Eye Testing Application",
    category: "Undergraduate capstone",
    role: "Developer",
    meta: "Capstone project",
    summary:
      "A mobile virtual reality application for digital vision assessment, used with a VR headset enclosure. Screens visual acuity, colour blindness, and astigmatism, with voice recognition for hands-free operation.",
    tech: ["Unity", "C#"],
    images: [
      { src: VR1, alt: "VistaVR title screen" },
      { src: VR2, alt: "Visual acuity chart rendered in the VR headset view" },
      { src: VR3, alt: "Screening test running in the virtual room" },
      { src: VR4, alt: "Test result record" },
    ],
    points: [
      "Created a mobile virtual reality (VR) application for digital vision assessment, used with a VR headset enclosure.",
      "Built visual acuity, colour blindness, and astigmatism screening, with voice recognition for hands-free operation and printable result records.",
    ],
    link: null,
  },
];

// A gallery of equal tiles, the picture doing the introducing: the screenshot
// (or, for client work, a stock photo of the field) fills the tile, and the name
// rides in on a bar from the bottom edge on hover. Touch screens have no hover,
// so there the bar simply stays up. A tile opens the project dialog.
//
// The tile does not pan its screenshot on hover. Ours are viewport captures,
// not full-page ones, so there is nothing below the fold to scroll to, and a
// tile that moves on its own pulls the eye off the one being read.

const FILTERS = [
  { key: "all", label: "All" },
  { key: "personal", label: "Personal" },
  { key: "client", label: "Client work" },
];

const projects = [
  ...personal.map((project) => ({ ...project, group: "personal" })),
  ...professional.map((project) => ({ ...project, group: "client" })),
];

// Two full rows of three. The rest wait behind "show more" so the section
// still arrives as one screen.
const INITIAL = 6;

// Each tile reveals itself rather than taking the cue from the grid. A cue
// from the grid only reaches the tiles present when it fires, so a tile added
// later by "show more" was mounted hidden and never shown.
const Tile = ({ project, index, onOpen }) => (
  <motion.li
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.45, ease: EASE_OUT, delay: (index % 3) * 0.06 }}
    className="min-w-0"
  >
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`${project.name}: view project`}
      className="group block w-full text-left outline-offset-4"
    >
      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-canvas-2 transition-colors duration-300 group-hover:border-accent group-focus-visible:border-accent">
        <img
          src={(project.images?.[0] ?? project.cover).src}
          alt={(project.images?.[0] ?? project.cover).alt}
          loading="lazy"
          className={`block h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none ${
            project.images ? "object-top" : "object-center"
          }`}
        />

        {/* Dark scrim regardless of theme: it sits on a picture, not on the
            page, so it follows the picture rather than the palette. */}
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-end justify-between gap-4 bg-linear-to-t from-black/90 via-black/65 to-transparent px-5 pt-16 pb-4 text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:translate-y-0">
          <span className="min-w-0">
            <span className="block truncate font-mono text-[11px] tracking-[0.15em] text-white/70 uppercase">
              {project.category}
            </span>
            <span className="mt-1 block truncate text-xl font-semibold tracking-tight">
              {project.name}
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-accent px-2.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-accent-fg uppercase">
            View <TbArrowUpRight />
          </span>
        </span>
      </span>
    </button>
  </motion.li>
);

const Projects = () => {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const count = (key) =>
    key === "all"
      ? projects.length
      : projects.filter((project) => project.group === key).length;

  const matching =
    filter === "all"
      ? projects
      : projects.filter((project) => project.group === filter);
  const shown = expanded ? matching : matching.slice(0, INITIAL);
  const hidden = matching.length - shown.length;

  return (
    <Section id="projects" title="Things I've built" tight>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter projects"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map(({ key, label }) => {
            const on = filter === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(key);
                  setExpanded(false);
                }}
                className={`pressable min-h-10 rounded-lg border px-4 font-mono text-xs tracking-[0.15em] uppercase transition-colors duration-150 ${
                  on
                    ? "border-accent bg-accent text-accent-fg"
                    : "border-line text-muted hover:border-accent/60 hover:text-accent"
                }`}
              >
                {label}
                <span className={`ml-2 ${on ? "" : "text-faint"}`}>
                  {count(key)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Says why some tiles carry stock photos where others carry
            screenshots. Framed as discretion, which is the point: that work
            runs on client data. */}
        <p className="font-mono text-[11px] text-faint">
          Client work: stock photos, screenshots withheld
        </p>
      </div>

      {/* Keyed on the filter so a change replays the reveal rather than
          swapping tiles in place. */}
      <ul
        key={filter}
        className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {shown.map((project, index) => (
          <Tile
            key={project.name}
            project={project}
            index={index}
            onOpen={setActive}
          />
        ))}
      </ul>

      {(hidden > 0 || expanded) && matching.length > INITIAL && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="pressable mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-line font-mono text-xs tracking-[0.2em] text-fg uppercase transition-colors hover:border-accent/60 hover:text-accent"
        >
          {expanded ? "Show less" : `Show more (${hidden})`}
          <TbChevronDown
            aria-hidden="true"
            className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}

      <ProjectModal project={active} onClose={close} />
    </Section>
  );
};

export default Projects;
