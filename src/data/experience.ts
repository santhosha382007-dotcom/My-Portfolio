import hayagrivasImg from '../assets/journey/hayagrivas-school.jpg';
import lionsSchoolImg from '../assets/journey/sivakasi-lions-school.jpg';
import ksrCollegeImg from '../assets/journey/ksr-college.jpg';

export type JourneyCategory = 'Internship' | 'Education';

export interface JourneyEntry {
  id: string;
  category: JourneyCategory;
  title: string;
  organization: string;
  period: string;
  badge?: string;
  description: string;
  highlights: string[];
  backgroundImage?: string;
  backgroundAlt?: string;
}

// Concise Education & Experience timeline (Internships and Education).
export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: 'tamiza-wordpress-intern',
    category: 'Internship',
    title: 'WordPress Developer Intern',
    organization: 'Tamiza Software Solutions • Sivakasi, Tamil Nadu',
    period: 'Internship',
    badge: 'Practical Experience',
    description:
      'Assisted with WordPress website setup and page customization, gaining hands-on experience with theme and plugin configuration, content updates, and routine testing.',
    highlights: [
      'Configured themes, plugins, and page layouts based on project requirements',
      'Updated website content and checked cross-device layout responsiveness',
      'Supported basic debugging, deployment checks, and site maintenance',
    ],
  },
  {
    id: 'ksr-be-cse-cybersecurity',
    category: 'Education',
    title: 'B.E. in Computer Science and Engineering (Cyber Security)',
    organization: 'K.S.R. College of Engineering, Tiruchengode',
    period: '2025 – 2029',
    description:
      'Undergraduate engineering student specializing in Cyber Security—building foundations in programming, computer networking, databases, and software development.',
    highlights: [
      'Core Computer Science, Data Structures, and Programming in C & Python',
      'Computer Networking and Network Security Fundamentals',
      'Collaborative Web Application & Safety Automation Projects',
    ],
    backgroundImage: ksrCollegeImg,
    backgroundAlt: 'K.S.R. College of Engineering campus building',
  },
  {
    id: 'hayagrivas-hsc',
    category: 'Education',
    title: 'Higher Secondary School Leaving Certificate (Class XII)',
    organization: 'Hayagrivas International School, Sivakasi',
    period: '2025',
    description:
      'Completed Higher Secondary education in Sivakasi, building analytical and mathematical foundations for undergraduate engineering studies.',
    highlights: [
      'Higher Secondary School Leaving Certificate (Class XII)',
      'Sivakasi, Tamil Nadu',
    ],
    backgroundImage: hayagrivasImg,
    backgroundAlt: 'Hayagrivas International School campus building',
  },
  {
    id: 'sivakasi-lions-sslc',
    category: 'Education',
    title: 'Secondary School Leaving Certificate (Class X)',
    organization: 'The Sivakasi Lions Mat. Hr. Sec. School, Sivakasi',
    period: '2023',
    description:
      'Completed Secondary School education in Sivakasi, developing core fundamentals in mathematics, science, and computing.',
    highlights: [
      'Secondary School Leaving Certificate (Class X)',
      'Sivakasi, Tamil Nadu',
    ],
    backgroundImage: lionsSchoolImg,
    backgroundAlt:
      'The Sivakasi Lions Matriculation Higher Secondary School campus building',
  },
];
