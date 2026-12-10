export type ClientId =
  | 'volkswagen'
  | 'big'
  | 'novobanco'
  | 'timestamp'
  | 'winestone'
  | 'oceanario'
  | 'move'
  | 'comparaja'
  | 'pestana'
  | 'hospital-santa-maria';

export type OrbitCoord = {
  /** Percentage of stage width */
  xPercent: number;
  /** Percentage of stage height */
  yPercent: number;
};

export type ClientRecord = {
  id: ClientId;
  name: string;
  website: string;
  logoSrc?: string;
  desktop: OrbitCoord;
  mobile: OrbitCoord;
};

/**
 * 10 real CCL clients arranged clockwise from 12 o'clock matching the reference screenshots,
 * using the uploaded real SVG logos directly from /assets/aistudio/.
 */
export const CLIENTS: ClientRecord[] = [
  {
    id: 'volkswagen',
    name: 'Volkswagen',
    website: 'https://www.volkswagen.pt/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-volkswagen_5e9fb889.svg`,
    desktop: { xPercent: 50, yPercent: 11 },
    mobile: { xPercent: 50, yPercent: 11.5 },
  },
  {
    id: 'big',
    name: 'Banco BiG',
    website: 'https://www.big.pt/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-big_62302c53.svg`,
    desktop: { xPercent: 71.5, yPercent: 21 },
    mobile: { xPercent: 77, yPercent: 22 },
  },
  {
    id: 'novobanco',
    name: 'novobanco',
    website: 'https://www.novobanco.pt/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-novobanco_5f5750d5.svg`,
    desktop: { xPercent: 80.5, yPercent: 40 },
    mobile: { xPercent: 84, yPercent: 40.5 },
  },
  {
    id: 'timestamp',
    name: 'Timestamp',
    website: 'https://www.timestampgroup.com/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-timestamp_12438a3e.svg`,
    desktop: { xPercent: 80.5, yPercent: 60 },
    mobile: { xPercent: 84, yPercent: 59.5 },
  },
  {
    id: 'winestone',
    name: 'Winestone Group',
    website: 'https://www.winestone.pt/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-winestone_ac59b81f.svg`,
    desktop: { xPercent: 70, yPercent: 79.5 },
    mobile: { xPercent: 75, yPercent: 78.5 },
  },
  {
    id: 'oceanario',
    name: 'Oceanário de Lisboa',
    website: 'https://www.oceanario.pt/',
    desktop: { xPercent: 50, yPercent: 89 },
    mobile: { xPercent: 50, yPercent: 88.5 },
  },
  {
    id: 'move',
    name: 'MOVE',
    website: 'https://www.moveong.org/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-move_48acfb33.svg`,
    desktop: { xPercent: 30, yPercent: 79.5 },
    mobile: { xPercent: 25, yPercent: 78.5 },
  },
  {
    id: 'comparaja',
    name: 'ComparaJá.pt',
    website: 'https://www.comparaja.pt/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-compara-ja_088fe63e.svg`,
    desktop: { xPercent: 19.5, yPercent: 60 },
    mobile: { xPercent: 16, yPercent: 59.5 },
  },
  {
    id: 'pestana',
    name: 'Pestana Collection Hotels',
    website: 'https://www.pestanacollection.com/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-pestana_d5bff0be.svg`,
    desktop: { xPercent: 19.5, yPercent: 40 },
    mobile: { xPercent: 16, yPercent: 40.5 },
  },
  {
    id: 'hospital-santa-maria',
    name: 'Hospital de Santa Maria',
    website: 'https://www.ulssm.min-saude.pt/',
    logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-santa-maria_bd122e60.svg`,
    desktop: { xPercent: 28.5, yPercent: 21 },
    mobile: { xPercent: 23, yPercent: 22 },
  },
];
