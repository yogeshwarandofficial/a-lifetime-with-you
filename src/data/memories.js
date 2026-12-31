/**
 * EDITABLE PHOTO CONFIGURATION — OUR LITTLE UNIVERSE
 * --------------------------------------------------
 * Place your real photographs inside: public/assets/photos/
 * Update the `src` filenames, `date`, `title`, `caption`, and `secretCaption` below.
 *
 * No fake personal memories are generated. Until a real image exists at `src`,
 * the gallery gracefully renders an atmospheric Polaroid frame showing the exact
 * filename to drop in.
 */

export const MEMORIES_META = {
  eyebrow: 'Chapter Three • Our Little Universe',
  heading: 'Moments I Never Want to Forget',
  subtitle: 'Real photographs, held like polaroids in time. Double-click any frame for a quiet secret note.',
  tamilQuote: 'இந்தப் படங்களைப் பார்க்கும்போதெல்லாம் அந்த நிமிடங்களுக்குத் திரும்பிப் போகணும் போல இருக்கு.',
  folderHint: 'public/assets/photos/',
};

export const MEMORIES = [
  {
    id: 1,
    filename: 'memory-1.jpg',
    src: '/assets/photos/memory-1.jpg',
    date: 'Memory 01',
    title: 'A Moment Worth Keeping',
    caption: 'Some moments deserve to last forever.',
    secretCaption: 'I still smile every time this photograph crosses my mind.',
    tilt: -2.2,
  },
  {
    id: 2,
    filename: 'memory-2.jpg',
    src: '/assets/photos/memory-2.jpg',
    date: 'Memory 02',
    title: 'My Favourite View',
    caption: 'That smile is my favourite view.',
    secretCaption: 'No sunset or starfield comes close to the happiness in your eyes here.',
    tilt: 1.8,
  },
  {
    id: 3,
    filename: 'memory-3.jpg',
    src: '/assets/photos/memory-3.jpg',
    date: 'Memory 03',
    title: 'Paused In Time',
    caption: 'I wish I could pause this moment.',
    secretCaption: 'If I could live inside one memory for a little longer, it would feel like this.',
    tilt: -1.4,
  },
  {
    id: 4,
    filename: 'memory-4.jpg',
    src: '/assets/photos/memory-4.jpg',
    date: 'Memory 04',
    title: 'Simple & Beautiful',
    caption: 'Ordinary days become beautiful with you.',
    secretCaption: 'Even nothing-special days turn golden simply because you are in them.',
    tilt: 2.1,
  },
  {
    id: 5,
    filename: 'memory-5.jpg',
    src: '/assets/photos/memory-5.jpg',
    date: 'Memory 05',
    title: 'My Favourite Part',
    caption: "Every picture has a story, and you're my favourite part of it.",
    secretCaption: 'And I cannot wait to fill a whole lifetime of albums beside you.',
    tilt: -1.6,
  },
];
