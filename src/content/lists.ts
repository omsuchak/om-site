import listsData from "./lists.json";

export interface MediaItem {
  title: string;
  creator: string;
  year?: string;
  url?: string;
  excerpt?: string[];
}

export interface MediaListSection {
  id: "poems" | "books" | "essays" | "movies";
  label: string;
  items: MediaItem[];
}

export const FAVORITE_MEDIA_LISTS: MediaListSection[] =
  listsData as MediaListSection[];
