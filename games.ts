export type Game = {
  id: number;
  title: string;
  image: string;
  rating: number;
  category: string;
  description: string;
  releaseDate: string;
  developer: string;
  platforms: string[];
};

export const mapRAWGGame = (game: {
  id: number;
  name: string;
  background_image: string | null;
  rating: number;
  released: string | null;
  developers?: { id: number; name: string }[];
  genres: { id: number; name: string }[];
  platforms: {
    platform: { id: number; name: string };
  }[];
  description_raw?: string;
}): Game => ({
  id: game.id,
  title: game.name,
  image: game.background_image ?? "",
  rating: game.rating,
  category: game.genres?.[0]?.name ?? "Other",
  description: game.description_raw ?? "",
  releaseDate: game.released ?? "Unknown",
  developer: game.developers?.map((item) => item.name).join(", ") || "Unknown",
  platforms: game.platforms?.map((item) => item.platform.name) ?? [],
});