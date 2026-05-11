"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Bebas_Neue, Work_Sans } from "next/font/google"

type FilterType = "all" | "poster" | "feed" | "video"
type MediaType = "image" | "video"

type MediaItem = {
  label: string
  title: string
  src: string
  category: "poster" | "feed" | "video"
  mediaType: MediaType
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`
}

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
})

const text = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export default function EditorPortofolio() {
  const BRAND_WATERMARK = "HANIF EDIT"

  const posterItems: MediaItem[] = [
    {
      label: "Cut 01",
      title: "Poster Imlek",
      src: "/image/dokumentasi/poster%20imlek.png",
      category: "poster",
      mediaType: "image",
    },
    {
      label: "Cut 02",
      title: "Poster Puasa",
      src: "/image/dokumentasi/poster%20puasa.png",
      category: "poster",
      mediaType: "image",
    },
  ]

  const feedItems: MediaItem[] = Array.from({ length: 8 }, (_, index) => ({
    label: `Cut ${String(index + 3).padStart(2, "0")}`,
    title: `Dokumentasi Feed ${String(index + 1).padStart(2, "0")}`,
    src: `/image/dokumentasi/dokumentasi%20feeds/${index + 1}.png`,
    category: "feed",
    mediaType: "image",
  }))

  const galleryItems: MediaItem[] = [...posterItems, ...feedItems]

  const videoTitles = ["Short-form Hook Edit", "Narrative Reels Sequence", "Promo Cutdown", "Highlight Recap"]
  const videoItems: MediaItem[] = Array.from({ length: 4 }, (_, index) => ({
    label: `Video ${String(index + 1).padStart(2, "0")}`,
    title: videoTitles[index],
    desc: "Cutdown video dengan pacing cepat, hook tajam, dan visual rhythm terukur.",
    src: `/image/dokumentasi/hasil_edit%28${index + 1}%29.mp4`,
    category: "video",
    mediaType: "video",
  }))

  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null)
  const [videoDurations, setVideoDurations] = useState<Record<string, string>>({})

  const filterOptions: { key: FilterType; label: string }[] = [
    { key: "all", label: "Semua" },
    { key: "poster", label: "Poster" },
    { key: "feed", label: "Feed" },
    { key: "video", label: "Video" },
  ]

  const filteredGalleryItems = galleryItems.filter((item) => {
    if (activeFilter === "all") return true
    if (activeFilter === "video") return false
    return item.category === activeFilter
  })

  const filteredVideoItems = videoItems.filter(() => {
    if (activeFilter === "all") return true
    return activeFilter === "video"
  })

  const showImageSection = activeFilter !== "video"
  const showVideoSection = activeFilter === "all" || activeFilter === "video"
  const visibleMedia = [...(showImageSection ? filteredGalleryItems : []), ...(showVideoSection ? filteredVideoItems : [])]
  const currentMediaIndex = selectedMedia
    ? visibleMedia.findIndex((item) => item.src === selectedMedia.src && item.label === selectedMedia.label)
    : -1

  const openPreview = (item: MediaItem) => {
    setSelectedMedia(item)
  }

  const showPreviousMedia = () => {
    if (currentMediaIndex < 0 || visibleMedia.length < 2) return
    const prevIndex = (currentMediaIndex - 1 + visibleMedia.length) % visibleMedia.length
    setSelectedMedia(visibleMedia[prevIndex])
  }

  const showNextMedia = () => {
    if (currentMediaIndex < 0 || visibleMedia.length < 2) return
    const nextIndex = (currentMediaIndex + 1) % visibleMedia.length
    setSelectedMedia(visibleMedia[nextIndex])
  }

  const handleVideoMetadata = (src: string, duration: number) => {
    if (!Number.isFinite(duration)) return
    setVideoDurations((previous) => {
      if (previous[src]) return previous
      return { ...previous, [src]: formatDuration(duration) }
    })
  }

  useEffect(() => {
    if (!selectedMedia) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMedia(null)
      }
      if (event.key === "ArrowLeft") {
        showPreviousMedia()
      }
      if (event.key === "ArrowRight") {
        showNextMedia()
      }
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [selectedMedia, visibleMedia, currentMediaIndex])

  useEffect(() => {
    if (!selectedMedia) return
    if (visibleMedia.some((item) => item.src === selectedMedia.src && item.label === selectedMedia.label)) return
    setSelectedMedia(null)
  }, [visibleMedia, selectedMedia])

  return (
    <main className={`${text.className} min-h-screen bg-slate-50 text-slate-900`}>
      {/* Subtle background accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-100 to-slate-50 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-gradient-to-tr from-slate-100 to-slate-50 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="relative">
        {/* Header Section */}
        <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-8 pt-24 md:pt-32">
          <div className="space-y-8">
            {/* Title with refined typography */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Creative Works</p>
                <h1 className={`${display.className} text-5xl md:text-6xl lg:text-7xl leading-tight text-slate-900`}>
                  Portfolio
                </h1>
                <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-slate-900 rounded-full"></div>
              </div>
              <Link
                href="/"
                className="inline-flex px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold text-sm hover:bg-slate-800 transition-all duration-300 hover:shadow-lg shadow-slate-900/20"
              >
                ← Back to Home
              </Link>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              {filterOptions.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-6 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 ${
                    activeFilter === filter.key
                      ? "bg-slate-900 text-white shadow-lg shadow-slate-900/30"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Image Gallery Section */}
      {showImageSection && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredGalleryItems.map((item, index) => (
              <article
                key={item.label}
                className="reveal group relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-slate-300 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
                style={{ animationDelay: `${0.1 + index * 0.05}s` }}
                onClick={() => openPreview(item)}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={index < 2}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                  {/* Top badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider text-white/80">
                      {item.label}
                    </span>
                  </div>
                  
                  {/* Bottom card */}
                  <div className="rounded-lg border border-white/20 bg-white/95 p-3.5 backdrop-blur-sm">
                    <h3 className={`${display.className} text-lg leading-tight text-slate-900 line-clamp-2`}>
                      {item.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                        {BRAND_WATERMARK}
                      </span>
                      <span className="text-xs text-blue-600 font-semibold">Preview →</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Video Gallery Section */}
      {showVideoSection && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredVideoItems.map((item, index) => (
              <article
                key={item.label}
                className="reveal group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 hover:border-slate-400 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
                style={{ animationDelay: `${0.12 + index * 0.05}s` }}
                onClick={() => openPreview(item)}
              >
                <div className="relative aspect-video">
                  <video
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(event) => handleVideoMetadata(item.src, event.currentTarget.duration)}
                  >
                    <source src={item.src} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                  
                  {/* Top badges */}
                  <div className="absolute left-5 top-5 flex gap-3">
                    <span className="inline-flex rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur-sm">
                      {item.label}
                    </span>
                    <span className="inline-flex rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur-sm">
                      {videoDurations[item.src] ?? "--:--"}
                    </span>
                  </div>
                  
                  {/* Bottom card */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="rounded-lg border border-white/20 bg-white/95 p-4 backdrop-blur-sm">
                      <h3 className={`${display.className} text-2xl leading-tight text-slate-900 line-clamp-2`}>
                        {item.title}
                      </h3>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                          {BRAND_WATERMARK}
                        </span>
                        <span className="text-xs text-blue-600 font-semibold">Preview →</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Preview Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedMedia(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedMedia(null)}
              className="absolute right-4 top-4 z-20 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-200"
            >
              ✕ Close
            </button>

            {/* Navigation Buttons */}
            {visibleMedia.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPreviousMedia}
                  className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-200"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={showNextMedia}
                  className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-200"
                >
                  Next →
                </button>
              </>
            )}

            {/* Media Display */}
            <div className="relative aspect-video w-full bg-slate-950">
              {selectedMedia.mediaType === "image" ? (
                <Image
                  src={selectedMedia.src}
                  alt={selectedMedia.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              ) : (
                <video className="h-full w-full object-contain" controls autoPlay playsInline preload="metadata">
                  <source src={selectedMedia.src} type="video/mp4" />
                </video>
              )}
              
              {/* Info Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {selectedMedia.label}
                </p>
                <h3 className={`${display.className} mt-2 text-2xl md:text-3xl text-white leading-tight`}>
                  {selectedMedia.title}
                </h3>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs uppercase tracking-wider text-slate-400">
                  <span className="inline-flex px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                    {selectedMedia.category}
                  </span>
                  {selectedMedia.mediaType === "video" && (
                    <span className="inline-flex px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                      {videoDurations[selectedMedia.src] ?? "--:--"}
                    </span>
                  )}
                  <span className="inline-flex px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                    {BRAND_WATERMARK}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .reveal {
          animation: rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes rise {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  )
}
