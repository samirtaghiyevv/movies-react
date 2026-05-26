import axios from ".";

export const getGenres = async (
  media: "movie" | "tv",
  language: string = "en-US",
) => {
  const { data } = await axios.get(`/genre/${media}/list?language=${language}`);
  return data?.genres;
};

export const getTrending = async (language: string = "en-US") => {
  const { data } = await axios.get(`/trending/all/day?language=${language}`);
  return data?.results.filter((item: any) => item?.media_type !== "person");
};

export const getDetails = async (
  media: "movie" | "tv" | "person",
  id: string | number,
  language: string = "en-US",
  params: string[] = [],
) => {
  const qury =
    params.length > 0 ? `&append_to_response=${params.join(",")}` : "";
  const { data } = await axios.get(
    `/${media}/${id}?language=${language}${qury}`,
  );
  return data;
};

export const getSeasonDetails = async (
  id: string | number,
  season_number: string | number,
  language: string = "en-US",
) => {
  const { data } = await axios.get(
    `/tv/${id}/season/${season_number}?language=${language}`,
  );
  return data;
};

export const getDetailEpisodes = async (
  season_number: string | number,
  episode_number: string | number,
  id: string | number,
  language: string = "en-US",
  params: string[] = [],
) => {
  const qury =
    params.length > 0 ? `&append_to_response=${params.join(",")}` : "";
  const { data } = await axios.get(
    `/tv/${id}/season/${season_number}/episode/${episode_number}?language=${language}${qury}`,
  );
  return data;
};

export const getPersonDetails = async (
  id: string | number,
  language: string = "en-US",
  params: string[] = [],
) => {
  const qury =
    params.length > 0 ? `&append_to_response=${params.join(",")}` : "";
  const { data } = await axios.get(`/person/${id}?language=${language}${qury}`);
  return data;
};

export const getMovieFromGenre = async (
  id: string | number,
  media: "movie" | "tv",
  language: string = "en-US",
  page: string | number = 1,
) => {
  const { data } = await axios.get(
    `/discover/${media}?with_genres=${id}&language=${language}&page=${page}`,
  );
  return data;
};

export const getMovies = async (
  media: "movie" | "tv",
  language: string = "en-US",
  query: string,
) => {
  const { data } = await axios.get(`/${media}/${query}?language=${language}`);
  return data?.results;
};

export const searchMovie = async (
  media: "movie" | "tv" | "person" | "multi",
  query: string,
  language: string = "en-US",
) => {
  const { data } = await axios.get(
    `/search/${media}?query=${query}&language=${language}`,
  );
  return data?.results;
};
