
export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
};

export type StudioStat = {
  value: string;
  label: string;
};

export type BaseDocument = {
  id: number;
};

export type Admin = BaseDocument & {
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Service = BaseDocument & {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  process: { title: string; description: string }[];
  imageUrl: string;
  imageAlt: string;
  sortOrder: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type Project = BaseDocument & {
  slug: string;
  title: string;
  category: string;
  projectType: string;
  location: string;
  status: string;
  year: number | null;
  area: string;
  clientName: string;
  summary: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  gallery: { url: string; alt: string }[];
  featured: boolean;
  published: boolean;
  isConcept: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
};

export type Inquiry = BaseDocument & {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  location: string;
  contactMethod: string;
  projectDetails: string;
  status: string;
  source: string;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Testimonial = BaseDocument & {
  name: string;
  role: string;
  quote: string;
  imageUrl: string;
  rating: number;
  published: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
};

export type ContactMessage = BaseDocument & {
  name: string;
  email: string;
  subject: string;
  message: string;
  kind: string;
  status: string;
  createdAt: Date;
};

export type MediaItem = BaseDocument & {
  url: string;
  publicId: string;
  resourceType: string;
  format: string;
  alt: string;
  width: number | null;
  height: number | null;
  createdAt: Date;
};

export type WebsiteSettings = BaseDocument & {
  studioName: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubline: string;
  heroImage: string;
  heroVideoUrl: string;
  introTitle: string;
  introBody: string;
  aboutStory: string;
  vision: string;
  mission: string;
  philosophy: string;
  approach: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  studioHours: string;
  instagram: string;
  tiktok: string;
  facebook: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  announcement: string;
  stats: StudioStat[];
  team: TeamMember[];
  updatedAt: Date;
};
