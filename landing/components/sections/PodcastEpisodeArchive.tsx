"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useTranslations } from "@/components/i18n/LocaleProvider";
type ArchiveEpisode = {
  title: string;
  listenHref: string;
  episodeNumber?: string;
  publishedDate?: string;
  durationSeconds?: number;
  durationMinutes?: number;
};

type ArchiveProps = {
  episodes: readonly ArchiveEpisode[];
  image: string;
  coverAlt: string;
  showUrl: string;
  platform: "apple" | "spotify";
  trailer?: ArchiveEpisode;
};

function fold(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
}

function durationLabel(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function PodcastEpisodeArchive({ episodes, image, coverAlt, showUrl, platform, trailer }: ArchiveProps) {
  const { t, locale } = useTranslations();
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const formatter = useMemo(
    () => new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-GB", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    }),
    [locale],
  );

  function dateLabel(date?: string) {
    return date ? formatter.format(new Date(`${date}T00:00:00Z`)) : "";
  }

  const ordered = useMemo(() => [...episodes].sort((a, b) =>
    (b.publishedDate ?? "").localeCompare(a.publishedDate ?? "") ||
    Number(b.episodeNumber ?? 0) - Number(a.episodeNumber ?? 0)
  ), [episodes]);

  const years = [...new Set(ordered.flatMap((item) =>
    item.publishedDate ? [item.publishedDate.slice(0, 4)] : []
  ))];

  const approximate = ordered.some((item) => item.durationMinutes !== undefined && item.durationSeconds === undefined);
  const seconds = ordered.reduce((total, item) => total + (item.durationSeconds ?? ((item.durationMinutes ?? 0) * 60)), 0);
  const runtime = `${approximate ? "≈ " : ""}${Math.floor(seconds / 3600)} h ${Math.floor((seconds % 3600) / 60)} min`;
  const showYearFilter = years.length > 1;

  function episodeDuration(item: ArchiveEpisode) {
    if (item.durationSeconds !== undefined) return durationLabel(item.durationSeconds);
    if (item.durationMinutes === undefined) return "";
    const hours = Math.floor(item.durationMinutes / 60);
    const minutes = item.durationMinutes % 60;
    return hours ? `${hours} h ${minutes} min` : `${minutes} min`;
  }
  const terms = fold(query).trim().split(/\s+/).filter(Boolean);
  const filtered = ordered.filter((item) => {
    if (year !== "all" && !item.publishedDate?.startsWith(year)) return false;
    const searchable = fold(`${item.title} ${item.episodeNumber ?? ""} ${item.publishedDate ?? ""} ${dateLabel(item.publishedDate)}`);
    return terms.every((term) => searchable.includes(term));
  });
  const groups = [...new Set(filtered.map((item) => item.publishedDate?.slice(0, 4) ?? ""))];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-5 rounded-lg border border-outline-variant/20 bg-surface-container-low p-5 sm:flex-row sm:items-center sm:p-6">
        <Image
          src={image}
          alt={coverAlt}
          width={144}
          height={144}
          className="h-28 w-28 shrink-0 rounded-md object-cover sm:h-32 sm:w-32"
        />
        <div className="min-w-0 flex-1">
          <div className="font-headline text-2xl font-bold text-primary md:text-3xl">
            {episodes.length} {t("podcastPage.diasEpisodeCount")}
          </div>
          <p className="mt-1 font-label text-sm text-on-surface-variant">
            {years.length > 0 && <span>{years[years.length - 1]}{years.length > 1 ? "–" + years[0] : ""} · </span>}
            {runtime} {t("podcastPage.diasDuration")}
          </p>
          <p className="mt-2 text-xs text-on-surface-variant">{t(platform === "apple" ? "podcastPage.mmPublicationDates" : "podcastPage.diasPublicationDates")}</p>
          <a
            href={showUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 border-b border-primary/30 pb-1 text-sm font-semibold text-primary hover:border-primary focus-visible:outline-2 focus-visible:outline-primary"
          >
            {t(platform === "apple" ? "podcastPage.mmShow" : "podcastPage.diasShow")}
            <span aria-hidden="true" className="material-symbols-outlined text-base">open_in_new</span>
          </a>
          {trailer && (
            <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-on-surface-variant">
              <a href={trailer.listenHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-primary">
                {t("podcastPage.mmTrailer")}
              </a>
              {trailer.publishedDate && <time dateTime={trailer.publishedDate}>{dateLabel(trailer.publishedDate)}</time>}
              <span>{episodeDuration(trailer)}</span>
            </div>
          )}
        </div>
      </div>

      <div className={`mb-6 grid grid-cols-1 items-end gap-4 ${showYearFilter ? "sm:grid-cols-[1fr_14rem]" : ""}`}>
        <label className="block min-w-0">
          <span className="mb-1.5 block font-label text-xs font-semibold text-primary">
            {t("podcastPage.diasSearch")}
          </span>
          <div className="flex min-w-0 items-center gap-2 rounded-md border border-outline-variant/50 bg-surface px-3 focus-within:border-primary">
            <span className="material-symbols-outlined text-xl text-on-surface-variant" aria-hidden="true">search</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("podcastPage.diasSearchPlaceholder")}
              className="w-full min-w-0 bg-transparent py-3 text-sm text-primary outline-none"
            />
          </div>
        </label>
        {showYearFilter && <label className="block">
          <span className="mb-1.5 block font-label text-xs font-semibold text-primary">
            {t("podcastPage.diasYear")}
          </span>
          <select
            value={year}
            onChange={(event) => setYear(event.target.value)}
            className="w-full rounded-md border border-outline-variant/50 bg-surface px-3 py-3 text-sm text-primary focus-visible:outline-2 focus-visible:outline-primary"
          >
            <option value="all">{t("podcastPage.diasAllYears")}</option>
            {years.map((value) => (
              <option key={value} value={value}>{value} ({ordered.filter((item) => item.publishedDate?.startsWith(value)).length})</option>
            ))}
          </select>
        </label>}
      </div>
      <p aria-live="polite" className="mb-6 font-label text-xs text-on-surface-variant">
        {filtered.length} / {ordered.length} {t("podcastPage.diasResults")}
      </p>
      {filtered.length === 0 && (
        <p className="rounded-lg border border-outline-variant/20 p-6 text-on-surface-variant">
          {t("podcastPage.diasNoMatches")}
        </p>
      )}

      {groups.map((groupYear) => {
        const items = filtered.filter((item) => (item.publishedDate?.slice(0, 4) ?? "") === groupYear);
        return (
          <section key={groupYear} className="mb-12" aria-label={groupYear || t("podcastPage.episodesInSeries")}>
            <div className="mb-4 flex items-baseline gap-3 border-b border-outline-variant/40 pb-3">
              <h3 className="font-headline text-3xl font-bold text-primary">{groupYear || t("podcastPage.episodesInSeries")}</h3>
              <span className="font-label text-xs text-on-surface-variant">{items.length} {t("podcastPage.diasEpisodeCount")}</span>
            </div>
            <ol className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {items.map((item) => (
                <li key={item.listenHref}>
                  <a
                    href={item.listenHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(platform === "apple" ? "podcastPage.openApple" : "podcastPage.openSpotify")}: ${item.title}`}
                    className="group flex h-full min-w-0 items-center gap-3 rounded-lg border border-outline-variant/25 bg-surface-container-lowest px-3 py-4 shadow-sm transition-colors hover:border-primary/50 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-primary sm:px-4"
                  >
                    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                      <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-xs tabular-nums text-on-surface-variant">
                        {item.episodeNumber && <span>{t("podcastPage.episode")} {item.episodeNumber}</span>}
                        {item.publishedDate && <time dateTime={item.publishedDate}>{dateLabel(item.publishedDate)}</time>}
                        {episodeDuration(item) && <span>{episodeDuration(item)}</span>}
                      </div>
                      <h4 className="font-headline mt-1 text-lg leading-snug font-semibold text-primary">{item.title}</h4>
                    </div>
                    <span className="material-symbols-outlined hidden shrink-0 text-[18px] text-on-surface-variant group-hover:text-primary sm:block" aria-hidden="true">open_in_new</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
