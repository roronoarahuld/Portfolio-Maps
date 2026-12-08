// PROJECTS_DATA — source of truth for the Projects panel and detail page.
//
// Content: Portfolio-Maps-Project-Content.md (confirmed by the owner).
// Descriptions are copied verbatim. Headlines and the three points only
// restate what the descriptions say — no invented numbers or outcomes.
//
// Where no measurable result exists, the third point is "What I learned".
// Change it to "Result" once you have a real figure.
//
// Screenshots: the owner's originals from the old portfolio repo
// (roronoarahuld/My-Portfolio, src/images) where available — app screens at
// full resolution with the backdrop made transparent, site screenshots scaled
// to 2560px — plus captures from the live sites taken on 6 Dec 2026.
// Owner confirmed the app data shown is dummy data. The old repo's Bharat
// Housing Network portal screenshots (bhn_1-3) are NOT used: they show
// applicant names and bank account numbers — confirm they are dummy first.
//
// Before launch: check all live links (Staples blocks automated checks),
// and confirm each employer is fine with its work being shown.

import type { Project } from '../types';

import singularityApp1 from '../assets/projects/singularity-app-1.webp';
import singularityApp2 from '../assets/projects/singularity-app-2.webp';
import singularityApp3 from '../assets/projects/singularity-app-3.webp';
import singularityApp4 from '../assets/projects/singularity-app-4.webp';
import singularityApp5 from '../assets/projects/singularity-app-5.webp';
import singularityApp6 from '../assets/projects/singularity-app-6.webp';
import singularityApp7 from '../assets/projects/singularity-app-7.webp';
import fieldforce1 from '../assets/projects/bhn-fieldforce-1.webp';
import fieldforce2 from '../assets/projects/bhn-fieldforce-2.webp';
import fieldforce3 from '../assets/projects/bhn-fieldforce-3.webp';
import fieldforce4 from '../assets/projects/bhn-fieldforce-4.webp';
import fieldforce5 from '../assets/projects/bhn-fieldforce-5.webp';
import creditworldHome from '../assets/projects/singularity-creditworld-home-hd.webp';
import creditworldPortal from '../assets/projects/singularity-creditworld-portal.webp';
import creditworldProducts from '../assets/projects/singularity-creditworld-2-credit-products.jpg';
import bhnHome from '../assets/projects/bharat-housing-network-1-home.jpg';
import bhnAbout from '../assets/projects/bharat-housing-network-2-about.jpg';
import puneriHome from '../assets/projects/puneri-paltan-home-hd.webp';
import puneriFixtures from '../assets/projects/puneri-paltan-2-fixtures.jpg';
import jobsHome from '../assets/projects/jobs-in-education-home-hd.webp';
import jobsFeatures from '../assets/projects/jobs-in-education-2-features.jpg';
import staplesLanding from '../assets/projects/staples-tru-red-1-landing.jpg';
import staplesPen from '../assets/projects/staples-tru-red-2-pen-meets-paper.webp';

const LEARNED = 'What I learned';

