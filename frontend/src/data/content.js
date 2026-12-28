import repositories from "./repositories.json";

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/anthonyslav1",
  x: "https://x.com/anthonyslav1",
  github: "https://github.com/Anthonyslav1",
  farcaster: "https://farcaster.xyz/anthonyslav1",
};

export const STATS = [
  { id: "stat-years", value: 5, suffix: "+", label: "Years Building" },
  { id: "stat-repos", value: repositories.length, suffix: "", label: "GitHub Repositories" },
  { id: "stat-volume", prefix: "$", value: 100, suffix: "k+", label: "Trading Systems Volume" },
  { id: "stat-users", value: 32, suffix: "k", label: "Peak Concurrent Users" },
];

export const TIMELINE = [
  {
    id: "career-role-origintrace",
    company: "OriginTrace",
    role: "Chief Operating Officer",
    period: "Feb 2026 — Present",
    location: "Abuja / Lagos, Nigeria",
    current: true,
    points: [
      "Running operations for a blockchain-backed agri-traceability and export-compliance platform.",
      "Helping African exporters of cocoa, ginger, cashew and avocado meet EUDR, FSMA 204, UK Environment Act and China GACC rules.",
      "GPS-verified farm origin, offline-first field data, multi-market compliance scoring and Digital Product Passports.",
      "Exhibiting at GITEX AI Nigeria (Hall 5, Booth S074) and engaging the Ministry of Digital Economy & E-Government.",
    ],
  },
  {
    id: "career-role-esusu",
    company: "Esusu Inc",
    role: "Dev Lead",
    period: "Jun 2025 — Feb 2026",
    location: "Nigeria · Remote",
    points: [
      "Directed full-stack infrastructure and Web3 cryptographic layers for a decentralized community-savings platform on Celo.",
      "Platform handled roughly 5,000 daily user transactions.",
      "Maintained 97% smart-contract test coverage across the protocol.",
    ],
  },
  {
    id: "career-role-nanocodes",
    company: "Nanocodes Programming Limited",
    role: "Blockchain Consultant",
    period: "Nigeria + US",
    location: "Software consultancy",
    points: [
      "Built crypto exchanges with P2P trading engines and multi-chain support (ETH, BTC, SOL, USDT-BEP20, BNB, TRON).",
      "Shipped automated Telegram trading and signal bots.",
      "Systems supported up to 32,000 concurrent users and roughly $100k in trading volume.",
    ],
  },
  {
    id: "career-role-rethink",
    company: "RETHINK TECH LTD",
    role: "Blockchain Lead",
    period: "Oct 2022 — Jan 2024",
    location: "Nsukka, Enugu, Nigeria",
    points: [
      "Built a blockchain identity and verification system.",
      "Delivered a university student voting system on Ethereum.",
      "Designed green-energy finance protocols using stablecoins and staking.",
    ],
  },
];

export const AGENT_CONTROL = {
  repo: "https://github.com/Anthonyslav1/agent_ctrl",
  release: "https://github.com/Anthonyslav1/agent_ctrl/releases/tag/v0.1.0",
};

export const PROJECTS = [
  {
    id: "project-card-origintrace",
    name: "OriginTrace",
    desc: "Enterprise agri-traceability infrastructure — farm-to-port provenance and export-compliance rails for African produce.",
    tags: ["TypeScript", "Blockchain", "Traceability"],
    url: "https://github.com/Anthonyslav1/OriginTrace",
  },
  {
    id: "project-card-voting-system",
    name: "Voting-System",
    desc: "University student voting system on Ethereum — transparent, tamper-proof campus elections.",
    tags: ["Solidity", "Ethereum", "Web3"],
    url: "https://github.com/Anthonyslav1/Voting-System",
  },
  {
    id: "project-card-omen-exchange",
    name: "omen-exchange",
    desc: "Crypto exchange engine with P2P trading flows and multi-chain asset support.",
    tags: ["JavaScript", "Exchange", "P2P"],
    url: "https://github.com/Anthonyslav1/omen-exchange",
  },
  {
    id: "project-card-flash-loan",
    name: "flash-loan-app",
    desc: "DeFi flash-loan execution app exploring atomic arbitrage strategies on-chain.",
    tags: ["Solidity", "DeFi", "Flash Loans"],
    url: "https://github.com/Anthonyslav1/flash-loan-app",
  },
  {
    id: "project-card-smart-wallet",
    name: "smart-wallet-react",
    desc: "React-based smart contract wallet interface for seamless Web3 onboarding.",
    tags: ["React", "Wallet", "Web3"],
    url: "https://github.com/Anthonyslav1/smart-wallet-react",
  },
  {
    id: "project-card-8ball-pool",
    name: "8-Ball-Pool",
    desc: "Multiplayer 8-ball pool game built in Java — networking, physics and game loops.",
    tags: ["Java", "Multiplayer", "Game"],
    url: "https://github.com/Anthonyslav1/8-Ball-Pool",
  },
];

export const SPEAKING = [
  {
    id: "speaking-card-gitex",
    event: "GITEX AI Nigeria",
    role: "Exhibitor — OriginTrace",
    detail: "Showcasing blockchain agri-traceability at Hall 5, Booth S074 in Lagos, within Africa's biggest AI and digital-economy gathering.",
    tag: "Expo",
  },
  {
    id: "speaking-card-ministry",
    event: "Ministry of Digital Economy & E-Government",
    role: "Strategic Session — Aug 2026",
    detail: "Session with Commissioner Dr. Chimezie Amadi and Imo Digital City Limited on digital-economy infrastructure and innovation partnerships.",
    tag: "Government",
  },
  {
    id: "speaking-card-dojo",
    event: "Founder Dojo Imo",
    role: "Founder & Participant",
    detail: "Part of the inaugural Owerri cohort (launched Jan 2026) — an Imo State Government and Global Innovation Dojo partnership for startup founders.",
    tag: "Ecosystem",
  },
];

export const ORIGINTRACE_FEATURES = [
  "GPS-verified farm origin and offline-first field data capture",
  "Multi-market compliance scoring for EUDR, FSMA 204, UK Environment Act, China GACC",
  "Automated export documents and Digital Product Passports",
  "Blockchain escrow settlement for trusted cross-border trade",
];
