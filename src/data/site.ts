// Profile, interests, honors and education.
// News and projects live in src/content/ as Markdown files.

export const site = {
  name: 'Geonho Kim',
  nameKo: '김건호',
  affiliation: 'Computer Science and Engineering, UNIST',
  dept: 'Computer Science and Engineering',
  school: { label: 'UNIST', href: 'https://www.unist.ac.kr' },
  lab: { label: 'CoCoLab', href: 'https://sites.google.com/view/unist-cocolab' },
  role: 'Undergraduate Research Intern at',
  roleSince: '(since Dec. 2025)',
  status: 'Incoming Integrated M.S./Ph.D. Student, CSE, UNIST',
  statusWhen: '(Mar. 2027)',
  description:
    'Geonho Kim, CSE undergraduate at UNIST and research intern at CoCoLab, interested in serving systems for LLMs and agentic AI and in neural network architectures.',

  // Shown as text on purpose (no mailto link) to keep it out of simple scrapers.
  emailDisplay: 'rlarjsgh02 [at] unist.ac.kr',
  github: 'https://github.com/geonhokim1',

  // Set to your LinkedIn profile URL to show the link, e.g. 'https://www.linkedin.com/in/...'
  linkedin: 'https://www.linkedin.com/in/geonhokim/' as string | null,

  // Put a cleaned public PDF at public/cv.pdf, then set this to '/cv.pdf'.
  cv: null as string | null,

  // Put an EXIF-stripped photo at public/profile.jpg, then set this to '/profile.jpg'.
  photo: null as string | null,
};

export const about =
  'I am an undergraduate student in Computer Science and Engineering at UNIST and a research intern at CoCoLab (Computer Architecture and Co-design Research Group), and will begin the integrated M.S./Ph.D. program at UNIST in March 2027. My research interests lie in serving systems for LLMs and agentic AI, and in neural network architectures. I have worked across the stack, from FPGA acceleration of GNN inference to deep learning models for vision and scientific imaging.';

export const interests = [
  'Serving Systems for LLM and Agentic AI',
  'Neural Network Architectures',
];

export const honors = [
  { title: 'Minister of Trade, Industry and Energy Award', detail: '26th Korea Semiconductor Design Contest', date: 'Oct. 2025' },
  { title: 'Best Research Award', detail: 'UNIST Undergraduate Interdisciplinary Research Project (UIRP)', date: 'Oct. 2025' },
];

export const education = [
  { degree: 'Integrated M.S./Ph.D. in Computer Science and Engineering', school: 'UNIST', period: 'Starting Mar. 2027' },
  { degree: 'B.S. in Computer Science and Engineering', school: 'UNIST', period: 'Mar. 2021 to Feb. 2027 (expected)' },
];
