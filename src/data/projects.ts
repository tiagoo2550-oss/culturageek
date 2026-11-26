import nerd01Thumb from '../assets/images/nerd_01_colorful_1795701188680.jpg';
import nerd02Thumb from '../assets/images/nerd_02_colorful_1795701185156.jpg';
import nerd03Thumb from '../assets/images/nerd_03_colorful_1795701185914.jpg';
import nerd04Thumb from '../assets/images/nerd_04_colorful_1795701500000.jpg';
import nerd05Thumb from '../assets/images/nerd_05_colorful_1795701190049.jpg';
import nerd06Thumb from '../assets/images/nerd_06_colorful_1795701186099.jpg';

export interface PortfolioProject {
  id: string;
  code: string;
  title: string;
  category: string;
  thumbnailFile: string;
  thumbnailUrl: string;
  youtubeUrl: string;
  youtubeId: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'nerd-01',
    code: 'NERD 01',
    title: 'BLADE RUNNER 2099',
    category: 'Cinema & Sci-Fi · Shorts 9:16',
    thumbnailFile: 'nerd_01_colorful_1795701188680.jpg',
    thumbnailUrl: nerd01Thumb,
    youtubeUrl: 'https://youtube.com/shorts/zzUakbXmJsM',
    youtubeId: 'zzUakbXmJsM',
  },
  {
    id: 'nerd-02',
    code: 'NERD 02',
    title: 'CONSTANTINE 2',
    category: 'Cinema & HQ · Shorts 9:16',
    thumbnailFile: 'nerd_02_colorful_1795701185156.jpg',
    thumbnailUrl: nerd02Thumb,
    youtubeUrl: 'https://youtube.com/shorts/TJOQvrTXs4U',
    youtubeId: 'TJOQvrTXs4U',
  },
  {
    id: 'nerd-03',
    code: 'NERD 03',
    title: 'HIGHLANDER',
    category: 'Cultura Pop · Shorts 9:16',
    thumbnailFile: 'nerd_03_colorful_1795701185914.jpg',
    thumbnailUrl: nerd03Thumb,
    youtubeUrl: 'https://youtube.com/shorts/1eO5SMLJC9k',
    youtubeId: '1eO5SMLJC9k',
  },
  {
    id: 'nerd-04',
    code: 'NERD 04',
    title: 'VINGADORES: DOOMSDAY',
    category: 'Super-Heróis · Shorts 9:16',
    thumbnailFile: 'nerd_04_colorful_1795701500000.jpg',
    thumbnailUrl: nerd04Thumb,
    youtubeUrl: 'https://youtube.com/shorts/h355uVPWhLk',
    youtubeId: 'h355uVPWhLk',
  },
  {
    id: 'nerd-05',
    code: 'NERD 05',
    title: 'BATMAN: A QUEDA DO MORCEGO',
    category: 'Quadrinhos & Cinema · Shorts 9:16',
    thumbnailFile: 'nerd_05_colorful_1795701190049.jpg',
    thumbnailUrl: nerd05Thumb,
    youtubeUrl: 'https://youtube.com/shorts/VDspCJO3YIo',
    youtubeId: 'VDspCJO3YIo',
  },
  {
    id: 'nerd-06',
    code: 'NERD 06',
    title: 'PRIMETIME',
    category: 'Entretenimento · Shorts 9:16',
    thumbnailFile: 'nerd_06_colorful_1795701186099.jpg',
    thumbnailUrl: nerd06Thumb,
    youtubeUrl: 'https://youtube.com/shorts/vvBvrxMOwQo',
    youtubeId: 'vvBvrxMOwQo',
  },
];
