import spokoAcademyImg from './projects/spoko-academy.svg';
import pharmaTrackImg from './projects/pharmatrack.svg';
import fireSuppressionImg from './projects/fire-suppression.svg';
import uzhavanQueueImg from './projects/uzhavan-queue.jpg';
import type { ProjectItem } from '../data/projects';

export const PROJECT_IMAGES: Record<ProjectItem['imageKey'], string> = {
  'spoko-academy': spokoAcademyImg,
  pharmatrack: pharmaTrackImg,
  'fire-suppression': fireSuppressionImg,
  'uzhavan-queue': uzhavanQueueImg,
};
