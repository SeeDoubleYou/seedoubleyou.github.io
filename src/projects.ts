// Projects shown in the "projects" window on the front page.
// Add a project by adding an entry; images live in public/projects/.
// Pinned projects are shown first, then the rest, each by first publish date
// with the newest first. The order here only matters for projects published on
// the same day: put the newest one first.

export interface Project {
  name: string;
  tagline: string;
  role: string; // what I did on the project
  intro: string;
  image: string;
  imageAlt: string;
  imagePosition?: string; // CSS object-position for the visual, default centre
  link: string;
  linkLabel: string;
  published: string; // date it first went public, as YYYY-MM-DD
  pinned?: boolean; // show before all projects that aren't pinned
}

const projects: Project[] = [
  {
    name: 'ledwork',
    tagline: 'Interactive lightforms',
    role: 'Co-creator, one of four. I did the software design and engineering.',
    intro:
      'Tangible, autonomous lights that respond to touch and movement. Connected together they form a swarm of light in which new patterns keep emerging. Shown at SaloneSatellite in Milan in 2014. The swarm on this page is a tribute to it.',
    image: '/projects/ledwork.jpg',
    imageAlt: 'A cluster of glowing ledwork lights',
    link: '/ledwork/',
    linkLabel: 'Visit ledwork',
    published: '2014-04-08', // SaloneSatellite, Milan
    pinned: true,
  },
  {
    name: 'Kidster',
    tagline: 'Music quiz for kids',
    role: 'Software architect.',
    intro:
      'A family weekend project: a music quiz with 50 Dutch children\'s songs, for kids from 3 to 10 and their grown-ups. Guess the song and do the challenge of your colour. Play with printed cards or straight from your phone; all you need is Spotify.',
    image: '/projects/kidster.jpg',
    imageAlt: 'The Kidster start screen',
    imagePosition: 'top',
    link: '/kidster/',
    linkLabel: 'Play Kidster',
    published: '2026-12-12',
  },
  {
    name: 'Striptease',
    tagline: 'LED strip holders to 3D print',
    role: 'My own project: idea and design.',
    intro:
      'A generator for 3D printable LED strip holders. Pick your strip, a shape and a length, add a snap-on diffuser to soften the light, and download the parts for your printer. Everything runs in your browser.',
    image: '/projects/striptease.jpg',
    imageAlt: 'A 3D preview of an LED strip holder with its diffuser',
    link: '/striptease/',
    linkLabel: 'Open Striptease',
    published: '2026-12-23',
  },
  {
    name: 'Glimmerdelve',
    tagline: 'Tunnel-digging arcade game',
    role: 'My own project: idea and design.',
    intro:
      'Lemmings and Digger are the first two PC games I remember playing fondly. Digger\'s first level is still locked into my muscle memory, and to this day I enjoy the feel of the game. And the sound! Glimmerdelve is my homage to that classic, with some new elements of its own. You are Wick, a brass beetle with a lantern, digging for crystals in glowing caves and dropping geodes on the creatures that chase you. Play it in your browser; the code is on GitHub.',
    image: '/projects/glimmerdelve.jpg',
    imageAlt: 'Wick the beetle digging a lantern-lit tunnel between glowing crystals',
    link: '/glimmerdelve/',
    linkLabel: 'Play Glimmerdelve',
    published: '2026-12-30',
  },
  {
    name: 'Sleepytime',
    tagline: 'Sleep timer for Google TV',
    role: 'My own project: idea and design.',
    intro:
      'Press a button of your choice on the remote, pick a time or the end of the video, and the TV turns itself off. Try it on the project page; the code is on GitHub.',
    image: '/projects/sleepytime.jpg',
    imageAlt: 'The Sleepytime menu over a film scene with a lighthouse at sunset',
    link: '/sleepytime/',
    linkLabel: 'Try Sleepytime',
    published: '2026-12-26',
  },
  {
    name: 'ReVoice',
    tagline: 'Dub videos into another language',
    role: 'My own project: idea and design.',
    intro:
      'A tool that dubs videos, from short clips to full films, into another language, with voices based on the original ones. Drop in a film and pick a language, or run it from the command line or through an AI agent. Listen to a scene before and after on the project page; the code is on GitHub.',
    image: '/projects/revoice.jpg',
    imageAlt: 'A girl and a captain in a boat on the back of a whale, calling "Land ahoy!" in English and in Dutch',
    link: '/revoice/',
    linkLabel: 'Hear ReVoice',
    published: '2026-12-26',
  },
];

export default projects.sort(
  (a, b) =>
    Number(b.pinned ?? false) - Number(a.pinned ?? false) || b.published.localeCompare(a.published),
);
