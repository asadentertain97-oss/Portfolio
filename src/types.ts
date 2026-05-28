export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'logo' | 'social' | 'branding' | 'print' | 'packaging' | 'digital';
  tags: string[];
  liveUrl?: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'creative' | 'technical' | 'specialized';
  iconName: string;
  colorClass: string;
}

export interface Service {
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  cols: number; // grid columns span (1 or 2)
  rows: number; // grid rows span (1 or 2)
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'process' | 'pricing' | 'delivery' | 'general';
}