// Display order: by strength for a team lead (see the content file).
export const PROJECTS_DATA: Project[] = [
  // ── 1 ─────────────────────────────────────────────────────────────────────
  {
    id: 'singularity-app',
    title: 'Singularity App',
    company: 'Homeville Group',
    subtitle: 'Project handled during my time at Homeville Group',
    tagline: 'The loan app that took me from web developer to team lead',
    highlight: 'web developer to team lead',
    summary:
      'The customer loan app from Singularity CreditWorld. I built the entire UI and front end in React Native while learning it.',
    description: [
      'Singularity App is the customer loan app from Singularity CreditWorld, and it was a major turning point in my career. It marked my move from Web Developer to App Developer.',
      'The project pushed me beyond my comfort zone. I took responsibility for building the entire UI and front end while learning React Native at the same time. It was a hands-on experience: I had to grasp mobile concepts quickly, optimise performance and deliver a seamless user experience.',
      'Our team started with three members, including me. As the project evolved and my skills grew, I was promoted to Team Leader and led a team of six. With the larger team we enhanced and optimised the Singularity App and began work on several other app projects.',
      'Moving from individual contributor to team leader was challenging and rewarding. I learned to mentor developers, manage workflows and oversee delivery. The role refined my ability to design scalable UI components, improve application performance and collaborate across teams. It also made me confident building a mobile app from the ground up, and it was the stepping stone that took me from developer to app developer and leader.',
    ],
    tech: ['React Native'],
    device: 'phone',
    cover: singularityApp1,
    heroImages: [singularityApp1, singularityApp3, singularityApp4, singularityApp5],
    features: [
      {
        label: 'Problem',
        heading: 'A loan app, on a platform I was new to',
        text: 'Singularity CreditWorld needed a customer loan app. I took responsibility for the entire UI and front end while learning React Native at the same time.',
        image: singularityApp2,
      },
      {
        label: 'Decision',
        heading: 'Learn mobile fast, and build it properly',
        text: 'I grasped mobile concepts quickly and focused on performance, a seamless user experience and scalable UI components.',
        image: singularityApp6,
      },
      {
        label: 'Result',
        heading: 'The team grew from three to six',
        text: 'As the project evolved I was promoted to Team Leader. With a team of six we enhanced and optimised the app and began work on several other app projects.',
        image: singularityApp7,
      },
    ],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.singularitycredit.app',
    liveLabel: 'View on Google Play',
  },

  // ── 2 ─────────────────────────────────────────────────────────────────────
  {
    id: 'bhn-fieldforce',
    title: 'BHN FieldForce',
    company: 'Homeville Group',
    subtitle: 'Project handled during my time at Homeville Group',
    tagline: 'No designers on the team, so I designed the prototype myself',
    highlight: 'designed the prototype myself',
    summary:
      'A React Native app for field staff, with screens for tasks, leads, field investigation and cash collection.',
    description: [
      'BHN FieldForce is the second major app my team and I built after delivering the Singularity App. It is a mobile app for field staff, with screens for tasks, leads, field investigation and cash collection. I took charge of the UI and front-end development while making sure the experience stayed seamless.',
      'Unlike the previous project, we did not have enough designers. I stepped in and designed a minimal prototype myself. It was a new challenge, but it gave me deeper insight into UI/UX principles and made development more efficient, because the team built from a clear prototype instead of guesses.',
      'My team and I then turned the prototype into a fully working React Native app. We focused on reusable components, performance and smooth navigation to give users a polished, intuitive experience.',
      'The project strengthened my leadership. I guided the team through problem-solving, debugging and process improvements, and learned to deliver under constraints with limited resources. It deepened my mobile app expertise and showed me how much design, development and team management have to be balanced to ship a high-quality app.',
    ],
    tech: ['React Native', 'Figma'],
    device: 'phone',
    cover: fieldforce2,
    heroImages: [fieldforce2, fieldforce3, fieldforce4, fieldforce5],
    features: [
      {
        label: 'Problem',
        heading: 'Not enough designers',
        text: 'Unlike the Singularity App, we did not have enough designers to give the team a design to build from.',
        image: fieldforce1,
      },
      {
        label: 'Decision',
        heading: 'A minimal prototype, then a React Native build',
        text: 'I designed a minimal prototype myself, so the team built from a clear prototype instead of guesses. We turned it into a working React Native app with reusable components, good performance and smooth navigation.',
        image: fieldforce3,
      },
      {
        label: LEARNED,
        heading: 'Leading with limited resources',
        text: 'Guiding the team through problem-solving and debugging under constraints showed me how much design, development and team management have to be balanced to ship a high-quality app.',
        image: fieldforce4,
      },
    ],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.homeville.fieldforce',
    liveLabel: 'View on Google Play',
  },

  // ── 3 ─────────────────────────────────────────────────────────────────────
  {
    id: 'singularity-creditworld',
    title: 'Singularity CreditWorld',
    company: 'Homeville Group',
    subtitle: 'Project handled during my time at Homeville Group',
    tagline: 'A finance website and loan portal, built for trust',
    highlight: 'built for trust',
    summary:
      'The official website of an RBI-approved NBFC, built from scratch, and the customer portal I enhanced.',
    description: [
      'At Homeville Group I developed the official Singularity CreditWorld website from scratch and enhanced its customer portal.',
      'Singularity CreditWorld is an RBI-approved Non-Banking Financial Company (NBFC) offering retail credit products and solutions in impact sectors such as housing, MSME, solar, education, health and agri-allied and renewable energy. Its loan offerings include housing loans, property loans, solar loans and personal loans, also accessible through its mobile app.',
      'The website presents the company and its products. The customer portal I worked on lets users apply for loans, track their application status and complete the necessary procedures without friction. For a financial service, trust and clarity matter as much as speed, so I focused on clear flows and accessible design.',
      'The project gave me valuable experience building and improving financial service platforms that put user experience and accessibility first.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Angular'],
    device: 'browser',
    cover: creditworldHome,
    heroImages: [creditworldHome],
    features: [
      {
        label: 'Problem',
        heading: 'A website and a loan portal',
        text: 'The company needed an official website for its credit products, and a customer portal where users apply for loans and track their application status.',
        image: creditworldHome,
      },
      {
        label: 'Decision',
        heading: 'Clear flows and accessible design',
        text: 'I built the website from scratch and enhanced the portal. For a financial service, trust and clarity matter as much as speed, so I focused on clear flows and accessible design.',
        image: creditworldPortal,
      },
      {
        label: LEARNED,
        heading: 'User experience in financial services',
        text: 'Building and improving financial service platforms that put user experience and accessibility first.',
        image: creditworldProducts,
      },
    ],
    liveUrl: 'https://singularitycredit.com/',
    liveLabel: 'Visit live website',
  },

  // ── 4 ─────────────────────────────────────────────────────────────────────
  {
    id: 'bharat-housing-network',
    title: 'Bharat Housing Network',
    company: 'Homeville Group',
    subtitle: 'Project handled during my time at Homeville Group',
    tagline: 'A full portal revamp, built on reusable components',
    highlight: 'reusable components',
    summary:
      'As Senior Software Engineer I revamped the entire portal: its design, its structure and a scalable UI framework.',
    description: [
      'Bharat Housing Network was a transformative project in my career. It put me in an extremely fast-paced environment where delivering results was the top priority. As a Senior Software Engineer, I was responsible for revamping the entire portal: refining its design and reorganising its structure for better scalability and performance.',
      'I came in with a strong foundation in HTML and CSS, and the project pushed me to become even more efficient in front-end development. I also took the initiative to learn Angular, which let me contribute to Angular tasks and improved my problem-solving.',
      'My key contributions were setting up the theme, designing reusable components, and building a consistent, scalable UI framework so that future pages could be developed faster and look the same.',
      'Working under high-pressure deadlines taught me to adapt quickly to new technologies. It reinforced the importance of modular, maintainable code, better UI/UX and close collaboration in a fast-moving team. The project expanded my technical skill set and sharpened my ability to deliver high-quality solutions efficiently.',
    ],
    tech: ['HTML', 'CSS', 'Angular'],
    device: 'browser',
    cover: bhnHome,
    heroImages: [bhnHome],
    features: [
      {
        label: 'Problem',
        heading: 'A portal that needed to scale',
        text: 'The portal needed its design refined and its structure reorganised for better scalability and performance, in a fast-paced environment where results came first.',
        image: bhnHome,
      },
      {
        label: 'Decision',
        heading: 'Theme, reusable components, one UI framework',
        text: 'I set up the theme, designed reusable components and built a consistent, scalable UI framework, so future pages could be developed faster and look the same. I also learned Angular to take on Angular tasks.',
        image: bhnAbout,
      },
      {
        label: LEARNED,
        heading: 'Modular code under pressure',
        text: 'High-pressure deadlines taught me to adapt quickly to new technologies, and reinforced the value of modular, maintainable code and close collaboration.',
        image: bhnHome,
      },
    ],
    liveUrl: 'https://bharathousingnetwork.com/',
    liveLabel: 'Visit live website',
  },

  // ── 5 ─────────────────────────────────────────────────────────────────────
  {
    id: 'puneri-paltan',
    title: 'Puneri Paltan',
    company: 'Digitallatte',
    subtitle: 'Project handled during my time at Digitallatte',
    tagline: 'Live match-day updates for a Pro Kabaddi League team',
    highlight: 'Live match-day updates',
    summary:
      'The official website of the Puneri Paltan team. I updated its content in real time during matches.',
    description: [
      'Puneri Paltan is the official website of the Pro Kabaddi League team. It keeps fans up to date with the latest news, match schedules, player stats and more, with a user-friendly interface that makes it easy for fans to stay connected with the team.',
      'At Digitallatte I was primarily responsible for updating content in real time during the team’s matches. That meant managing live scores, team updates, match highlights and other dynamic content while the game was on, so visitors always saw what was happening.',
      'The work gave me hands-on experience with high-traffic sports websites. Match days bring sharp traffic peaks, so I learned to publish quickly and accurately under pressure, to manage real-time content updates, and to keep the site performing smoothly during peak hours.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    device: 'browser',
    cover: puneriHome,
    heroImages: [puneriHome],
    features: [
      {
        label: 'Problem',
        heading: 'Fans want to know what is happening now',
        text: 'On match days, fans expect live scores, team updates and highlights while the game is on.',
        image: puneriFixtures,
      },
      {
        label: 'Decision',
        heading: 'Real-time content during every match',
        text: 'I managed live scores, team updates, match highlights and other dynamic content during matches, so visitors always saw what was happening.',
        image: puneriHome,
      },
      {
        label: LEARNED,
        heading: 'Publishing through traffic peaks',
        text: 'Match days bring sharp traffic peaks. I learned to publish quickly and accurately under pressure and keep the site performing smoothly during peak hours.',
        image: puneriFixtures,
      },
    ],
    liveUrl: 'https://www.puneripaltan.com/',
    liveLabel: 'Visit live website',
  },

  // ── 6 ─────────────────────────────────────────────────────────────────────
  {
    id: 'jobs-in-education',
    title: 'Jobs in Education',
    company: 'AnandPushp Technologies',
    subtitle: 'Project handled during my time at AnandPushp Technologies',
    tagline: 'The startup where I first worked with React',
    highlight: 'first worked with React',
    summary:
      'At the Jobs in Education startup I worked as a UI Developer on three front-end projects.',
    description: [
      'Jobs in Education is a startup where I worked as a UI Developer. I handled three projects there, all focused on front-end development.',
      'I used my primary skills, HTML, CSS and JavaScript, together with Material UI, to build responsive, user-friendly interfaces that worked across devices. As a small startup team we moved fast, so I was involved from interface to finished page.',
      'It was also where I first worked with React. Learning it on the job expanded my expertise in modern web development and prepared me for the larger React and React Native work that followed. The experience improved my technical skills while contributing to the growth of the platform.',
    ],
    tech: ['HTML', 'CSS', 'Material UI', 'React'],
    device: 'browser',
    cover: jobsHome,
    heroImages: [jobsHome],
    features: [
      {
        label: 'Problem',
        heading: 'A small team that moves fast',
        text: 'The startup needed responsive, user-friendly interfaces that worked across devices, delivered quickly by a small team.',
        image: jobsHome,
      },
      {
        label: 'Decision',
        heading: 'Core skills and Material UI, then React',
        text: 'I built with HTML, CSS, JavaScript and Material UI, involved from interface to finished page, and learned React on the job.',
        image: jobsFeatures,
      },
      {
        label: LEARNED,
        heading: 'A foundation for React Native',
        text: 'Learning React here expanded my modern web development skills and prepared me for the larger React and React Native work that followed.',
        image: jobsHome,
      },
    ],
    liveUrl: 'https://www.jobsineducation.net/',
    liveLabel: 'Visit live website',
  },

  // ── 7 ─────────────────────────────────────────────────────────────────────
  {
    id: 'staples-tru-red',
    title: 'Staples Tru Red',
    company: 'McCann',
    subtitle: 'Project handled during my time at McCann',
    tagline: 'On-brand campaign pages and banners for Staples',
    highlight: 'campaign pages and banners',
    summary:
      'At McCann I developed landing pages and banners for Staples’ Tru Red marketing campaigns.',
    description: [
      'During my time at McCann, I worked on Staples Tru Red, where we developed landing pages and banners for Staples’ marketing campaigns.',
      'My role was to make sure every page and banner was visually appealing, responsive and true to the brand’s identity. Campaign work has tight deadlines and many format variations, so I focused on building reusable, consistent pieces that held up across screen sizes.',
      'The project also strengthened my front-end skills and taught me web asset optimization: keeping images and banners light so campaign pages load quickly without losing visual quality.',
    ],
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    device: 'browser',
    cover: staplesPen,
    heroImages: [staplesPen],
    features: [
      {
        label: 'Problem',
        heading: 'Many formats, tight deadlines',
        text: 'Campaign work comes with tight deadlines and many format variations, and every page and banner has to stay true to the brand.',
        image: staplesPen,
      },
      {
        label: 'Decision',
        heading: 'Reusable, consistent pieces',
        text: 'I built reusable, consistent pieces that held up across screen sizes, keeping every page and banner visually appealing and responsive.',
        image: staplesLanding,
      },
      {
        label: LEARNED,
        heading: 'Web asset optimisation',
        text: 'Keeping images and banners light so campaign pages load quickly without losing visual quality.',
        image: staplesPen,
      },
    ],
    liveUrl: 'https://www.staples.ca/a/content/tru-red',
    liveLabel: 'Visit live website',
  },
];
