import { mockHomePageData } from "@/data/mock";
import type { HomePageData } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

async function fetchFromBackend<T>(endpoint: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      console.warn(`API ${endpoint} returned ${response.status}, using fallback data`);
      return fallback;
    }

    return (await response.json()) as T;
  } catch {
    console.warn(`API ${endpoint} unavailable, using fallback data`);
    return fallback;
  }
}

export async function getHomePageData(): Promise<HomePageData> {
  return fetchFromBackend<HomePageData>("/homepage", mockHomePageData);
}

export async function downloadBrochure(programSlug: string): Promise<{ success: boolean; url?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/brochures/${programSlug}`);

    if (!response.ok) {
      return { success: false };
    }

    const data = (await response.json()) as { url: string };
    return { success: true, url: data.url };
  } catch {
    return { success: false };
  }
}
