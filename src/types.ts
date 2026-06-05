export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  iconName: string; // school, code, cloud, bookOpen, etc.
  ctaText: string;
}

export interface ClientSolution {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  impactMetrics: { label: string; value: string }[];
  audience: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  institution: string;
  quote: string;
  avatarSeed: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
}
