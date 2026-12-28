export type CategoryId = 'vlogs' | 'event' | 'talking' | 'couples' | 'bts' | 'short';

export interface Category {
  id: CategoryId;
  label: string;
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

export const CONTACTS: ContactRow[] = [
  { label: 'WhatsApp', value: '09041653319', hint: 'WhatsApp number' },
  { label: 'Phone / WhatsApp', value: '09063083230', hint: 'Alternative phone number' },
  { label: 'Email', value: 'ameduisrael673@gmail.com', hint: 'Email address' },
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
  { id: 'event', label: 'Event highlights', icon: 'i-drum' },
  { id: 'couples', label: 'Couple films', icon: 'i-vinyl' },
  { id: 'vlogs', label: 'Vlogs', icon: 'i-cassette' },
  { id: 'bts', label: 'Behind the scenes', icon: 'i-keys' },
  { id: 'short', label: 'Short-form', icon: 'i-phones' },
  { id: 'talking', label: 'Talking heads', icon: 'i-mic' },
];

export const VIDEOS: VideoTrack[] = [
  {
    id: 'vimeo-1258322597',
    trackNumber: 1,
    cat: 'event',
    title: "Jedidiah's Welcome",
    meta: 'Celebration highlight · 9:16 Vertical',
    duration: '03:03',
    bpm: 110,
    deliverable: '9:16 Vertical Highlight',
    notes: 'Warm celebration highlight capturing arrival moments, family joy, smooth transitions, and clean audio pacing.',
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
    meta: 'Nightlife & party film · 9:16 Vertical',
    duration: '02:00',
    bpm: 120,
    deliverable: '9:16 Vertical Party Highlight',
    notes: 'High-energy party highlight cut locked to the beat with crowd energy, dynamic transitions, and a punchy mix.',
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
    meta: 'Live event recap · 9:16 Vertical',
    duration: '01:18',
    bpm: 118,
    deliverable: '9:16 Vertical Highlight',
    notes: 'Fast-paced event recap capturing room energy, crowd reactions, and seamless beat-matched transitions.',
    scenes: ['Arrival & setup', 'Peak moments', 'Outro cut'],
    url: 'https://vimeo.com/1255998726?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2238586507-57ce134d70e48f1be03f0bc1dcb0d9efd1168bed5ca9a8c231ecbff4aa1b894a-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1176300266',
    trackNumber: 4,
    cat: 'event',
    title: 'Promotional Video 2.0',
    meta: 'Event promo edit · 16:9 Widescreen',
    duration: '01:15',
    bpm: 116,
    deliverable: '16:9 Promotional Edit',
    notes: 'Widescreen promotional cut combining tight pacing, clean sound mix, and a cohesive visual grade.',
    scenes: ['Cold open', 'Highlight montage', 'Call to action'],
    url: 'https://vimeo.com/1176300266?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2137352223-4777966847b88b7e19f9d9d1ad47f05c61c7af775618f6677428cb473dcb3971-d_640?region=us',
    aspect: 'landscape',
  },
  {
    id: 'vimeo-1255998729',
    trackNumber: 5,
    cat: 'couples',
    title: 'Civil Wedding',
    meta: 'Ceremony highlight · 16:9 Widescreen',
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
    id: 'vimeo-1255409028',
    trackNumber: 6,
    cat: 'couples',
    title: 'Baby Bump',
    meta: 'Maternity keepsake · 9:16 Vertical',
    duration: '00:35',
    bpm: 96,
    deliverable: '9:16 Vertical Keepsake',
    notes: 'Warm, intimate maternity reel cut with gentle pacing, soft colour grading, and tender acoustic flow.',
    scenes: ['Opening portrait', 'Gentle motion sequence', 'Closing frame'],
    url: 'https://vimeo.com/1255409028?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2237600651-db532d53bb50431c9aa03ee5ee6ad71b050a762a2290ad1ac5fcd3d174b71877-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1258219754',
    trackNumber: 7,
    cat: 'vlogs',
    title: 'Zikar',
    meta: 'Story vlog · 9:16 Vertical',
    duration: '07:00',
    bpm: 106,
    deliverable: '9:16 Vertical Feature Edit',
    notes: 'Long-form vertical vlog cut with clean pacing, natural audio balance, and cohesive colour grading.',
    scenes: ['Opening sequence', 'Main story arc', 'Closing beat'],
    url: 'https://vimeo.com/1258219754?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242220761-6606bed42cb9efd449adc5bbdc07c67062f45ff4fe114144c45282eb3adcebc7-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1255409027',
    trackNumber: 8,
    cat: 'vlogs',
    title: 'Color Ceejay Haul',
    meta: 'Lifestyle & haul vlog · 9:16 Vertical',
    duration: '02:22',
    bpm: 112,
    deliverable: '9:16 Vertical Haul Edit',
    notes: 'Snappy vertical haul vlog with clean colour grading, punchy pacing, and balanced vocal sound.',
    scenes: ['Opening intro', 'Outfit & item breakdown', 'Closing look'],
    url: 'https://vimeo.com/1255409027?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2237602177-7352f7959a0c50a2f4b6bdcc1511d64a38f2b77d45fc33b0ed0b8bae01486010-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1258321212',
    trackNumber: 9,
    cat: 'vlogs',
    title: 'Nonso',
    meta: 'Creator episode · 9:16 Vertical',
    duration: '02:22',
    bpm: 112,
    deliverable: '9:16 Vertical Vlog Cut',
    notes: 'Creator vlog cut with crisp pacing, balanced dialogue audio, and clean colour continuity.',
    scenes: ['Opening hook', 'Main story beat', 'Closing wrap'],
    url: 'https://vimeo.com/1258321212?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242360184-dcdcd800dc9fbee32025fed973126751b732c45437ab4a3427be37edecee6c36-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1258321234',
    trackNumber: 10,
    cat: 'bts',
    title: 'BTS Finalized',
    meta: 'Production documentary · 9:16 Vertical',
    duration: '03:31',
    bpm: 108,
    deliverable: '9:16 Vertical BTS Edit',
    notes: 'Behind-the-scenes vertical story cut with natural set audio, crisp pacing, and clean colour continuity.',
    scenes: ['Set prep & crew', 'Behind the camera', 'Final wrap'],
    url: 'https://vimeo.com/1258321234?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2242360988-4eef1fac31bc0e92419d87bbc85f988b3eafde92e8307f1d7d9a0345d8c52870-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1175901213',
    trackNumber: 11,
    cat: 'bts',
    title: 'Studio Session Cut',
    meta: 'Set atmosphere · 16:9 Widescreen',
    duration: '01:16',
    bpm: 104,
    deliverable: '16:9 Feature Cut',
    notes: 'Widescreen behind-the-scenes piece capturing natural set atmosphere, smooth shot transitions, and balanced colour.',
    scenes: ['Scene opener', 'Middle rhythm', 'Closing shot'],
    url: 'https://vimeo.com/1175901213?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2136840034-54a4c8e3b404e2418a7e2af7635a501498f1698774008bb4ee061cc70fe65e5d-d_640?region=us',
    aspect: 'landscape',
  },
  {
    id: 'vimeo-1255409026',
    trackNumber: 12,
    cat: 'short',
    title: 'Bryan Final',
    meta: 'Vertical spotlight · 9:16 Vertical',
    duration: '01:45',
    bpm: 115,
    deliverable: '9:16 Vertical Reel',
    notes: 'Vertical showcase edit paced for mobile viewing with smooth transitions, clean sound balance, and cohesive colour.',
    scenes: ['Opening beat', 'Main showcase sequence', 'Final wrap'],
    url: 'https://vimeo.com/1255409026?fl=tl&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2237600738-238fdaca1ca6e412bef2b9bb0e93288ebec7082745f3d8d95ccd1c7695d38fa3-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1197347649',
    trackNumber: 13,
    cat: 'short',
    title: 'Rhythm Cut I',
    meta: 'Reels & TikTok edit · 9:16 Vertical',
    duration: '00:42',
    bpm: 118,
    deliverable: '9:16 Vertical Reel',
    notes: 'Short-form vertical cut paced for Reels and TikTok with crisp transitions and tight sound sync.',
    scenes: ['Opening hook', 'Rhythm cut sequence', 'Closing frame'],
    url: 'https://vimeo.com/1197347649?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2163655272-b6f072340f99087b840c528d897fa4a8b9ac6bfb12a66d0909770da741069b96-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1176319403',
    trackNumber: 14,
    cat: 'short',
    title: 'Rhythm Cut II',
    meta: 'Beat-synced showcase · 9:16 Vertical',
    duration: '01:13',
    bpm: 114,
    deliverable: '9:16 Vertical Reel',
    notes: 'Vertical showcase edit balancing movement, pacing, and colour continuity from start to finish.',
    scenes: ['Intro framing', 'Mid-reel build', 'Final beat drop'],
    url: 'https://vimeo.com/1176319403?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2137371015-0f61732196c5364e59b3618a3468596a0f617f77a1fa1fdbb74a70d0fab74689-d_640?region=us',
    aspect: 'vertical',
  },
  {
    id: 'vimeo-1176315881',
    trackNumber: 15,
    cat: 'short',
    title: 'Rhythm Cut III',
    meta: 'Visual story cut · 9:16 Vertical',
    duration: '01:13',
    bpm: 112,
    deliverable: '9:16 Vertical Reel',
    notes: 'Rhythm-driven vertical story edited for crisp mobile playback and clean audio presence.',
    scenes: ['First beat', 'Main sequence', 'Wrap'],
    url: 'https://vimeo.com/1176315881?fl=ip&fe=ec',
    thumbnailUrl: 'https://i.vimeocdn.com/video/2137366851-5dc8c5a20a6e7b3509cb64f6ee00677e3e775a4e235d16f8ccc107d79777c2dd-d_640?region=us',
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
      'Fast, consistent edits for creators who post often. Same look and feel every episode.',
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
  { role: 'Edited by', value: 'Israel' },
  { role: 'Colour by', value: 'Israel' },
  { role: 'Sound by', value: 'Israel' },
  { role: 'Cut in', value: 'DaVinci Resolve' },
  { role: 'Graphics in', value: 'Canva' },
  { role: 'Recorded in', value: 'Nigeria' },
];
