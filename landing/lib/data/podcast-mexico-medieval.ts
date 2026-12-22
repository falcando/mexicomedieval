import type {
  MexicoMedievalEpisode,
  PodcastCategorySlug,
  PodcastSectionResponse,
} from "@/lib/types/podcast-mexico-medieval";
import {
  DIAS_CON_LA_GARRA_Y_ALE_GARIBAY_SERIES,
  SPOTIFY_GUEST_SPOTS,
} from "@/lib/data/podcast-spotify-guests";

export const APPLE_SHOW_URL =
  "https://podcasts.apple.com/us/podcast/m%C3%A9xico-medieval/id1571145663";

/** Apple Podcasts season 1 catalogue, checked 2026-12-22. Durations use the minute precision shown in Apple Podcasts. */
export const MEXICO_MEDIEVAL_ITEMS: readonly MexicoMedievalEpisode[] = [
  {
    catalogId: "podcast-mexico-medieval-show",
    title: "México Medieval - Serie completa",
    listenHref: APPLE_SHOW_URL,
    documentType: "appleShow",
    highlighted: true,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-san-jorge-dragon",
    title: "La leyenda de san Jorge y el dragón",
    listenHref:
      "https://podcasts.apple.com/us/podcast/la-leyenda-de-san-jorge-y-el-drag%C3%B3n/id1571145663?i=1000533096220",
    documentType: "appleEpisode",
    episodeNumber: "10",
    publishedDate: "2021-08-25",
    durationMinutes: 69,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-transiciones-poder-medieval",
    title: "Transiciones del poder medieval",
    listenHref:
      "https://podcasts.apple.com/us/podcast/transiciones-del-poder-medieval/id1571145663?i=1000532381918",
    documentType: "appleEpisode",
    episodeNumber: "9",
    publishedDate: "2021-08-18",
    durationMinutes: 70,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-derecho-conquista",
    title: "Derecho de conquista",
    listenHref:
      "https://podcasts.apple.com/us/podcast/derecho-de-conquista/id1571145663?i=1000531755209",
    documentType: "appleEpisode",
    episodeNumber: "8",
    publishedDate: "2021-08-11",
    durationMinutes: 69,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-pastes-medievales",
    title: "Pastes medievales",
    listenHref:
      "https://podcasts.apple.com/us/podcast/pastes-medievales/id1571145663?i=1000530996373",
    documentType: "appleEpisode",
    episodeNumber: "7",
    publishedDate: "2021-08-04",
    durationMinutes: 58,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-mujeres-poderosas",
    title: "Mujeres poderosas",
    listenHref:
      "https://podcasts.apple.com/us/podcast/mujeres-poderosas/id1571145663?i=1000530280407",
    documentType: "appleEpisode",
    episodeNumber: "6",
    publishedDate: "2021-07-28",
    durationMinutes: 61,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-escudo-nacional-mexicano",
    title: "Escudo Nacional mexicano",
    listenHref:
      "https://podcasts.apple.com/us/podcast/escudo-nacional-mexicano/id1571145663?i=1000529598471",
    documentType: "appleEpisode",
    episodeNumber: "5",
    publishedDate: "2021-07-21",
    durationMinutes: 62,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-festivales-medievales-mexico",
    title: "Festivales Medievales en México",
    listenHref:
      "https://podcasts.apple.com/us/podcast/festivales-medievales-en-m%C3%A9xico/id1571145663?i=1000528855857",
    documentType: "appleEpisode",
    episodeNumber: "4",
    publishedDate: "2021-07-14",
    durationMinutes: 70,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-ardemac-recreacionismo",
    title: "Ardemac y el recreacionismo histórico",
    listenHref:
      "https://podcasts.apple.com/us/podcast/ardemac-y-el-recreacionismo-hist%C3%B3rico/id1571145663?i=1000528152301",
    documentType: "appleEpisode",
    episodeNumber: "3",
    publishedDate: "2021-07-07",
    durationMinutes: 59,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-videojuegos-medievales",
    title: "Videojuegos medievales",
    listenHref:
      "https://podcasts.apple.com/us/podcast/videojuegos-medievales/id1571145663?i=1000527414895",
    documentType: "appleEpisode",
    episodeNumber: "2",
    publishedDate: "2021-06-30",
    durationMinutes: 71,
    series: "mexico-medieval",
  },
  {
    catalogId: "podcast-armas-asedio",
    title: "Armas de asedio",
    listenHref:
      "https://podcasts.apple.com/us/podcast/armas-de-asedio/id1571145663?i=1000526612477",
    documentType: "appleEpisode",
    episodeNumber: "1",
    publishedDate: "2021-06-23",
    durationMinutes: 65,
    series: "mexico-medieval",
  },
];

/** The trailer is separate from the ten numbered episodes. */
export const MEXICO_MEDIEVAL_TRAILER = {
  title: "México Medieval (Trailer)",
  listenHref: "https://podcasts.apple.com/us/podcast/m%C3%A9xico-medieval-trailer/id1571145663?i=1000524506281",
  publishedDate: "2021-06-04",
  durationMinutes: 1,
} as const;

export const MEXICO_MEDIEVAL_EPISODES = MEXICO_MEDIEVAL_ITEMS.filter(
  (item) => item.documentType === "appleEpisode",
);

function spotifyDiasConLaGarraGuests() {
  return SPOTIFY_GUEST_SPOTS.filter(
    (s) => s.series === DIAS_CON_LA_GARRA_Y_ALE_GARIBAY_SERIES,
  );
}

function spotifyOtherCollaborationGuests() {
  return SPOTIFY_GUEST_SPOTS.filter(
    (s) => s.series !== DIAS_CON_LA_GARRA_Y_ALE_GARIBAY_SERIES,
  );
}

export function getPodcastSectionPayload(
  category: PodcastCategorySlug,
): PodcastSectionResponse {
  switch (category) {
    case "mexico-medieval":
      return {
        category,
        appleEpisodes: [...MEXICO_MEDIEVAL_ITEMS],
        spotifyGuests: [],
      };
    case "dias-con-la-garra-y-ale-garibay":
      return {
        category,
        appleEpisodes: [],
        spotifyGuests: spotifyDiasConLaGarraGuests(),
      };
    case "others":
      return {
        category,
        appleEpisodes: [],
        spotifyGuests: spotifyOtherCollaborationGuests(),
      };
  }
}
