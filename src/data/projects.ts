export type ProjectStatus =
  | 'Concept'
  | 'Prototype'
  | 'In Development'
  | 'Completed';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  problem: string;
  solution: string;
  contribution: string;
  techStack: string[];
  status: ProjectStatus;
  imageKey:
    | 'spoko-academy'
    | 'pharmatrack'
    | 'fire-suppression'
    | 'uzhavan-queue';
  imageAlt: string;
  // Set actual URLs when repositories or live deployments are published.
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

// Featured personal & academic projects with honest stage tracking.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'spoko-academy',
    number: '01',
    name: 'SPOKO ACADEMY',
    category: 'Web Application Development',
    problem:
      'Coaching centers and student cohorts often track enrollments, learning resources, and assessments across disconnected spreadsheets and forms.',
    solution:
      'An integrated academy management and online assessment web application unifying student administration, batches, and progress tracking in one portal.',
    contribution:
      'Designed the React interface structure, built initial student and assessment UI modules, and mapped Express.js API routes with MongoDB data schemas.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    status: 'In Development',
    imageKey: 'spoko-academy',
    imageAlt:
      'Spoko Academy dashboard interface mockup showing sidebar navigation, metric cards, and an assessment analytics chart',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'pharmatrack',
    number: '02',
    name: 'PHARMATRACK',
    category: 'Route Optimization Concept',
    problem:
      'Time-sensitive pharmaceutical deliveries face delays and unpredictable transit windows when dispatch routes do not account for traffic bottlenecks.',
    solution:
      'A route-planning concept combining congestion awareness with priority dispatch routing to help keep medical deliveries predictable.',
    contribution:
      'Defined the problem statement, designed the dispatch workflow architecture, and outlined the relational data model for delivery tracking.',
    techStack: ['Python', 'JavaScript', 'React', 'MySQL'],
    status: 'Concept',
    imageKey: 'pharmatrack',
    imageAlt:
      'PharmaTrack conceptual dark topographic road map highlighting an optimal gold delivery route bypassing a congested crimson zone',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'automated-fire-suppression',
    number: '03',
    name: 'AUTOMATED FIRE SUPPRESSION SYSTEM',
    category: 'IoT & Safety Automation Concept',
    problem:
      'Delayed heat or smoke detection in enclosed spaces increases response time and raises safety risks before manual intervention arrives.',
    solution:
      'An IoT-driven monitoring and response concept pairing multi-sensor thermal/smoke telemetry with automated trigger thresholds and stakeholder alerts.',
    contribution:
      'Mapped the sensor-to-controller architecture, defined threshold-trigger logic in C/Python pseudocode, and documented the safety alert workflow.',
    techStack: ['C', 'Python', 'IoT Sensors', 'Automation Logic'],
    status: 'Concept',
    imageKey: 'fire-suppression',
    imageAlt:
      'Automated Fire Suppression System conceptual diagram showing a central thermal sensor dome with concentric scanning rings and circuit conduits',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'uzhavan-queue',
    number: '04',
    name: 'UZHAVAN QUEUE',
    category: 'Queue Management Concept',
    problem:
      'Crowded service counters often leave visitors uncertain about turn order and wait times due to manual token handling.',
    solution:
      'A digital queue token and live counter-status concept enabling clearer turn tracking for visitors and organized queue progression for operators.',
    contribution:
      'Designed the visitor and operator queue workflows, structured token status transitions, and planned the full-stack MERN architecture.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    status: 'Concept',
    imageKey: 'uzhavan-queue',
    imageAlt:
      'Uzhavan Queue conceptual 3D visual featuring illuminated gold tokens moving smoothly along curved dark service tracks',
    githubUrl: null,
    liveDemoUrl: null,
  },
];
