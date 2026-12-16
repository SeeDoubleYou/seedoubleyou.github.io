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

export interface About {
  name: string;
  headline: string;
  intro: string[]; // one string per paragraph
  experience: Job[];
  education: Study[];
  skills: string[];
}

// TODO: fill in from CW's LinkedIn profile. Nothing here may be guessed.
const about: About = {
  name: 'Cees-Willem Hofstede',
  headline: 'Software design and engineering',
  intro: [],
  experience: [],
  education: [],
  skills: [],
};

export default about;
