import aarvamAwardImg from '../assets/journey/aarvam-award.jpg';

export interface AchievementItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  proofImage: string | null;
  proofImageAlt: string;
  verificationUrl: string | null;
  summary: string;
  details: string[];
}

// Verified achievements with proof media.
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'aarvam-26-special-prize',
    code: 'ACHIEVEMENT // 01',
    title: "AARVAM '26 — Special Prize",
    issuer: "AARVAM '26 Hackathon",
    date: '2026',
    category: 'Hackathon & Technical Innovation',
    proofImage: aarvamAwardImg,
    proofImageAlt:
      "Santhosh A. and teammates holding awards on stage in front of the AARVAM '26 banner",
    verificationUrl: null,
    summary:
      "Awarded a Special Prize at AARVAM '26 for collaborating on a technology-driven solution, presenting the concept, and demonstrating technical implementation.",
    details: [
      "Event: AARVAM '26 Hackathon",
      'Recognition: Special Prize',
      'Focus: Collaborative problem solving and technical presentation',
    ],
  },
];
