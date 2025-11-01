// src/api.ts
import axios from "axios";
import type { ArtWork } from "./types";

const BASE_URL = "https://api.artic.edu/api/v1/artworks";

export async function fetchArtworks(page: number, limit = 12): Promise<{ artworks: ArtWork[]; total: number; }> {
  try {
    const url = `${BASE_URL}?page=${page}&limit=${limit}&fields=id,title,place_of_origin,artist_display,inscriptions,date_start,date_end`;
    const res = await axios.get(url);
    const data = res.data;

    const artworks: ArtWork[] = (data.data || []).map((item: any) => ({
      id: item.id,
      title: item.title ?? "",
      place_of_origin: item.place_of_origin ?? "",
      artist_display: item.artist_display ?? "",
      inscriptions: item.inscriptions ?? "",
      date_start: item.date_start ?? null,
      date_end: item.date_end ?? null,
    }));

    const total: number = data.pagination?.total ?? 0;

    return { artworks, total };
  } catch (err) {
    console.error("Error fetching artworks:", err);
    return { artworks: [], total: 0 };
  }
}

