// Content of the "about" window on the front page.
// Sections with no entries are not shown.

export interface Job {
  role: string;
  company: string;
  period: string; // e.g. '2019 – now'
  summary?: string;
}

export interface Study {
  school: string;
  degree: string;
  period: string;
}

export interface Hobby {
  title: string;
  text: string;
  image?: string; // a photo in public/about/, shown above the text
  imageAlt?: string;
}

export interface About {
  name: string;
  headline: string;
  // Portraits for the work/life switch, in public/about/. Until both are set,
  // a drawn figure is shown instead.
  photos: { work?: string; life?: string };
  intro: string[]; // one string per paragraph
  experience: Job[];
  education: Study[];
  skills: string[];
  // The "life" side of the switch.
  life: {
    headline: string;
    intro: string;
    hobbies: Hobby[];
  };
}

// From CW's LinkedIn profile (December 2026).
const about: About = {
  name: 'Cees-Willem Hofstede',
  headline: 'Senior Software Development Manager & Agile Coach',
  photos: {},
  intro: [
    'I help teams do great work by creating an environment where they can focus, collaborate, and improve. I have always been more of a generalist than a specialist, which allows me to adapt quickly and contribute wherever I am needed. I connect the dots between people, processes, and technology to keep things moving in the right direction.',
    'I believe in the power of flow. When people can truly focus and get into deep work, they grow, and great things happen. I create environments that allow for this by removing obstacles, guiding teams, and shaping ways of working that actually work. Scrum is a great foundation, but every team needs to make it their own. My goal is to help teams do just that and deliver great software in the process.',
  ],
  experience: [
    {
      role: 'Senior Software Development Manager',
      company: 'Zimmer Biomet, Delft',
      period: '2025 – now',
      summary:
        'Leading an international development team on two Software as a Medical Device products, available worldwide with FDA and EU MDR compliance. Designed a quality management system certified to ISO 13485, and a fully automated documentation and development workflow with compliance built in.',
    },
    {
      role: 'Agile Coach',
      company: 'Zimmer Biomet, Delft',
      period: '2018 – now',
      summary:
        'Helping teams embrace agility, collaborate, and keep improving, with Scrum as a foundation that each team makes its own.',
    },
    {
      role: 'Software Engineering Manager',
      company: 'Zimmer Biomet, Delft',
      period: '2021 – 2025',
      summary:
        'Guided the Software as a Medical Device teams at the Clinical Graphics department: coaching, career growth, planning and hiring. As Scrum Master and Release Train Engineer, helped the teams move to SAFe.',
    },
    {
      role: 'Senior Software Engineer',
      company: 'Zimmer Biomet, Delft',
      period: '2018 – 2021',
      summary:
        'Medical device software in Python and JavaScript, full-stack web and desktop, computer graphics and WebGL. Built a custom WebGL framework for rendering medical data in the browser.',
    },
    {
      role: 'Co-founder',
      company: 'ledwork',
      period: '2011 – now',
      summary:
        'Interactive lighting installations and art. I am responsible for everything software-related, including the highly optimised C++ framework that brings ledwork to life.',
    },
    {
      role: 'Project Manager',
      company: 'Insyde',
      period: '2014 – 2018',
    },
    {
      role: 'Software Engineer',
      company: 'Insyde, Delft',
      period: '2007 – 2014',
    },
    {
      role: 'Video Producer',
      company: 'Medis medical imaging systems',
      period: '2012 – 2013',
    },
  ],
  education: [
    { school: 'Delft University of Technology', degree: 'MSc Computer Science', period: '2014' },
    { school: 'Delft University of Technology', degree: 'BSc Computer Science', period: '2011' },
  ],
  skills: [
    'Software Quality Assurance',
    'Scaled Agile Framework',
    'Group Dynamics',
    'Professional Scrum Master I',
  ],
  // In CW's own words, from the project chat (December 2026).
  life: {
    headline: 'Husband, dad, musician and tinkerer',
    intro:
      'Happily married, with three lovely children. Outside of work I enjoy family time and going outside, and there is always something to play, build or brew.',
    hobbies: [
      { title: 'Music', text: 'Guitar, a bit of bass, and the nose flute when nobody\'s looking.' },
      { title: 'Woodworking', text: 'Making things from wood, including building my own guitars.' },
      { title: 'Tinkering', text: 'I love tinkering with technology, like a guitar with embedded motion-controlled light.' },
      { title: 'Brewing', text: 'Brewing beer with my two brothers-in-law.' },
      { title: 'Theatre', text: 'I often go to the theatre, mostly for comedy shows and stand-up.' },
      { title: 'Outdoors', text: 'Getting outside with the family whenever we can.' },
    ],
  },
};

export default about;
