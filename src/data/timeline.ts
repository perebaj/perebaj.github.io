export interface DetectionBox {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export interface TimelinePhoto {
  src: string;
  alt: string;
  caption: string;
  focalY?: number;
  aspect?: 'landscape' | 'portrait';
  fit?: 'cover' | 'contain';
  bbox?: DetectionBox;
}

export interface TimelineVideo {
  src: string;
  caption: string;
  label: string;
}

export interface ResearchTrack {
  title?: string;
  description?: string;
  art?: 'network' | 'retina' | 'legal' | 'bert' | 'crawler' | 'analytics' | 'github' | 'telemetry-auditor';
}

export interface TimelineLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface TimelineMedia {
  src: string;
  label: string;
  caption: string;
}

export interface TimelineChapter {
  id: string;
  navLabel: string;
  period: string;
  title: string;
  location?: string;
  tags?: string[];
  paragraphs: string[];
  researchTracks?: ResearchTrack[];
  highlights?: { title: string; detail: string }[];
  photos?: TimelinePhoto[];
  videos?: TimelineVideo[];
  vorticalMedia?: TimelineMedia[];
  showNozzleCad?: boolean;
  links?: TimelineLink[];
  featuredDark?: boolean;
}

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'computer-store',
    navLabel: '2013',
    period: '2013 · Age 13',
    title: 'First job at a computer store',
    location: 'Brazil',
    tags: ['Hardware bench', 'Soldering', 'Java', 'First PC'],
    paragraphs: [
      'Time flies so fast. This is me, 13 years old, on my first day at work.',
      'I worked at a local computer store — unlocking Android phones, formatting PCs, soldering components (mostly from burned-out power supplies), refilling printer ink cartridges, wiring networks, and whatever else walked through the door.',
      'Crazy job. I made 100 bucks a month — just enough to buy my first computer after a few months of work. My first lines of code were trying to unlock phones and games, mostly in Java.'
    ],
    photos: [
      {
        src: '/eu.png',
        alt: 'Jonathan at age 13 on his first day at the computer store',
        caption: 'Little Jojo on my first day at work — 2013, 13 years old.',
        focalY: 0.08,
        aspect: 'portrait'
      }
    ]
  },
  {
    id: 'high-school',
    navLabel: '2014–2016',
    period: '2014 – 2016',
    title: 'High School, Technical School & Science Olympiads',
    location: 'Brazil',
    paragraphs: [
      'I attended a technical high school — regular classes in the morning and technical school at night, where I chose hardware and programming. It turned my curiosity from the repair bench into a solid practical foundation in code, circuits, and networks.',
      'Since 8th grade I spent years competing in math, physics, and astronomy olympiads — participating in OBM, OBMEP, OBF, and OBA, earning at least an honorable mention in all of them along with several medals, plus a Bronze Medal at the OIMSF (Mathématiques sans Frontières). Those competitions shaped how I approach hard problems.'
    ],
    links: [
      {
        label: 'OBM · Mathematics',
        href: 'https://www.obm.org.br/',
        external: true
      },
      {
        label: 'OBMEP',
        href: 'https://www.obmep.org.br/',
        external: true
      },
      {
        label: 'OBF · Physics',
        href: 'https://www1.fisica.org.br/olimpiada/2026/',
        external: true
      },
      {
        label: 'OBA · Astronomy',
        href: 'https://www.oba.org.br/',
        external: true
      },
      {
        label: 'OIMSF · Mathématiques sans Frontières',
        href: 'https://www.matematicasemfronteiras.org/',
        external: true
      }
    ]
  },
  {
    id: 'ufscar',
    navLabel: 'UFSCar',
    period: '2018 – 2023',
    title: 'UFSCar: Computer Engineering, Research & Community',
    location: 'São Carlos, SP',
    tags: [],
    paragraphs: [
      'Entered Computer Engineering at UFSCar (Federal University of São Carlos) — a leading Brazilian public research university home to one of the highest-ranked engineering programs in Brazil.',
      'I dove headfirst into research, hackathons, and student communities: volunteered at UFSCar’s AI and Distributed Systems labs, competed in hackathons, helped co-found PATOS, and ran open talks on distributed systems, AI, and Big Data.'
    ],
    researchTracks: [
      {
        title: 'Network Analysis & Optimization',
        description:
          'Developed algorithms to identify structural gaps across complex networks — from neurons to road grids — applied to real-world optimization.',
        art: 'network'
      },
      {
        title: 'Computer Vision for Biology',
        description:
          'Used Convolutional Neural Networks (CNNs) to detect diseases from rat retinal images in collaboration with biology researchers.',
        art: 'retina'
      },
      {
        title: 'Legal AI & Auto-Labeling',
        description:
          'Built an AI system for automatic labeling of court cases and legal document automation to eliminate manual review bottlenecks.',
        art: 'legal'
      }
    ],
    photos: [
      {
        src: '/timeline/ufscar-day1.jpg',
        alt: 'Jonathan with his parents and brother on his first day at UFSCar with ENC painted on his forehead',
        caption: 'Acceptance day at UFSCar with mom, dad, and my brother.',
        bbox: { x: 32.0, y: 32.0, w: 29.0, h: 66.0, label: 'jojo 0.99' }
      }
    ],
    links: [
      {
        label: 'PATOS · patos.dev',
        href: 'https://patos.dev/',
        external: true
      }
    ]
  },
  {
    id: 'republica',
    navLabel: 'A República',
    period: '2019 – 2023',
    title: 'A República',
    location: 'São Carlos, SP',
    paragraphs: [
      'I helped found a student house (república) in São Carlos with friends from Computer Engineering. We turned the living room into our own engineering lab — wooden trestle desks, monitors side by side, power strips everywhere, and a chalkboard on the wall.',
      'We built tons of software together and jumped into hackathon after hackathon. At one point, everyone living in the house was working at Birdie.'
    ],
    photos: [
      {
        src: '/timeline/republica-lab.jpg',
        alt: 'The living-room lab at the student house with laptops, monitors, and chalkboard',
        caption: 'Living-room lab.'
      },
      {
        src: '/timeline/republica-crew.jpg',
        alt: 'The student house crew in front of their monitors',
        caption: 'ma boys',
        bbox: { x: 30.0, y: 41.0, w: 19.0, h: 55.5, label: 'jojo 0.99' }
      },
      {
        src: '/timeline/republica-couch.jpg',
        alt: 'Hanging out on the couch after hacking sessions',
        caption: 'rolling stones nerd version',
        bbox: { x: 54.5, y: 40.0, w: 41.5, h: 58.0, label: 'jojo 0.97' }
      }
    ]
  },
  {
    id: 'birdie',
    navLabel: 'Birdie',
    period: '2020 – 2023',
    title: 'Birdie: From Intern to Partner (with some stocks)',
    location: 'Palo Alto, CA (remote)',
    paragraphs: [
      'Joined Birdie from the very beginning and stayed for 3+ years — through the company’s $7M Seed round — growing from Software Engineer Intern to Partner (with some stocks).',
      'Started building and monitoring web-scraping architectures, moved to large-scale data pipelines and early BERT-based sentiment analysis, and grew into designing event-driven microservices and REST APIs in Go and Python, managing Kubernetes clusters, CI pipelines, and integrated metrics and alerting across GCP and Azure.'
    ],
    researchTracks: [
      {
        title: 'BERT Sentiment Analysis',
        description:
          'Ran early BERT NLP models for sentiment analysis on customer reviews — turning unstructured feedback into structured product intelligence.',
        art: 'bert'
      },
      {
        title: 'Web Crawling at Scale',
        description:
          'Built and monitored distributed web-scraping architectures collecting reviews and market data continuously across the web.',
        art: 'crawler'
      },
      {
        title: 'Data Pipelines & Analytics',
        description:
          'Designed high-volume data pipelines, event-driven microservices, and analytics APIs in Go and Python across GCP and Azure.',
        art: 'analytics'
      }
    ],
    photos: [
      {
        src: '/timeline/birdie-team.jpg',
        alt: 'Birdie team group photo with green AI detection box around Jonathan',
        caption: 'Birdie team 2022',
        bbox: { x: 24.5, y: 41.5, w: 21.0, h: 42.0, label: 'jojo 0.99' }
      }
    ],
    links: [
      {
        label: 'birdie.ai',
        href: 'https://www.birdie.ai/',
        external: true
      },
      {
        label: 'Birdie raises $7M in Seed funding (FinSMEs)',
        href: 'https://www.finsmes.com/2022/02/birdie-raises-7m-in-seed-funding.html',
        external: true
      }
    ]
  },
  {
    id: 'usp-masters',
    navLabel: 'USP',
    period: '2024 – May 2025',
    title: 'USP — Master’s in Computer Engineering',
    location: 'São Carlos, SP',
    tags: ['Databases', 'Distributed Systems', 'Master’s'],
    paragraphs: [
      'Entered the Master’s program in Computer Engineering at USP (University of São Paulo, São Carlos) — Latin America’s flagship public university and one of the top institutions in the world for scientific research and development — to go deeper into databases and distributed systems.',
      'Beyond coursework and research, I jumped into USP’s extension programs — joining NEU (USP’s Entrepreneurship Center), where I got a project approved and ran it with real customers, and TOPUS, the university’s robotics and aerospace engineering group (next tab).'
    ],
    links: [
      {
        label: 'NEU · uspempreende.org',
        href: 'https://uspempreende.org/',
        external: true
      }
    ]
  },
  {
    id: 'topus-boitata',
    navLabel: 'Boitatá',
    period: 'Sep 2024 – Jun 2025',
    title: 'TOPUS · Project Boitatá — Hybrid Rocket',
    location: 'São Carlos, SP',
    tags: ['Hybrid Rocket', 'Aerospace Electronics', 'Robotics & Aerospace', 'Nozzle & Propulsion'],
    paragraphs: [
      'TOPUS is a student engineering group focused on robotics and aerospace. I joined Project Boitatá, the sub-team responsible for building a hybrid rocket.',
      'Working on Boitatá brought me straight back to physical hardware — designing onboard electronic systems to control solenoid valves and pressure sensors, alongside hybrid propulsion, vortical oxidizer flow, and the machined graphite de Laval nozzle.'
    ],
    showNozzleCad: true,
    vorticalMedia: [
      {
        src: '/vortex.gif',
        label: 'VORTICAL 01',
        caption: 'Vortical oxidizer flow test inside a custom injector part designed by TOPUS.'
      },
      {
        src: '/vortex-burn.gif',
        label: 'VORTICAL 02',
        caption: 'Single-perforated solid fuel grain combustion under vortical oxidizer injection.'
      },
      {
        src: '/escoamento-vortical.png',
        label: 'FLOW 03',
        caption: 'Vortical flow streamlines increasing solid-fuel regression rate inside the chamber.'
      }
    ],
    photos: [
      {
        src: '/hybrid-motor.png',
        alt: 'Hybrid rocket motor system architecture',
        caption: 'Hybrid rocket motor architecture and subsystem layout.',
        fit: 'contain'
      },
      {
        src: '/nozzle-graphit.png',
        alt: 'Graphite rocket nozzle component',
        caption: 'Machined graphite de Laval nozzle.'
      }
    ],
    videos: [
      {
        src: '/timeline/videos/boitata-bench-timelapse.mp4',
        label: 'BENCH · 3×',
        caption: 'Electronics bench time-lapse — Arduino Uno, 12V brass solenoid valve, relay module, boost converter, and multimeter testing.'
      },
      {
        src: '/timeline/videos/boitata-lab-plumbing.mp4',
        label: 'LAB · RIG',
        caption: 'Full propulsion plumbing on the TOPUS lab table — aluminum tanks, braided hoses, pressure gauges, and solenoid valves.'
      },
      {
        src: '/timeline/videos/boitata-team-assembly.mp4',
        label: 'TEAM · EESC',
        caption: 'Time-lapse assembling the hybrid rocket test rig with the TOPUS team at EESC-USP.'
      }
    ],
    links: [
      {
        label: 'TOPUS Aerospace Projects (LinkedIn)',
        href: 'https://www.linkedin.com/company/topus-projetos-aeroespaciais/posts/?feedView=all',
        external: true
      }
    ]
  },
  {
    id: 'linux-foundation',
    navLabel: 'Linux Fdn',
    period: 'Feb – Nov 2025',
    title: 'The Linux Foundation — CNCF & Prometheus Internals',
    location: 'San Francisco, CA (remote)',
    paragraphs: [
      'Participated in the CNCF LFX Mentorship program (2025 Mar–May) as a mentee and stepped up as a mentor on core Prometheus database-internals and protocol projects.'
    ],
    highlights: [
      {
        title: 'Mentor · Prometheus Remote Write 2.0 Stability',
        detail:
          'Guiding PRW 2.0 compliance tests, agent-mode support (metadata-wal-records & type-and-unit), and official RW client adoption (prometheus/prometheus#16945).'
      },
      {
        title: 'Mentor · Prometheus Native Summaries',
        detail:
          'Co-mentoring with Bartek Plotka on a complex database change across scraping, WAL, TSDB, and querying — structuring summary metrics into complex samples for storage efficiency and transactionality (prometheus/prometheus#16949).'
      }
    ],
    links: [
      {
        label: 'CNCF LFX Mentorship 2025',
        href: 'https://github.com/cncf/mentoring/blob/main/programs/lfx-mentorship/2025/01-Mar-May/README.md',
        external: true
      },
      {
        label: 'LFX · Remote Write 2.0',
        href: 'https://mentorship.lfx.linuxfoundation.org/project/cc7aedbe-d634-4b91-9d18-62df9e7d858b',
        external: true
      },
      {
        label: 'LFX · Native Summaries',
        href: 'https://mentorship.lfx.linuxfoundation.org/project/6bd5c5e0-25fc-4214-89ca-a48456d477b9',
        external: true
      }
    ]
  },
  {
    id: 'ollygarden',
    navLabel: 'OllyGarden',
    period: 'Nov 2025 – Present',
    title: 'OllyGarden — Founder Engineer',
    location: 'Berlin, Germany (remote)',
    paragraphs: [
      'Currently building distributed systems and observability infrastructure from the ground up in Go — recently backed by a $4M funding round. High-throughput ingestion, telemetry pipelines, and zero-excuse shipping — build, build, build and build more.'
    ],
    researchTracks: [
      {
        art: 'github'
      },
      {
        title: 'Real-Time Telemetry Auditor',
        description:
          'Auditing live OpenTelemetry streams in real time — catching PII leaks, orphaned spans, and high-cardinality explosions, and fixing them right at the source in your code by feeding AI real context from your telemetry.',
        art: 'telemetry-auditor'
      }
    ],
    photos: [
      {
        src: '/timeline/ollygarden-team-2.jpg',
        alt: 'OllyGarden founding team at the booth in green overalls',
        caption: 'OllyGarden founding team at the booth — ingest, analyze, score, fix.',
        focalY: 0.35,
        bbox: { x: 59.5, y: 25.0, w: 21.0, h: 68.5, label: 'jojo 0.99' }
      },
      {
        src: '/timeline/ollygarden-team-1.jpg',
        alt: 'OllyGarden founding team dinner together',
        caption: 'Team dinner with the OllyGarden founding crew.',
        focalY: 0.55,
        bbox: { x: 28.5, y: 30.5, w: 17.5, h: 25.0, label: 'jojo 0.98' }
      }
    ],
    links: [
      {
        label: 'OllyGarden raises $4M (Dealroom)',
        href: 'https://dealroom.co/news/161104-ollygarden-raises-4m-to-cut-telemetry-waste-with-datadog-and-grafana-bac/',
        external: true
      },
      {
        label: 'docs.ollygarden.com',
        href: 'https://docs.ollygarden.com/',
        external: true
      },
      {
        label: 'GitHub @perebaj',
        href: 'https://github.com/perebaj',
        external: true
      }
    ]
  },
  {
    id: 'hardware-2027',
    navLabel: '2027 →',
    period: '2027 → Next Chapter',
    title: 'Back to the Hardware & Robotics Bench',
    location: 'Bench open · Prototyping',
    paragraphs: [
      'Building hardware solutions that bring together electronics, microelectronics, design, physics, and mathematics has become way more fun.',
      'My focus for 2027 is going all-in on this world — maybe even a Master’s in the field. Every schematic, firmware experiment, and bench log lives here in public. Future seems so good.'
    ],
    links: [
      {
        label: 'Explore the Hardware & Robotics Lab →',
        href: '/lab'
      },
      {
        label: 'Follow live notes in jjhandbook',
        href: 'https://github.com/perebaj/jjhandbook',
        external: true
      }
    ],
    featuredDark: true
  }
];

