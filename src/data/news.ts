import newsData from "./news.json";

export type NewsCategory =
  | "health"
  | "campaign"
  | "holiday"
  | "event"
  | "clinic";

export type NewsMediaType = "image" | "youtube";

export interface NewsItem {
  id: string;
  title: string;
  date: string; // Format: YYYY-MM-DD
  excerpt: string;
  content?: string;
  category: NewsCategory;
  mediaType: NewsMediaType;
  image?: string;
  imageAlt?: string;
  imageFit?: string;
  videoUrl?: string;
  isPublished: boolean;
  featured?: boolean;
}

export const newsItems: NewsItem[] = newsData as NewsItem[];
