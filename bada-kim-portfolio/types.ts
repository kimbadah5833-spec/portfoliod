export interface Project {
  id: number;
  type: 'text' | 'visual' | 'statement';
  title?: string;
  description?: string;
  images?: string[];
  align: 'left' | 'right';
  bgSide?: 'left' | 'right';
}

export enum ScrollState {
  INTRO,
  BLACK,
  PORTFOLIO,
  CONTACT
}