export type TimelineEntry =
  | {
      kind: 'single';
      chapter: TimelineChapter;
    }
  | {
      kind: 'group';
      id: string;
      period: string;
      label: string;
      chapters: TimelineChapter[];
    };

const chapterById = new Map(TIMELINE_CHAPTERS.map((chapter) => [chapter.id, chapter]));

function requireChapter(id: string): TimelineChapter {
  const chapter = chapterById.get(id);
  if (!chapter) throw new Error(`Missing timeline chapter: ${id}`);
  return chapter;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  { kind: 'single', chapter: requireChapter('computer-store') },
  { kind: 'single', chapter: requireChapter('high-school') },
  {
    kind: 'group',
    id: 'era-2018-2023',
    period: '2018 – 2023',
    label: 'São Carlos · Undergrad, Student House & Birdie',
    chapters: [
      requireChapter('ufscar'),
      requireChapter('republica'),
      requireChapter('birdie')
    ]
  },
  {
    kind: 'group',
    id: 'era-2024-2025',
    period: '2024 – 2025',
    label: 'Master’s, Hybrid Rocketry & Open Source',
    chapters: [
      requireChapter('usp-masters'),
      requireChapter('topus-boitata'),
      requireChapter('linux-foundation')
    ]
  },
  { kind: 'single', chapter: requireChapter('ollygarden') },
  { kind: 'single', chapter: requireChapter('hardware-2027') }
];
