import "server-only";
import type { Destination } from "@/types/travel";

type ApiResponse<T> = {
  success: boolean;
  data: T;
};

const apiBaseUrl = (process.env.API_URL ?? "http://localhost:5000/api").replace(
  /\/$/,
  "",
);

async function fetchApiData<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Tour API request failed with status ${response.status}`);
  }

  const result = (await response.json()) as ApiResponse<T>;
  if (!result.success) {
    throw new Error("Tour API returned an unsuccessful response");
  }

  return result.data;
}

export function getTours(): Promise<Destination[]> {
  return fetchApiData<Destination[]>("/tours");
}

export function getTourById(id: string): Promise<Destination> {
  return fetchApiData<Destination>(`/tours/${encodeURIComponent(id)}`);
}

export async function getTourBySlug(slug: string): Promise<Destination | null> {
  const tours = await getTours();
  const tour = tours.find((item) => item.slug === slug);
  return tour ? getTourById(tour._id) : null;
}
