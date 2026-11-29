export type SourceDomain = 'math' | 'robotics' | 'ai' | 'electronics';

export interface SourceLink {
  label: string;
  href: string;
  tag?: string;
}

export interface SourceCard {
  code: string;
  title: string;
  institution: string;
  domain: SourceDomain;
  domainLabel: string;
  summary: string;
  tags: string[];
  links: SourceLink[];
  books?: { title: string; author: string }[];
  notes?: string[];
}

export const SOURCE_DOMAINS: { id: 'all' | SourceDomain; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'math', label: 'Math & Physics' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'ai', label: 'AI & Deep Learning' },
  { id: 'electronics', label: 'Electronics & HW' }
];

export const STUDY_SOURCES: SourceCard[] = [
  // MATH: GA & Linear Algebra
  {
    code: 'MATH-01',
    title: 'Analytic Geometry & Linear Algebra',
    institution: 'USP · IMPA · 3Blue1Brown · Prof. Aquino · DIBEOS',
    domain: 'math',
    domainLabel: 'Math · Courses & Books',
    summary:
      'Video playlists and reference textbooks covering vectors, lines, planes, vector spaces, linear transformations, and visual geometric intuition.',
    tags: ['Analytic Geometry', 'Linear Algebra', 'Boulos', 'Elon Lages Lima'],
    links: [
      {
        label: 'Analytic Geometry (Full Course) — Prof. Aquino',
        href: 'https://www.youtube.com/playlist?list=PLB7242F99B0310710',
        tag: 'PT-BR'
      },
      {
        label: 'Linear Algebra 1 — Escola Politécnica da USP',
        href: 'https://www.youtube.com/playlist?list=PLIEzh1OveCVczEZAjhVIVd7Qs-X8ILgnI',
        tag: 'PT-BR'
      },
      {
        label: 'Essence of Linear Algebra — 3Blue1Brown',
        href: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
        tag: 'EN'
      },
      {
        label: 'Linear Algebra — DIBEOS',
        href: 'https://www.youtube.com/playlist?list=PLJSvriS_WDruxILw87994IUWw2ASdw0am',
        tag: 'EN'
      },
      {
        label: 'Linear Algebra — Uai Física',
        href: 'https://canal.uaifisica.com.br/algebra-linear',
        tag: 'PT-BR'
      },
      {
        label: 'Linear Algebra Survival Guide — Corre de PhD',
        href: 'https://www.youtube.com/watch?v=vRp7cnFKoac',
        tag: 'PT-BR'
      }
    ],
    books: [
      {
        title: 'Analytic Geometry: A Vector Treatment',
        author: 'Paulo Boulos & Ivan de Camargo · PT-BR'
      },
      {
        title: 'Linear Algebra (University Mathematics Series)',
        author: 'Elon Lages Lima · IMPA · PT-BR'
      }
    ],
    notes: [
      'Prerequisite order: 1) Analytic geometry → 2) Matrices & determinants → 3) Vector spaces → 4) Subspaces, basis & dimension.',
      'Boulos & Camargo: Part 1 Vectors (Ch. 1–12) → Part 2 Lines, Planes, Angles, Distances, Conics & Quadrics (Ch. 13–22).',
      'Elon Lages Lima: Ch. 1–22 from vector spaces & linear transformations to inner products, spectral operators, quadratic forms & Jordan form.'
    ]
  },
  {
    code: 'MATH-02',
    title: 'Core Foundations: Physics, PDEs & Classical Mechanics',
    institution: 'EDUSP · GREF',
    domain: 'math',
    domainLabel: 'Foundations · Books',
    summary:
      'Foundational textbooks for building intuition from first principles — basic mathematics, conceptual physics, partial differential equations, and classical mechanics.',
    tags: ['Classical Mechanics', 'PDEs', 'Optics', 'Electromagnetism'],
    links: [
      {
        label: 'Electromagnetism 1 (Physics 3) — Uai Física',
        href: 'https://canal.uaifisica.com.br/eletromagnetismo-1',
        tag: 'PT-BR'
      },
      {
        label: 'Uai Física — Full Physics & Math Course Catalog',
        href: 'https://canal.uaifisica.com.br/cursos',
        tag: 'PT-BR'
      },
      {
        label: 'GREF Physics Collection — Mechanics, Optics & Electromagnetism (EDUSP)',
        href: 'https://www.edusp.com.br/loja/colecoes/30/gref',
        tag: 'EDUSP'
      }
    ],
    books: [
      {
        title: 'Basic Mathematics',
        author: 'V. H. S. Lins · PT-BR'
      },
      {
        title: 'Physics — GREF (Mechanics, Optics & Electromagnetism)',
        author: 'EDUSP · PT-BR'
      },
      {
        title: 'Partial Differential Equations',
        author: 'Renato Belinelo Bortolatto · EDUSP · PT-BR'
      },
      {
        title: 'Introduction to Classical Mechanics',
        author: 'Artur O. Lopes · EDUSP · PT-BR'
      }
    ]
  },

  // ROBOTICS
  {
    code: 'ROB-01',
    title: 'Programming for Robotics (ROS)',
    institution: 'Robotic Systems Lab · ETH Zürich',
    domain: 'robotics',
    domainLabel: 'Robotics · ROS',
    summary:
      'Hands-on university course from ETH Zürich’s Robotic Systems Lab covering ROS architecture, C++/Python nodes, TF transforms, URDF models, and simulation.',
    tags: ['ROS', 'C++', 'Simulation', 'ETH Zürich'],
    links: [
      {
        label: 'Official Course Page — ETH Zürich RSL',
        href: 'https://rsl.ethz.ch/education-students/lectures/ros.html',
        tag: 'COURSE'
      },
      {
        label: 'Lecture Playlist — YouTube',
        href: 'https://www.youtube.com/playlist?list=PLE-BQwvVGf8HOvwXPgtDfWoxd4Cc6ghiP',
        tag: 'VIDEO'
      }
    ]
  },
  {
    code: 'ROB-02',
    title: 'Robot Learning Course 2026',
    institution: 'Oier Mees · ETH Zürich',
    domain: 'robotics',
    domainLabel: 'Robotics · RL & Learning',
    summary:
      'Modern robot learning lectures spanning imitation learning, reinforcement learning, vision-language-action models, and sim-to-real transfer.',
    tags: ['Robot Learning', 'RL', 'Sim-to-Real', 'ETH Zürich'],
    links: [
      {
        label: 'Robot Learning 2026 Playlist — YouTube',
        href: 'https://www.youtube.com/playlist?list=PLPU18BnWYUZJx3_d901-GD6BGpeWwE2vx',
        tag: 'VIDEO'
      },
      {
        label: 'Robonyx — Robotics Engineering Channel',
        href: 'https://www.youtube.com/@Robonyx',
        tag: 'CHANNEL'
      }
    ]
  },

  // AI & DEEP LEARNING
  {
    code: 'AI-01',
    title: 'Stanford CS224N — NLP with Deep Learning',
    institution: 'Stanford University',
    domain: 'ai',
    domainLabel: 'AI · Deep Learning',
    summary:
      'Foundational deep learning & NLP course covering word vectors, backprop, RNNs, attention, Transformers, pretraining, post-training, and agents.',
    tags: ['Transformers', 'Attention', 'PyTorch', 'NLP'],
    links: [
      {
        label: 'Official Course Website',
        href: 'https://online.stanford.edu/courses/cs224n-natural-language-processing-deep-learning',
        tag: 'COURSE'
      },
      {
        label: 'Official Lecture Playlist — YouTube',
        href: 'https://www.youtube.com/watch?v=DzpHeXVSC5I&list=PLoROMvodv4rOaMFbaqxPDoLWjDaRAdP9D&index=1',
        tag: 'VIDEO'
      },
      {
        label: 'Course Assignments',
        href: 'https://web.stanford.edu/class/cs224n/assignments/',
        tag: 'LABS'
      },
      {
        label: 'TensorTonic (Math & ML Practice)',
        href: 'https://www.tensortonic.com/',
        tag: 'PRACTICE'
      }
    ]
  },
  {
    code: 'AI-02',
    title: 'Stanford CS336 — Language Modeling from Scratch (2025)',
    institution: 'Stanford University',
    domain: 'ai',
    domainLabel: 'AI · LLMs & Systems',
    summary:
      'Building modern LLMs end-to-end from raw tensors — tokenization, Transformer internals, GPU kernels, distributed training, scaling laws, and alignment.',
    tags: ['LLMs', 'Systems', 'Scaling Laws', 'Training'],
    links: [
      {
        label: 'Official Course Website (2025)',
        href: 'https://web.stanford.edu/class/cs336/',
        tag: 'COURSE'
      },
      {
        label: 'Official Lecture Playlist — YouTube',
        href: 'https://www.youtube.com/playlist?list=PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_',
        tag: 'VIDEO'
      }
    ]
  },
  {
    code: 'AI-03',
    title: 'Deep Learning, RL & Statistics Channels',
    institution: 'Karpathy · fast.ai · Kilcher · StatQuest',
    domain: 'ai',
    domainLabel: 'AI · Channels & Papers',
    summary:
      'Curated channels for implementing neural nets from scratch, reading papers deeply, world models (DreamerV3), and intuitive statistics.',
    tags: ['From Scratch', 'DreamerV3', 'Papers', 'Statistics'],
    links: [
      { label: 'Andrej Karpathy', href: 'https://www.youtube.com/@AndrejKarpathy', tag: 'CODE' },
      { label: 'Yannic Kilcher (Paper Walkthroughs)', href: 'https://www.youtube.com/@YannicKilcher', tag: 'PAPERS' },
      { label: 'Jeremy Howard / fast.ai', href: 'https://www.youtube.com/@howardjeremyp/playlists', tag: 'COURSE' },
      { label: 'DreamerV3 Tutorial (Paper + Clean Code)', href: 'https://www.youtube.com/watch?v=viXppDhx4R0', tag: 'RL' },
      { label: 'StatQuest with Josh Starmer', href: 'https://www.youtube.com/@statquest/playlists', tag: 'STATS' }
    ]
  },

  // ELECTRONICS & HARDWARE
  {
    code: 'HW-01',
    title: 'Analog Circuits, Semiconductors & Computer Architecture',
    institution: 'Caltech · Cornell · ETH Zürich',
    domain: 'electronics',
    domainLabel: 'Electronics · University',
    summary:
      'University lecture series backing the 2027 hardware bench — analog circuit intuition, semiconductor physics, and digital computer architecture.',
    tags: ['Analog Circuits', 'Semiconductors', 'Digital Design'],
    links: [
      {
        label: 'New Analog Circuit Design — Prof. Ali Hajimiri, Caltech',
        href: 'https://www.youtube.com/playlist?list=PLc7Gz02Znph-c2-ssFpRrzYwbzplXfXUT',
        tag: 'CALTECH'
      },
      {
        label: 'Physics of Semiconductors & Nanostructures — Cornell',
        href: 'https://www.youtube.com/playlist?list=PLyWzPf87clvHHoXq9cZozCw-khGltqLAg',
        tag: 'CORNELL'
      },
      {
        label: 'Digital Design & Computer Architecture — Onur Mutlu, ETH Zürich',
        href: 'https://www.youtube.com/playlist?list=PL5Q2soXY2Zi9Eo29LMgKVcaydS7V1zZW3',
        tag: 'ETH'
      }
    ]
  }
];
