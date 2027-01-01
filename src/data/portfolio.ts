export type CategoryId = 'vlogs' | 'event' | 'talking' | 'couples' | 'bts' | 'short';

export interface Category {
  id: CategoryId;
  label: string;
  subtitle?: string;
  icon: IconId;
}

export type IconId =
  | 'i-cassette'
  | 'i-drum'
  | 'i-mic'
  | 'i-vinyl'
  | 'i-keys'
  | 'i-phones'
  | 'i-bell'
  | 'i-shaker'
  | 'i-cymbal'
  | 'i-speaker'
  | 'i-snare'
  | 'i-star'
  | 'i-pause'
  | 'i-play';

export interface VideoTrack {
  id: string;
  trackNumber: number;
  cat: CategoryId;
  title: string;
  meta: string;
  duration: string;
  bpm: number;
  deliverable: string;
  notes: string;
  scenes: string[];
  url?: string;
  thumbnailUrl?: string;
  aspect?: 'vertical' | 'landscape';
}

export interface ContactRow {
  label: string;
  value: string;
  hint: string;
  href?: string;
}

export interface ServiceItem {
  cat: CategoryId;
  tag: string;
  icon: IconId;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  colorClass: string;
  title: string;
  description: string;
}

export interface PadItem {
  id: PadSoundId;
  label: string;
  key: string;
  cat: string;
  icon: IconId;
}

export type PadSoundId =
  | 'kick'
  | 'snare'
  | 'hat'
  | 'cowbell'
  | 'talking'
  | 'keys'
  | 'shaker'
  | 'bass';

export const WHATSAPP_URL = 'https://wa.me/2349041653319';

export const CONTACTS: ContactRow[] = [
  {
    label: 'WhatsApp',
    value: '+234 904 165 3319',
    hint: 'Direct WhatsApp chat',
    href: 'https://wa.me/2349041653319',
  },
  {
    label: 'Phone / WhatsApp',
    value: '09063083230',
    hint: 'Alternative WhatsApp number',
    href: 'https://wa.me/2349063083230',
  },
  {
    label: 'Email',
    value: 'ameduisrael673@gmail.com',
    hint: 'Email address',
    href: 'mailto:ameduisrael673@gmail.com',
  },
  { label: 'Social media', value: '@Is_3ral', hint: 'Social media handle' },
];

export const ARTISTS: string[] = [
  'Foley & Room Tone',
  'Lo-Fi Instrumentals',
  'Percussive Risers',
  'Warm Synth Pads',
  'Clean Vocal Stems',
  'Tape & Vinyl Texture',
];

export const CATEGORIES: Category[] = [
  {
    id: 'event',
    label: 'Event highlights',
    subtitle: 'Live celebrations, parties & highlight films',
    icon: 'i-drum',
  },
  {
    id: 'couples',
    label: 'Couple films',
    subtitle: 'Weddings, vows & intimate keepsake stories',
    icon: 'i-vinyl',
  },
  {
    id: 'vlogs',
    label: 'Vlogs',
    subtitle: 'Creator episodes, daily stories & hauls',
    icon: 'i-cassette',
  },
  {
    id: 'short',
    label: 'Promo & Short-form',
    subtitle: 'Brand promos, reels & fast-paced vertical cuts',
    icon: 'i-phones',
  },
  {
    id: 'bts',
    label: 'Behind the scenes',
    subtitle: 'On-set crew moments & production wraps',
    icon: 'i-keys',
  },
  {
    id: 'talking',
    label: 'Talking heads',
    subtitle: 'Interviews & studio conversations',
    icon: 'i-mic',
  },
];

