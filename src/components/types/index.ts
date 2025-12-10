export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  count: number;
}

export interface Template {
  id: number;
  name: string;
  category: string;
  duration: string;
  thumbnail: string;
  premium: boolean;
}

export interface SlideFields {
  headline?: string;
  subtext?: string;

  name1?: string;
  name2?: string;
  quote?: string;

  date?: string;
  time?: string;
  venue?: string;

  message?: string;
  contact?: string;
}

export interface Slide {
  id: string;
  type: string;
  title: string;
  fields: SlideFields;
  order: number;
}
