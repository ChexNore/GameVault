const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const BASE_URL = "https://api.rawg.io/api";

export type RAWGGame = {
  id: number;
  name: string;
  background_image: string | null;
  rating: number;
  released: string | null;
  developers?: {
    id: number;
    name: string;
  }[];
  genres: {
    id: number;
    name: string;
  }[];
  platforms: {
    platform: {
      id: number;
      name: string;
    };
  }[];
  description_raw?: string;
};

export type RAWGResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: RAWGGame[];
};

export type GameFilters = {
  page?: number;
  pageSize?: number;
  search?: string;
  genres?: string;
  platforms?: string;
  ordering?: string;
};

export const fetchGames = async (
  filters: GameFilters = {}
): Promise<RAWGResponse> => {
  if (!API_KEY) {
    throw new Error("RAWG API key is missing.");
  }

  const params = new URLSearchParams({
    key: API_KEY,
    page: String(filters.page ?? 1),
    page_size: String(filters.pageSize ?? 20),
  });

  if (filters.search) params.set("search", filters.search);
  if (filters.genres) params.set("genres", filters.genres);
  if (filters.platforms) params.set("platforms", filters.platforms);
  if (filters.ordering) params.set("ordering", filters.ordering);

  const response = await fetch(
    `${BASE_URL}/games?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error(`RAWG API Error: ${response.status}`);
  }

  return response.json();
};

export const fetchGameDetails = async (
  id: number
): Promise<RAWGGame> => {
  if (!API_KEY) {
    throw new Error("RAWG API key is missing.");
  }

  const response = await fetch(
    `${BASE_URL}/games/${id}?key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`RAWG API Error: ${response.status}`);
  }

  return response.json();
};