export const VIDEOS: VideoTrack[] = [
  {
    id: 'vimeo-1258322597',
    trackNumber: 1,
    cat: 'event',
    title: "Jedidiah's Welcome",
    meta: '9:16 · Israel Edits · 2026',
    duration: '03:03',
    bpm: 110,
    deliverable: '9:16 Vertical Highlight',
    notes: 'Warm vertical celebration highlight capturing family moments, smooth transitions, and clean audio pacing.',
    scenes: ['Arrival & setup', 'Welcome celebration', 'Family portraits & wrap'],
    url: 'https://vimeo.com/1258322597?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242363606-32c31b4c93e9f4dcd50989be256cd6d2bc9bf20f3d9d71f2552d4091a4852343-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1258218573',
    trackNumber: 2,
    cat: 'event',
    title: 'SG Party',
    meta: '9:16 · Israel Edits · 2026',
    duration: '02:00',
    bpm: 120,
    deliverable: '9:16 Vertical Party Highlight',
    notes: 'High-energy party highlight cut locked to the beat with crowd energy, dynamic transitions, and clean mix.',
    scenes: ['Doors & warm-up', 'Peak dancefloor energy', 'Late-night wrap'],
    url: 'https://vimeo.com/1258218573?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242210486-c76276a369675daee8d83841eae2d3ecd9c6f99fe4e8c5857b9ac804052c834e-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1255998726',
    trackNumber: 3,
    cat: 'event',
    title: 'Experience',
    meta: '9:16 · Israel Edits · 2026',
    duration: '01:18',
    bpm: 118,
    deliverable: '9:16 Vertical Highlight',
    notes: 'High-energy vertical highlight cut synced to the beat with dynamic transitions and atmosphere.',
    scenes: ['Arrival & setup', 'Peak moments', 'Outro cut'],
    url: 'https://vimeo.com/1255998726?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2238586507-57ce134d70e48f1be03f0bc1dcb0d9efd1168bed5ca9a8c231ecbff4aa1b894a-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1255998729',
    trackNumber: 4,
    cat: 'couples',
    title: 'Civil Wedding',
    meta: '16:9 · Israel Edits · 2026',
    duration: '02:06',
    bpm: 94,
    deliverable: '16:9 Wedding Highlight Film',
    notes: 'Widescreen civil wedding film balancing ceremony vows, warm natural colour, and music-driven pacing.',
    scenes: ['Ceremony arrival', 'Vows & rings', 'Celebration & portraits'],
    url: 'https://vimeo.com/1255998729?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2238589032-6c85332376c03f5e78028dc1a408cd1a0a26d1c6ca422ca91cb6f8e108d51dac-d_640?region=us',
    aspect: 'landscape',
  },
  {
    id: 'vimeo-1258219754',
    trackNumber: 5,
    cat: 'couples',
    title: 'Zikar',
    meta: '9:16 · Israel Edits · 2026',
    duration: '07:00',
    bpm: 106,
    deliverable: '9:16 Wedding & Couple Film',
    notes: 'Long-form vertical wedding and couple story edit balancing ceremony moments, natural audio, and warm colour continuity.',
    scenes: ['Prep & arrival', 'Ceremony & vows', 'Celebration & couple portraits'],
    url: 'https://vimeo.com/1258219754?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242220761-6606bed42cb9efd449adc5bbdc07c67062f45ff4fe114144c45282eb3adcebc7-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1255409028',
    trackNumber: 6,
    cat: 'couples',
    title: 'Baby Bump',
    meta: '9:16 · Israel Edits · 2026',
    duration: '00:35',
    bpm: 96,
    deliverable: '9:16 Vertical Keepsake',
    notes: 'Warm, intimate vertical reel cut to match the mood of the moment with gentle pacing and soft colour grading.',
    scenes: ['Opening portrait', 'Gentle motion sequence', 'Closing frame'],
    url: 'https://vimeo.com/1255409028?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2237600651-db532d53bb50431c9aa03ee5ee6ad71b050a762a2290ad1ac5fcd3d174b71877-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1176300266',
    trackNumber: 7,
    cat: 'short',
    title: 'Promotional Video 2.0',
    meta: '16:9 · Israel Edits · 2026',
    duration: '01:15',
    bpm: 116,
    deliverable: '16:9 Promotional Edit',
    notes: 'Widescreen promo cut combining tight pacing, clean sound mix, and a cohesive visual grade.',
    scenes: ['Cold open', 'Highlight montage', 'Call to action'],
    url: 'https://vimeo.com/1176300266?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2137352223-4777966847b88b7e19f9d9d1ad47f05c61c7af775618f6677428cb473dcb3971-d_640?region=us',
    aspect: 'landscape',
  },
  {
    id: 'vimeo-1255409026',
    trackNumber: 8,
    cat: 'short',
    title: 'Bryan Final',
    meta: '9:16 · Israel Edits · 2026',
    duration: '01:45',
    bpm: 115,
    deliverable: '9:16 Vertical Cut',
    notes: 'Vertical showcase edit paced for mobile viewing with smooth transitions, clean sound balance, and cohesive colour.',
    scenes: ['Opening beat', 'Main showcase sequence', 'Final wrap'],
    url: 'https://vimeo.com/1255409026?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2237600738-238fdaca1ca6e412bef2b9bb0e93288ebec7082745f3d8d95ccd1c7695d38fa3-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1258321212',
    trackNumber: 9,
    cat: 'short',
    title: 'Nonso',
    meta: '9:16 · Israel Edits · 2026',
    duration: '02:22',
    bpm: 112,
    deliverable: '9:16 Short-Form Cut',
    notes: 'Short-form vertical cut with crisp pacing, tight opening hook, balanced dialogue audio, and clean colour continuity.',
    scenes: ['Opening hook', 'Main story beat', 'Closing wrap'],
    url: 'https://vimeo.com/1258321212?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242360184-dcdcd800dc9fbee32025fed973126751b732c45437ab4a3427be37edecee6c36-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1255409027',
    trackNumber: 10,
    cat: 'short',
    title: 'Color Ceejay Haul',
    meta: '9:16 · Israel Edits · 2026',
    duration: '02:22',
    bpm: 112,
    deliverable: '9:16 Short-Form Haul Edit',
    notes: 'Snappy short-form vertical haul edit with clean colour grading, punchy pacing, and balanced vocal sound.',
    scenes: ['Opening intro', 'Outfit & item breakdown', 'Closing look'],
    url: 'https://vimeo.com/1255409027?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2237602177-7352f7959a0c50a2f4b6bdcc1511d64a38f2b77d45fc33b0ed0b8bae01486010-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1258321234',
    trackNumber: 11,
    cat: 'bts',
    title: 'BTS Finalized',
    meta: '9:16 · Israel Edits · 2026',
    duration: '03:31',
    bpm: 108,
    deliverable: '9:16 Vertical BTS Edit',
    notes: 'Behind-the-scenes vertical story cut with natural set audio, crisp pacing, and clean colour continuity.',
    scenes: ['Set prep & crew', 'Behind the camera', 'Final wrap'],
    url: 'https://vimeo.com/1258321234?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242360988-4eef1fac31bc0e92419d87bbc85f988b3eafde92e8307f1d7d9a0345d8c52870-d_640?region=us',
    aspect: 'vertical',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    cat: 'event',
    tag: 'Event highlights',
    icon: 'i-drum',
    title: 'Event highlight films',
    description:
      'Weddings, parties, launches and community nights cut into a short film people want to rewatch.',
  },
  {
    cat: 'vlogs',
    tag: 'Vlogs',
    icon: 'i-cassette',
    title: 'Vlogs and daily content',
    description:
      'Fast, consistent edits for creators who post often. Different look and feel every episode.',
  },
  {
    cat: 'talking',
    tag: 'Talking heads',
    icon: 'i-mic',
    title: 'Interviews and talking heads',
    description:
      'Tight cuts, clean audio and on-screen text that keeps people watching to the end.',
  },
  {
    cat: 'couples',
    tag: 'Couple films',
    icon: 'i-vinyl',
    title: 'Couple and pre-wedding films',
    description: 'Pre-wedding and anniversary videos cut with a music-video feel.',
  },
  {
    cat: 'bts',
    tag: 'Behind the scenes',
    icon: 'i-keys',
    title: 'Behind-the-scenes stories',
    description:
      'Long-form videos that show the work behind an event, built on a real timeline.',
  },
  {
    cat: 'short',
    tag: 'Short-form',
    icon: 'i-phones',
    title: 'Reels and shorts',
    description:
      'Vertical cuts for Instagram, TikTok and YouTube Shorts, with captions and beat-matched edits.',
  },
];

