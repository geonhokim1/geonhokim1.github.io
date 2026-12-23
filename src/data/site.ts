// Profile, interests, honors and education.
// News and projects live in src/content/ as Markdown files.

export const site = {
  name: 'Geonho Kim',
  dept: 'Computer Science and Engineering',
  school: { label: 'UNIST', href: 'https://www.unist.ac.kr' },
  lab: { label: 'CoCoLab', href: 'https://sites.google.com/view/unist-cocolab' },
  role: 'Undergraduate Research Intern at',
  roleSince: '(since Dec. 2025)',
  status: 'Incoming Integrated M.S./Ph.D. Student, CSE, UNIST',
  statusWhen: '(Mar. 2027)',
  description:
    'Geonho Kim, CSE undergraduate at UNIST and research intern at CoCoLab, interested in serving systems for LLMs and agentic AI and in efficient neural network architectures.',

  // Shown as text on purpose (no mailto link) to keep it out of simple scrapers.
  emailDisplay: 'rlarjsgh02 [at] unist.ac.kr',
  // Set to 'https://github.com/geonhokim1' to show the GitHub link.
  github: null as string | null,

  // Set to your LinkedIn profile URL to show the link, e.g. 'https://www.linkedin.com/in/...'
  linkedin: 'https://www.linkedin.com/in/geonhokim/' as string | null,

  // Put a cleaned public PDF at public/cv.pdf, then set this to '/cv.pdf'.
  cv: '/cv.pdf' as string | null,

  // Put an EXIF-stripped photo at public/profile.jpg, then set this to '/profile.jpg'.
  photo: '/profile.jpg' as string | null,

  // Image shown when the link is shared (KakaoTalk, Slack, LinkedIn, ...).
  // '/og.png' is a text card without a photo. Use '/profile.jpg' to show your photo instead.
  ogImage: '/og.png',
};

export const about =
  'I am an undergraduate student in Computer Science and Engineering at UNIST and a research intern at CoCoLab (Computer Architecture and Co-design Research Group), and will begin the integrated M.S./Ph.D. program at UNIST in March 2027. My research interests lie in serving systems for LLMs and agentic AI, and in efficient neural network architectures.';

export const interests = [
  'Serving Systems for LLM and Agentic AI',
  'Efficient Neural Network Architectures',
];

export const honors = [
  { title: 'Minister of Trade, Industry and Resources Award', detail: '26th Korea Semiconductor Design Contest', date: 'Oct. 2025' },
  { title: 'Best Research Award', detail: 'UNIST Undergraduate Interdisciplinary Research Project (UIRP)', date: 'Oct. 2025' },
];

export const education = [
  { degree: 'Integrated M.S./Ph.D. in Computer Science and Engineering', school: 'UNIST', period: 'Starting Mar. 2027' },
  { degree: 'B.S. in Computer Science and Engineering', school: 'UNIST', period: 'Mar. 2021 to Feb. 2027 (expected)' },
];
