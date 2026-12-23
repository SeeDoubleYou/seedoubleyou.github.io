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
      'A family weekend project: a music quiz with 50 Dutch children\'s songs, for kids from 3 to 10 and their grown-ups. Guess the song and do the challenge of your colour. Play with printed cards or straight from your phone; all you need is Spotify.',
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
      'A generator for 3D printable LED strip holders. Pick your strip, a shape and a length, add a snap-on diffuser to soften the light, and download the parts for your printer. Everything runs in your browser. Corner pieces are still to come.',
    image: '/projects/striptease.jpg',
    imageAlt: 'A 3D preview of an LED strip holder with its diffuser',
    link: '/striptease/',
    linkLabel: 'Open Striptease',
  },
];

export default projects;
