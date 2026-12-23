export interface TalkPhoto {
  src: string;
  alt: string;
  aspect?: 'portrait' | 'landscape';
  zoomCrop?: boolean;
}

export interface Talk {
  id: string;
  event: string;
  status: string;
  statusTone?: 'emerald' | 'teal';
  track: string;
  title: string;
  summary: string;
  date: string;
  location: string;
  photos: TalkPhoto[];
  tags: string[];
}

export const TALKS: Talk[] = [
  {
    id: 'fosdem-2027-duplicate-telemetry',
    event: 'FOSDEM 2027',
    status: 'Accepted Speaker',
    statusTone: 'emerald',
    track: 'Monitoring & Observability',
    title: 'Detecting Duplicate Telemetry in Flight',
    summary:
      'Misconfigured OpenTelemetry pipelines can silently deliver the exact same telemetry multiple times over the network — multiplying ingest costs with zero new signal. I’ll share how to detect duplicate streams in flight under bounded memory using OpenTelemetry, NATS, and Go.',
    date: 'Sun, Jan 31, 2027',
    location: 'Brussels, Belgium',
    photos: [
      {
        src: '/timeline/fosdem-2027-speaker.jpg',
        alt: 'Jonathan Silva smiling with a backpack and thumbs-up on a ferry',
        aspect: 'portrait',
        zoomCrop: true
      }
    ],
    tags: ['OpenTelemetry', 'NATS', 'Go']
  },
  {
    id: 'gophercon-latam-2026-opensource-mentorship',
    event: 'GopherCon LATAM 2026',
    status: 'Lightning Talk',
    statusTone: 'teal',
    track: 'Open Source Community',
    title: 'Open-Source Mentorship Programs',
    summary:
      'A lightning talk introducing developers to open-source mentorship programs — covering Linux Foundation Mentorship (LFX), Google Summer of Code (GSoC), and other structured paths to start contributing to real-world open-source projects.',
    date: 'Sep 2026',
    location: 'Florianópolis, Brazil',
    photos: [
      {
        src: '/timeline/gophercon-latam-2026-stage.jpg',
        alt: 'Jonathan Silva speaking on stage at GopherCon LATAM 2026',
        aspect: 'landscape'
      },
      {
        src: '/timeline/gophercon-latam-2026-audience.jpg',
        alt: 'Packed auditorium listening at GopherCon LATAM 2026 in Florianópolis',
        aspect: 'landscape'
      }
    ],
    tags: ['Open Source', 'LFX', 'GSoC']
  }
];
