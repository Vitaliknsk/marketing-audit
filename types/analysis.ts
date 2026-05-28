export interface ParsedSiteData {
  url: string;
  title: string;
  description: string;
  h1: string[];
  h2: string[];
  h3: string[];
  textSnippet: string;
  images: { src: string; alt: string }[];
  ctas: { text: string; href: string }[];
  linksCount: number;
  wordCount: number;
  loadingSpeedScore: number;
  mobileFriendly: boolean;
}

export interface Recommendation {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface AuditReport {
  url: string;
  summary: string;
  niche: {
    description: string;
    competition: string;
    audience: string;
  };
  scores: {
    seo: number;
    ux: number;
    marketing: number;
    trust: number;
  };
  strengths: string[];
  weaknesses: string[];
  recommendations: Recommendation[];
  seoIssues: string[];
  uxIssues: string[];
  analyzedAt: string;
}
