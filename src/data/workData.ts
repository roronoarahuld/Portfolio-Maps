// ─── Work History Data ──────────────────────────────────────────────────────
// Add or edit entries here. All components read from this single source.

import type { Work } from '../types';

export const WORK_DATA: Work[] = [
  {
    id: 'hgc',
    company: 'Homeville Group Consulting',
    companyHindi: 'होमविले कंसल्टिंग प्राइवेट लिमिटेड',
    initials: 'HGC',
    roleLabel: 'Current Role',          // shown in list card label
    role: 'Team Lead',                  // shown in list card value
    detailRole: 'Team Lead – Front-End Developer', // shown in detail card
    duration: 'March 2022 to Present',
    location: 'Lower Parel, Mumbai',
    coords: [19.0024, 72.8276],         // Kamala Mills, Lower Parel
    description:
      'Joined Homeville as a Senior Software Engineer working on Angular-based systems and gradually moved into a Team Lead role overseeing mobile app development. At Homeville I take full ownership of the frontend and mobile direction — from making UI/UX decisions to managing the team building in-house React Native apps. It\'s where I\'ve grown from an individual contributor into someone who shapes how products are built, not just someone who builds them.',
  },
  {
    id: 'at',
    company: 'AnandPushp Technologies',
    companyHindi: 'आनंदपुष्प टेक्नोलॉजीज',
    initials: 'AT',
    roleLabel: 'Role',
    role: 'UI Developer',
    detailRole: 'UI Developer',
    duration: 'June 2021 to March 2022',
    location: 'Kolkata',
    coords: [19.188064, 72.786363],         // edge of Mumbai map (north)
    description:
      'Worked as a UI Developer building responsive and interactive web interfaces across multiple client projects. Focused on clean, semantic code and seamless cross-browser compatibility.',
  },
  {
    id: 'mccann',
    company: 'McCann (Craft)',
    companyHindi: 'मैकेन क्राफ्ट',
    initials: 'C',
    roleLabel: 'Role',
    role: 'Front-End Developer',
    detailRole: 'Front-End Developer',
    duration: 'April 2019 to June 2021',
    location: 'Chinchpokli, Mumbai',
    coords: [18.9903, 72.8314],         // Chinchpokli
    description:
      'Worked as a Front-End Developer at McCann\'s digital production division, Craft. Delivered pixel-perfect frontend solutions for global brands including Garnier, L\'Oréal, and Staples. Owned end-to-end frontend builds from Figma handoffs to production.',
  },
  {
    id: 'iit',
    company: 'IIT Bombay',
    companyHindi: 'आईआईटी बॉम्बे',
    initials: 'IB',
    roleLabel: 'Role',
    role: 'Web / UI Developer',
    detailRole: 'Web / UI Developer',
    duration: 'April 2018 to April 2019',
    location: 'Powai, Mumbai',
    coords: [19.1301, 72.9159],         // IIT Powai campus
    description:
      'Contributed to web-based research and institutional projects at IIT Bombay. Built functional, academic-grade web interfaces while working closely with research teams on digital tooling needs.',
  },
  {
    id: 'digitallatte',
    company: 'Digitallatte',
    companyHindi: 'डिजिटललाटे',
    initials: 'D',
    roleLabel: 'Role',
    role: 'Web Developer',
    detailRole: 'Web Developer',
    duration: 'April 2017 to March 2018',
    location: 'Vidyavihar, Mumbai',
    coords: [19.0783, 72.8960],         // Vidyavihar
    description:
      'Built client websites from scratch and delivered digital solutions. Developed foundational skills across HTML, CSS, JavaScript and CMS-based development during this early career role.',
  },
  {
    id: 'suggestto',
    company: 'Suggestto PVT LTD',
    companyHindi: 'सजेस्टो प्राइवेट लिमिटेड',
    initials: 'SPL',
    roleLabel: 'Role',
    role: 'Web Developer',
    detailRole: 'Web Developer',
    duration: 'July 2016 to March 2017',
    location: 'Sakinaka, Mumbai',
    coords: [19.1115, 72.8893],         // Sakinaka
    description:
      'Kicked off professional career as a Web Developer at Suggestto. Worked on building and maintaining web applications, gaining hands-on experience with real client delivery and industry-standard development practices.',
  },
];