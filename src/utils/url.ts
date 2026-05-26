export const url = (path: string, size: "w500" | "original" = "original") =>
  `https://image.tmdb.org/t/p/${size}${path}`;
