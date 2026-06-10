export interface Project {
  id: number;
  name: string;
  category: string;
  location: string;
  year: number;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface Service {
  id: number;
  icon: string; // Material Symbols name
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string; // "01", "02", etc.
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  client: string;
  project: string;
}

export interface Stat {
  value: string;
  numericValue: number; // untuk animasi counter
  suffix: string; // "+", "%", etc.
  label: string;
}
