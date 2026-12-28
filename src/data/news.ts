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

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-PT", {
    timeZone: "UTC",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function getYouTubeEmbedUrl(url: string) {
  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtube.com")) {
      const videoId = parsedUrl.searchParams.get("v");
      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }

    if (parsedUrl.hostname.includes("youtu.be")) {
      const videoId = parsedUrl.pathname.replace("/", "");
      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }

    return url;
  } catch {
    return url;
  }
}

export const categories: Record<NewsCategory, string> = {
  health: "Saúde", campaign: "Campanha", holiday: "Celebração", event: "Evento", clinic: "Clínica",
};

export const publishedNews = newsItems.filter(item => item.isPublished)
  .sort((a, b) => b.date.localeCompare(a.date));
