export const story = [
  {
    title: 'A hobby',
    body: 'I initially started learning to code through Codecademy, purely as a hobby.',
  },
  {
    title: 'A problem',
    body: 'Then I got really into Hypixel Skyblock, and searching up player statistics got annoying at times.',
  },
  {
    title: 'A fix',
    body: "So I did something about it: a Discord bot that gathers every important player stat in one place, using web scraping and multiple APIs including Hypixel's.",
  },
  {
    title: 'A career',
    body: 'I enjoyed the process so much I decided to do this full time. A few years later, here I am, an Aspiring Software Engineer!',
  },
]

export const experience = [
  {
    title: 'Web Developer',
    org: 'Pocketride Inc',
    period: 'March 2026 — Present',
    points: [
      'Accelerated website migration from WordPress to Next.js 15 (App Router) with TypeScript, enabling SSG/ISR rendering for city SEO pages & reducing estimated page load time by 40% through static generation.',
      'Architected a RAG-based conversational pipeline using LangGraph for multi-step reasoning and Chroma as a vector store, improving chatbot response accuracy by 35% as measured by QA evaluation benchmarks.',
    ],
    stack: ['Next.JS', 'TypeScript', 'LangGraph', 'Chroma', 'Supabase'],
  },
  {
    title: 'Full-Stack Developer',
    org: 'Kognitive Sales Solutions Freelancer',
    period: 'September 2025 — April 2026',
    points: [
      'Developed a real-time full-stack auction platform using Angular, Node.js/Express, MySQL, and Socket.IO, supporting 60+ concurrent users with live bidding, notifications, and admin auction summaries.',
      'Engineered transaction-safe bidding APIs & WebSocket-based live updates to maintain synchronized auction state, support reliable bid processing & ensure users received accurate real-time changes throughout each auction.',
      'Built a real-time reporting dashboard to visualize bid activity, participant engagement, and final sale outcomes across 50 items in addition to an end-of-auction raffle, improving auction transparency and user decision-making.',
    ],
    stack: ['Angular', 'Express', 'TypeScript', 'HTML5/CSS'],
  },
]

export const projects = [
  {
    name: 'Deep-Sea Exploration Web App',
    points: [
      'Built a full-stack web app using React & Node.js/Express to visualize ocean terrain data in a 7h hackathon.',
      'Processed CSV datasets into structured formats and REST APIs to serve terrain & map data efficiently.',
      'Designed interactive map visualizations enabling users to toggle data layers & explore seabeds dynamically.',
      'Achieved 1st place out of 20 teams at the Western Engineering Programming Competition for delivering a polished, fully functional prototype.',
    ],
    stack: ['React', 'Node.JS', 'Express', 'JavaScript'],
    href: 'https://github.com/stevensalib05/wec-stuff-main',
  },
  {
    name: 'Discord Bot Implementing many APIs',
    points: [
      'Developed a multi-purpose Discord bot using Node.js and Discord.js that serves 100+ users daily, integrating external APIs to deliver real-time commands, automated responses, and player statistics.',
      'Implemented data pipelines using Cheerio (web scraping), file system & game APIs to process user statistics.',
      'Applied Kanban methodology: ideas logged into a backlog to be developed later.',
      'Automated player stat lookups, reducing query times from 30s to under 1s, greatly improving responsiveness.',
    ],
    note: 'This was the project that led to me wanting to pursue Software Development as a full time career. It may not be a lot, but I hold it close.',
    stack: ['Node.JS', 'Discord.JS API', 'Cheerio', 'FS'],
    href: 'https://github.com/stevensalib05/Disc-Bot',
  },
  {
    name: 'Western Seat Sonar',
    points: [
      'Built a browser-based seat detection system using WebRTC and JavaScript, leveraging camera input to detect seat occupancy in real time within the browser across different seating scenarios.',
      'Implemented pixel-level collision detection to classify seat usage, updating system state across all analyzed frames.',
      'Tested performance across 100+ recorded scenarios, tuning collision thresholds to reduce false positives.',
      'Collaborated in a team of 3 to deliver a working prototype, earning 2nd place out of 20 teams in a student-hosted hackathon.',
    ],
    note: 'This project is all over the place in the sense where it was a Stupid Hackathon, so the entire point was to make something stupid. Not only did we do something with a useless purpose, but we also tried to make the code look as horrible as possible by putting it all in one file!',
    stack: ['JavaScript', 'HTML/CSS', 'WebRTC'],
    href: 'https://github.com/stevensalib05/consent-driven-development',
  },
  {
    name: 'Wallet Watcher',
    points: [
      'Built a Full Stack web application with my tech stack being React as my frontend and Spring Boot as my backend, implementing OAuth2 as a login mechanism.',
      "Utilized PostgreSQL as the primary database while utilizing RESTful APIs to store sensitive data such as user's expenses, income, financial goals, etc.",
    ],
    note: 'This project served one singular purpose of trying out a new framework that I never used prior, that being Spring Boot. This was meant to push me out of my comfort zone and try out something new!',
    stack: ['TypeScript', 'HTML5/CSS', 'React', 'Spring Boot', 'PostgreSQL'],
    href: 'https://github.com/stevensalib05/WalletWatcher',
  },
]

export const contacts = [
  { label: 'Email', value: 'stevensalib2005@gmail.com', href: 'mailto:stevensalib2005@gmail.com' },
  { label: 'Phone', value: '(226)-246-9117', href: 'tel:+12262469117' },
  { label: 'GitHub', value: 'github.com/stevensalib05', href: 'https://github.com/stevensalib05', external: true },
]
