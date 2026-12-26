// Projects shown in the "projects" window on the front page.
// Add a project by adding an entry; images live in public/projects/.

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
  },
  {
    name: 'Kidster',
    tagline: 'Music quiz for kids',
    role: 'Software architect.',
    intro:
      'A family weekend project: a music quiz with children\'s songs, made for Dutch kids from 3 to 10 and their grown-ups. Guess the song and do the challenge of your colour. Play with printed cards or straight from your phone; all you need is Spotify.',
    image: '/projects/kidster.jpg',
    imageAlt: 'The Kidster start screen',
    imagePosition: 'top',
    link: '/kidster/',
    linkLabel: 'Play Kidster',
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
  },
];

export default projects;
