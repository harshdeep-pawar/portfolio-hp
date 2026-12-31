export interface Credential {
  title: string;
  issuer: string;
  topic: string;
  logo?: string;
  date?: string;
  file?: string;
  verify?: string;
}
export const credentials: Credential[] = [
  {
    title: 'Frontend Web Development',
    issuer: 'Udemy',
    logo: 'udemy',
    topic: 'HTML, CSS, JavaScript',
    date: 'Sep 2025',
    file: 'udemy-frontend.png',
  },
  { title: 'C/C++ Programming Certification', issuer: 'Udemy', logo: 'udemy', topic: 'C, C++' },
  {
    title: 'Full Stack Web Development',
    issuer: 'GeeksforGeeks',
    logo: 'geeksforgeeks',
    file: 'full-stack.pdf',
    topic: 'React, Node.js, Express.js, MongoDB',
  },
  { title: 'Python Basics', issuer: 'Infosys Springboard', logo: 'infosys', topic: 'Python' },
  { title: 'Python Fundamentals 1', issuer: 'Infosys Springboard', logo: 'infosys', topic: 'Python' },
  { title: 'Python Fundamentals 2', issuer: 'Infosys Springboard', logo: 'infosys', topic: 'Python' },
  {
    title: 'Generative AI for Code Completion',
    issuer: 'Coursera',
    logo: 'coursera',
    topic: 'Generative AI, code completion',
    date: 'Aug 2025',
    file: 'coursera-genai.png',
  },
  {
    title: 'CMake, Tests and Tooling for C/C++ Projects',
    issuer: 'Udemy',
    logo: 'udemy',
    topic: 'CMake, testing, C/C++',
    date: 'Sep 2025',
    file: 'udemy-cmake.png',
  },
  {
    title: 'CSS, Bootstrap, JavaScript and PHP Stack',
    issuer: 'Udemy',
    logo: 'udemy',
    topic: 'Bootstrap, JavaScript, PHP',
    date: 'Aug 2025',
    file: 'udemy-css-bootstrap.png',
  },
  {
    title: 'Cloud Foundations',
    issuer: 'AWS Academy',
    logo: 'amazonwebservices',
    topic: 'AWS, cloud computing',
    date: 'Nov 2025',
    file: 'aws-cloud.png',
    verify: 'https://www.credly.com/go/fPPNT3Qs',
  },
  {
    title: 'Linux Fundamentals (RH104)',
    issuer: 'Red Hat',
    logo: 'redhat',
    topic: 'Linux',
    date: 'Dec 2025',
    file: 'redhat-linux.png',
  },
  // The original Git and Java certificates contain grades. Keep their gallery entries text-only.
  {
    title: 'Git Training',
    issuer: 'IIT Bombay · Spoken Tutorial',
    topic: 'Git, version control',
    date: 'Dec 2025',
  },
  { title: 'Core Java Programming', issuer: 'CDGI', topic: 'Java, corporate training', date: '2025' },
];
export const events: Credential[] = [
  {
    title: 'Gen AI Exchange Hackathon 2025',
    issuer: 'Google Cloud & Hack2skill',
    topic: 'Contributed a prototype for an AI tool to combat misinformation.',
    date: 'Jan 2026',
    file: 'gen-ai-hackathon.png',
  },
  {
    title: 'Wireless Hackathon',
    issuer: 'SLIET & Unstop',
    topic: 'Participated in the wireless hackathon at techFEST 2025 in Punjab.',
    date: '2025',
    file: 'wireless-hackathon.png',
  },
];
export const previews = [...credentials, ...events].filter((c) => c.file);
