"use client";

import { useTranslations } from "@/components/i18n/LocaleProvider";
import { CARD_IMAGES } from "@/lib/data/podcast-page-static";
import {
  DIAS_CON_LA_GARRA_Y_ALE_GARIBAY_SHOW_URL,
  type SpotifyGuestSpot,
} from "@/lib/data/podcast-spotify-guests";
import { PodcastEpisodeArchive } from "@/components/sections/PodcastEpisodeArchive";

export function DiasGarraArchive({ episodes }: { episodes: readonly SpotifyGuestSpot[] }) {
  const { t } = useTranslations();
  return (
    <PodcastEpisodeArchive
      episodes={episodes}
      image={CARD_IMAGES["dias-con-la-garra-y-ale-garibay"]}
      coverAlt={t("podcastPage.sectionDiasGarraTitle")}
      showUrl={DIAS_CON_LA_GARRA_Y_ALE_GARIBAY_SHOW_URL}
      platform="spotify"
    />
  );
}
