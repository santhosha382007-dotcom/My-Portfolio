export interface SocialLink {
  id: 'email' | 'linkedin' | 'github' | 'whatsapp' | 'instagram';
  label: string;
  href: string;
  displayValue: string;
  isPlaceholder: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface BusinessLinkConfig {
  id: string;
  label: string;
  companyName: string;
  url: string | null;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Last navigation item pointing to the separate AATHIAA Venture Solutions website.
 * Override via `VITE_AATHIAA_URL` in environment variables if the domain changes.
 */
export const BUSINESS_LINK: BusinessLinkConfig = {
  id: 'business',
  label: 'My Business',
  companyName: 'AATHIAA Venture Solutions',
  url:
    (import.meta.env.VITE_AATHIAA_URL as string | undefined)?.trim() ||
    'https://aathiaa-portfolio-7zzy.onrender.com',
};

export const PROFILE = {
  brandName: 'SANTHOSH',
  ownerName: 'Santhosh A.',
  contactEmail: 'santhosha382007@gmail.com',
  heroGreeting: "HELLO, I'M",
  heroHeading: 'SANTHOSH A.',
  headline: 'Cybersecurity Student & Software Developer',
  degreeBadge: 'B.E. CSE (Cyber Security) • K.S.R. College of Engineering',
  tagline: 'I Turn Ideas Into Intelligent Solutions.',
  heroSupportingText:
    "I'm Santhosh A., a Computer Science and Engineering student specializing in Cyber Security. I'm interested in network security, software development, and building practical technology solutions. I learn by creating projects, exploring new technologies, and collaborating with others.",
  about: {
    sectionLabel: '01 // ABOUT ME',
    heading: 'LEARNING BY BUILDING.',
    paragraphs: [
      "I'm an undergraduate Computer Science and Engineering student specializing in Cyber Security at K.S.R. College of Engineering, Tiruchengode. Right now, I'm focused on strengthening my core computer science fundamentals while building practical web and automation projects.",
      "I enjoy turning everyday operational problems into structured software prototypes—learning full-stack development, relational and document databases, and defensive cybersecurity concepts step by step through coursework, internships, and collaborative builds.",
    ],
    currentFocus: [
      {
        label: 'Academic Path',
        value: 'B.E. CSE (Cyber Security), 2025 – 2029',
      },
      {
        label: 'Currently Building',
        value: 'Web apps with React, Node.js, Express, and MongoDB',
      },
      {
        label: 'Currently Learning',
        value: 'Computer networking, network defense, and Linux tooling',
      },
    ],
  },
  // Verified social & direct contact links (prioritizing Email, LinkedIn, GitHub)
  socialLinks: [
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:santhosha382007@gmail.com',
      displayValue: 'Send Direct Email',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/santhosh-a-9b9140376',
      displayValue: 'Connect on LinkedIn',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/santhosha382007-dotcom',
      displayValue: 'View GitHub Profile',
      isPlaceholder: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/qr/HL4GDDGD7KKNI1',
      displayValue: 'Chat on WhatsApp',
      isPlaceholder: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/santhosh._.3807?fqnt=ejh6aTl6aDhwNXM1',
      displayValue: 'Follow on Instagram',
      isPlaceholder: false,
    },
  ] as SocialLink[],
};