export const EVERY_EDIT_INCLUDES: string[] = [
  'Cuts and pacing',
  'Colour grade',
  'Sound clean-up and music',
  'Titles and captions',
  'Exports for every platform',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    colorClass: 's1',
    title: 'Brief',
    description: 'Tell me what the video is for, where it will live and how it should feel.',
  },
  {
    number: '2',
    colorClass: 's2',
    title: 'Footage in',
    description: 'Send the files by drive link. I sort, sync and back them up.',
  },
  {
    number: '3',
    colorClass: 's3',
    title: 'First cut',
    description: 'You get a draft to react to.',
  },
  {
    number: '4',
    colorClass: 's4',
    title: 'Revisions',
    description: 'Notes in, changes out, until it feels right. We agree the number of rounds upfront.',
  },
  {
    number: '5',
    colorClass: 's5',
    title: 'Delivery',
    description: 'Final files in the sizes each platform needs.',
  },
];

export const PADS: PadItem[] = [
  { id: 'kick', label: 'Kick', key: 'A', cat: 'cat-event', icon: 'i-drum' },
  { id: 'snare', label: 'Snare', key: 'S', cat: 'cat-vlogs', icon: 'i-snare' },
  { id: 'hat', label: 'Hat', key: 'D', cat: 'cat-bts', icon: 'i-cymbal' },
  { id: 'cowbell', label: 'Cowbell', key: 'F', cat: 'cat-couples', icon: 'i-bell' },
  { id: 'talking', label: 'Talking drum', key: 'G', cat: 'cat-talking', icon: 'i-drum' },
  { id: 'keys', label: 'Keys', key: 'H', cat: 'cat-short', icon: 'i-keys' },
  { id: 'shaker', label: 'Shaker', key: 'J', cat: 'cat-bts', icon: 'i-shaker' },
  { id: 'bass', label: 'Bass', key: 'K', cat: 'cat-event', icon: 'i-speaker' },
];

export const CREDITS: Array<{ role: string; value: string }> = [
  { role: 'Directed, shot & cut by', value: 'Israel (Is_3real)' },
  { role: 'Colour & sound by', value: 'Israel' },
  { role: 'Degree', value: 'International Relations' },
  { role: 'Cut in', value: 'DaVinci Resolve' },
  { role: 'Graphics in', value: 'Canva' },
  { role: 'Based in', value: 'Abuja, Nigeria' },
];
