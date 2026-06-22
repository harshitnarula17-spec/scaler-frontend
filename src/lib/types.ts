export interface Program {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  rating: number;
  ratingCount: string;
  durationMonths: number;
  highlights: string[];
  roleEvolution: string;
  href: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  currentRole: string;
  currentCompany: string;
  previousRole: string;
  previousCompany: string;
  hikePercent: number;
  offersCount?: number;
  quote?: string;
  quoteAuthor?: string;
}

export interface HowItWorksStep {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  suffix?: string;
}

export interface Podcast {
  id: string;
  title: string;
  guest: string;
  role: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  readTime: string;
  slug: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
}

export interface CallbackRequest {
  name: string;
  email: string;
  phone: string;
  program?: string;
}

export interface HomePageData {
  programs: Program[];
  features: Feature[];
  stories: SuccessStory[];
  howItWorks: HowItWorksStep[];
  stats: Stat[];
  podcasts: Podcast[];
  blogPosts: BlogPost[];
  news: NewsItem[];
}
