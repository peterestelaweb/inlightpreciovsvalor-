export enum SlideType {
  COVER = 'COVER',
  SECTION_HEADER = 'SECTION_HEADER',
  CONTENT_SPLIT = 'CONTENT_SPLIT',
  CONTENT_LIST = 'CONTENT_LIST',
  EQUATION = 'EQUATION',
  DIAGRAM_BRIDGE = 'DIAGRAM_BRIDGE',
  CLOSING = 'CLOSING',
  VIDEO_CTA = 'VIDEO_CTA'
}

export interface SlideData {
  id: number;
  type: SlideType;
  title: string;
  subtitle?: string;
  content?: string[];
  highlight?: string;
  image?: string;
  extra?: any;
  link?: string;
}