"use client";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { subscribeToComponentChanges } from "../../lib/events";
import { componentsApi } from "../../api/components";
import {
  paymentsApi,
  type CurrentSubscriptionData,
  type SubscriptionData,
} from "../../api/payments";
import { copyToFigma } from "../../lib/clipboard";
import cloudinaryLoader from "../../lib/cloudinaryLoader";
import type {
  PaginatedComponentResponse,
  ComponentItem,
} from "../../lib/types";
import { useAuth } from "../../context/AuthContext";
import LandingNavbar from "../../components/landing/LandingNavbar";
import {
  SubscriptionCard,
  SubscriptionCardSkeleton,
} from "../../components/sidebar/SubscriptionCard";
import {
  Scaling,
  Frame,
  Copy,
  ArrowDownToLine,
  Crown,
  Heart,
  Search,
  SquarePen,
  Moon,
  Sun,
  PenTool,
  ChevronRight,
  Sparkles,
  Clock,
  Tag,
  LayoutGrid,
} from "lucide-react";

// â”€â”€ icons (inline SVGs to avoid extra deps) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function IconGrid() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="0" y="0" width="6" height="6" rx="1" fill="currentColor" />
      <rect x="8" y="0" width="6" height="6" rx="1" fill="currentColor" />
      <rect x="0" y="8" width="6" height="6" rx="1" fill="currentColor" />
      <rect x="8" y="8" width="6" height="6" rx="1" fill="currentColor" />
    </svg>
  );
}
function IconChevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M5 4l3 3-3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function IconWireframe() {
  return <Frame size={14} strokeWidth={1.8} />;
}
function IconPalette() {
  return <Scaling size={18} />;
}
function IconX() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path
        d="M2 2l8 8M10 2l-8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
// â”€â”€ constants â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

// CATEGORIES are now loaded dynamically from the backend

type ViewMode = "wireframe" | "ui-design";
type PriceMode = "free" | "pro" | "all";
type PlatformMode = "all" | "web" | "app";

const PAGE_SIZE = 25;
const INITIAL_VIEW_MODE: ViewMode = "ui-design";
const INITIAL_PRICE_MODE: PriceMode = "all";
const INITIAL_PLATFORM_MODE: PlatformMode = "all";

function isProComponent(item: Pick<ComponentItem, "pricingType" | "tags">) {
  return item.pricingType === "Pro" || item.tags.some((t) => /pro/i.test(t));
}

function formatCompactCount(value: number) {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)}m`;
  if (value >= 1_000)
    return `${(value / 1_000).toFixed(value >= 10_000 ? 0 : 1)}k`;
  return String(value);
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-[220]">
      <div className="flex items-center gap-3 rounded-xl bg-black/90 text-white px-4 py-3 shadow-lg border border-white/10">
        <span className="text-sm font-semibold">{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="text-white/70 hover:text-white transition-colors"
          aria-label="Dismiss"
        >
          <IconX />
        </button>
      </div>
    </div>
  );
}

// â”€â”€ SkeletonCard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function SkeletonCard() {
  return (
    <article className="w-full rounded-[12px] border border-[rgba(229,231,235,0.8)] overflow-hidden shadow-sm flex flex-col p-2.5 animate-pulse bg-white/10">
      {/* Preview placeholder */}
      <div className="w-full aspect-[16/9] bg-white/20 rounded-[8px] shrink-0" />

      {/* Footer row placeholder */}
      <div className="px-2 pt-2 pb-1.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-24 bg-white/25 rounded-full" />
          <div className="h-3 w-8 bg-white/15 rounded-md" />
        </div>
        <div className="flex gap-2">
          <div className="h-4 w-4 bg-white/20 rounded-full" />
          <div className="h-4 w-4 bg-white/20 rounded-full" />
          <div className="h-4 w-6 bg-white/20 rounded-full" />
        </div>
      </div>

      {/* Actions placeholder */}
      <div className="px-1 pb-1 shrink-0">
        <div className="w-full h-8 bg-white/15 rounded-full" />
      </div>
    </article>
  );
}

// â”€â”€ PreviewModal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function getInitials(name: string) {
  if (!name) return "U";
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function ContributorAvatar({
  name,
  profilePicture,
}: {
  name?: string;
  profilePicture?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(profilePicture) && !imageFailed;

  return (
    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-[#9FE870] to-[#54992e] flex items-center justify-center text-black font-extrabold text-xs shadow-sm shrink-0 overflow-hidden ring-1 ring-black/5">
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profilePicture}
          alt={name || "Contributor"}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
        />
      ) : (
        getInitials(name || "System")
      )}
    </div>
  );
}

function PreviewModal({
  item,
  onClose,
  onCopy,
  isCopying,
  isFavorite,
  onFavoriteToggle,
  isFavoritePending,
  onDownloadRecorded,
  isProUser = false,
  viewMode = "ui-design",
}: {
  item: ComponentItem;
  onClose: () => void;
  onCopy: (item: ComponentItem, closePreview: () => void) => Promise<boolean>;
  isCopying: boolean;
  isFavorite: boolean;
  onFavoriteToggle: (item: ComponentItem) => void;
  isFavoritePending: boolean;
  onDownloadRecorded: (item: ComponentItem) => Promise<number | null>;
  isProUser?: boolean;
  viewMode?: ViewMode;
}) {
  const isPro = isProComponent(item);
  const showLock = isPro && !isProUser;
  const [isSuccess, setIsSuccess] = useState(false);

  // Compute carousel slides from lightPreviewImageUrl, darkPreviewImageUrl, wireframePreviewImageUrl, previewImageUrl
  const slides = useMemo(() => {
    const list: {
      url: string;
      mode: "dark" | "light" | "wireframe" | "default";
      label: string;
    }[] = [];

    // 1. Light Mode
    if (item.lightPreviewImageUrl) {
      list.push({
        url: item.lightPreviewImageUrl,
        mode: "light",
        label: "Light",
      });
    }

    // 2. Dark Mode (only if explicitly set and not an accidental duplicate of light)
    if (
      item.darkPreviewImageUrl &&
      item.darkPreviewImageUrl !== item.lightPreviewImageUrl &&
      !list.some((s) => s.url === item.darkPreviewImageUrl)
    ) {
      list.push({
        url: item.darkPreviewImageUrl,
        mode: "dark",
        label: "Dark",
      });
    }

    // 3. Wireframe Mode (only if explicitly set and not an accidental duplicate)
    if (
      item.wireframePreviewImageUrl &&
      item.wireframePreviewImageUrl !== item.lightPreviewImageUrl &&
      item.wireframePreviewImageUrl !== item.darkPreviewImageUrl &&
      !list.some((s) => s.url === item.wireframePreviewImageUrl)
    ) {
      list.push({
        url: item.wireframePreviewImageUrl,
        mode: "wireframe",
        label: "Wireframe",
      });
    }

    // 4. Fallbacks if none of the above are set (legacy items)
    if (list.length === 0 && item.previewImageUrl) {
      if (item.designType === "Wireframe") {
        list.push({
          url: item.previewImageUrl,
          mode: "wireframe",
          label: "Wireframe",
        });
      } else {
        list.push({
          url: item.previewImageUrl,
          mode: "light",
          label: "Light",
        });
      }
    }

    return list;
  }, [
    item.lightPreviewImageUrl,
    item.darkPreviewImageUrl,
    item.wireframePreviewImageUrl,
    item.previewImageUrl,
    item.designType,
  ]);

  // Open on the slide matching the active browse mode (Wireframe/UI Design)
  const preferredIndex = useMemo(() => {
    if (viewMode === "wireframe") {
      const wireframeIndex = slides.findIndex((s) => s.mode === "wireframe");
      if (wireframeIndex >= 0) return wireframeIndex;
    }
    return 0;
  }, [slides, viewMode]);

  const [currentIndex, setCurrentIndex] = useState(preferredIndex);

  const hasMultiple = slides.length > 1;
  const currentSlide = slides[currentIndex] || slides[0];

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!hasMultiple) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasMultiple, handlePrev, handleNext]);

  async function handleCopy() {
    if (isCopying || isSuccess) return;
    const success = await onCopy(item, onClose);
    if (success) {
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 2000);
      void onDownloadRecorded(item);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2.5 sm:p-4 md:p-6 lg:p-8"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[20px] sm:rounded-[24px] shadow-2xl w-full max-w-[780px] max-h-[94vh] flex flex-col overflow-hidden font-manrope animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 shrink-0 border-b border-gray-100/80 w-full">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 pr-2">
            <span className="font-bold text-[0.88rem] sm:text-[0.95rem] text-gray-900 tracking-tight truncate">
              {item.name}
            </span>
            {isProComponent(item) && (
              <span className="flex items-center gap-1 shrink-0 ml-1.5 sm:ml-2 text-[#d66a04] text-[0.62rem] sm:text-[0.65rem] font-bold tracking-wider">
                <Crown size={13} color="#d66a04" strokeWidth={2.5} />
                PRO
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-gray-900 text-gray-900 hover:bg-gray-100 transition-colors shrink-0 cursor-pointer"
            aria-label="Close preview modal"
          >
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 2l8 8M10 2l-8 8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Content - Image Preview Carousel */}
        <div className="px-3 sm:px-5 py-2 sm:py-3 relative overflow-hidden flex flex-col items-center flex-1 min-h-0 w-full">
          <div
            className={`relative group/preview rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden flex items-center justify-center select-none aspect-[16/9] max-h-[380px] w-full transition-colors ${
              currentSlide?.mode === "dark" ? "bg-[#0D0D11]" : "bg-[#F8F9FA]"
            }`}
          >
            {/* Image Slide */}
            {currentSlide?.url ? (
              <div
                key={currentSlide.url}
                className="relative w-full h-full animate-in fade-in duration-200"
              >
                <Image
                  loader={cloudinaryLoader}
                  src={currentSlide.url}
                  alt={`${item.name} ${currentSlide.label || "preview"}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-contain w-full h-full"
                />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                No preview available
              </div>
            )}

            {/* Favorite Button (Top Right) */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onFavoriteToggle(item);
              }}
              disabled={isFavoritePending}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
              className={`absolute right-2.5 sm:right-3 top-2.5 sm:top-3 z-20 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/70 bg-white/95 text-gray-700 shadow-sm backdrop-blur transition-all hover:scale-105 hover:text-red-500 disabled:cursor-wait disabled:opacity-70 ${
                isFavorite
                  ? "opacity-100 text-red-500"
                  : "opacity-0 group-hover/preview:opacity-100"
              }`}
            >
              <Heart
                size={16}
                strokeWidth={2}
                fill={isFavorite ? "currentColor" : "none"}
                className="sm:size-[18px]"
              />
            </button>
          </div>
        </div>

        {/* Subtags */}
        {item.subtags && item.subtags.length > 0 && (
          <div className="px-4 sm:px-6 pb-2 sm:pb-2.5 shrink-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="flex items-center text-[0.62rem] sm:text-[0.66rem] font-bold uppercase tracking-[0.12em] text-gray-400">
                <Tag size={13} className="text-gray-400" />
              </span>
              <span className="h-3 w-px bg-gray-200 mx-0.5" aria-hidden="true" />
              {item.subtags.map((subtag) => (
                <span
                  key={subtag}
                  className="inline-flex items-center rounded-[2px] border border-gray-200 bg-gray-100/80 px-2 py-0.5 text-[0.68rem] sm:text-[0.72rem] font-semibold text-gray-600"
                >
                  {subtag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 pb-3.5 sm:pb-5 pt-2 shrink-0 border-t border-gray-50 sm:border-t-0">
          {/* User Info */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <ContributorAvatar
              name={item.createdBy?.name}
              profilePicture={item.createdBy?.profilePicture}
            />
            <div className="flex flex-col min-w-0">
              <span className="font-semibold text-[0.82rem] sm:text-[0.88rem] text-gray-900 tracking-tight leading-tight truncate max-w-[180px] sm:max-w-none">
                {item.createdBy?.name || "System Uploader"}
              </span>
              <span className="text-[0.68rem] sm:text-[0.72rem] text-gray-400 font-medium">
                Contributor
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-2.5 w-full sm:w-auto">
            {/* Mode Switcher (shows Light, Dark, Wireframe, or all if uploaded) */}
            {slides.length > 0 && (
              <div className="relative flex items-center h-8 sm:h-9 rounded-xl bg-gray-100 p-0.5 sm:p-1 border border-gray-200/80 shrink-0">
                {slides.map((slide, idx) => {
                  const isActive = currentIndex === idx;
                  const isDark = slide.mode === "dark";
                  const isWireframe = slide.mode === "wireframe";
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentIndex(idx);
                      }}
                      className="relative flex items-center justify-center h-full px-2.5 sm:px-3 rounded-lg text-[0.72rem] sm:text-xs font-bold transition-colors cursor-pointer select-none"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="preview-modal-slide-mode-pill"
                          className={`absolute inset-0 rounded-lg shadow-xs pointer-events-none ${
                            isDark
                              ? "bg-[#18181B] border border-[#18181B]"
                              : isWireframe
                                ? "bg-white border border-orange-500/20"
                                : "bg-white border border-gray-200/60"
                          }`}
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 32,
                          }}
                        />
                      )}
                      <span
                        className={`relative z-10 flex items-center gap-1 sm:gap-1.5 transition-colors duration-200 ${
                          isActive
                            ? isDark
                              ? "text-white"
                              : isWireframe
                                ? "text-[#EA580C]"
                                : "text-gray-900"
                            : "text-gray-500 hover:text-gray-900"
                        }`}
                      >
                        {isDark ? (
                          <Moon
                            size={11}
                            className={`transition-colors duration-200 ${
                              isActive ? "text-indigo-400" : "text-gray-400"
                            }`}
                          />
                        ) : isWireframe ? (
                          <PenTool
                            size={11}
                            className={`transition-colors duration-200 ${
                              isActive ? "text-[#EA580C]" : "text-gray-400"
                            }`}
                          />
                        ) : (
                          <Sun
                            size={11}
                            className={`transition-colors duration-200 ${
                              isActive ? "text-amber-500" : "text-gray-400"
                            }`}
                          />
                        )}
                        <span>{slide.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={handleCopy}
              disabled={isCopying || isSuccess}
              className={`flex-1 sm:flex-initial sm:w-[120px] h-8 sm:h-9 shrink-0 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center gap-1.5 ${
                isSuccess
                  ? "bg-green-500 text-white border-green-500 shadow-md shadow-green-500/20 scale-[0.98]"
                  : "bg-white text-black border-black hover:bg-black hover:text-white active:scale-95 cursor-pointer"
              }`}
            >
              {isSuccess ? (
                <span className="flex items-center gap-1.5 animate-in fade-in zoom-in duration-300">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white"
                  >
                    <polyline points="13.33 4 5.33 12 2.67 9.33" />
                  </svg>
                  Copied!
                </span>
              ) : isCopying ? (
                <span className="flex items-center gap-1.5">
                  <svg
                    className="animate-spin h-3.5 w-3.5 text-current"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M12 2a10 10 0 00-10 10h2a8 8 0 018-8V2z"
                    />
                  </svg>
                  Copying...
                </span>
              ) : showLock ? (
                <span className="flex items-center gap-1.5">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  Unlock
                </span>
              ) : (
                <>
                  <Copy
                    size={16}
                    color="currentColor"
                    strokeWidth={2}
                    className="mr-0.5 sm:size-[18px]"
                  />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// â”€â”€ ComponentCard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
import { memo } from "react";

const ComponentCard = memo(function ComponentCard({
  item,
  isCopying,
  onCopy,
  onDownloadRecorded,
  onPreview,
  isFavorite,
  onFavoriteToggle,
  isFavoritePending,
  isProUser = false,
  priority = false,
  viewMode = "ui-design",
}: {
  item: ComponentItem;
  isCopying: boolean;
  onCopy: () => Promise<boolean>;
  onDownloadRecorded: () => Promise<number | null>;
  onPreview: () => void;
  isFavorite: boolean;
  onFavoriteToggle: () => void;
  isFavoritePending: boolean;
  isProUser?: boolean;
  priority?: boolean;
  viewMode?: ViewMode;
}) {
  const isPro = isProComponent(item);
  const showLock = isPro && !isProUser;
  const cardImageUrl =
    viewMode === "wireframe"
      ? item.wireframePreviewImageUrl || item.previewImageUrl
      : item.previewImageUrl;
  const [isSuccess, setIsSuccess] = useState(false);
  const [downloadCountOverride, setDownloadCountOverride] = useState<
    number | null
  >(null);
  const downloadCount = downloadCountOverride ?? item.downloadCount ?? 0;

  async function handleCopy() {
    if (isCopying || isSuccess) return;
    const success = await onCopy();
    if (success) {
      setDownloadCountOverride(downloadCount + 1);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 2000);
      const serverDownloadCount = await onDownloadRecorded();
      if (typeof serverDownloadCount === "number") {
        setDownloadCountOverride(serverDownloadCount);
      }
    }
  }

  const categoryLabel =
    (item.tags && item.tags[0]) || item.designType || "Component";

  return (
    <article className="w-full rounded-[12px] border border-[#E2E5EC] dark:border-white/10 bg-white dark:bg-[#14141A] p-1.5 shadow-[0_2px_10px_rgba(15,17,21,0.03)] hover:shadow-md transition-shadow group flex flex-col font-inter">
      {/* Preview */}
      <div
        className="relative cursor-pointer group/preview overflow-hidden w-full aspect-[16/10] rounded-[5px] border border-[#E5E7EB]/80 dark:border-white/10 bg-[#F3F4F6] dark:bg-[#0A0A0D] shrink-0"
        onClick={onPreview}
        title="Click to preview"
      >
        {cardImageUrl ? (
          <Image
            loader={cloudinaryLoader}
            src={cardImageUrl}
            alt={item.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
            className="object-cover object-top w-full h-full"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-gray-400 text-xs">
            No preview
          </div>
        )}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onFavoriteToggle();
          }}
          disabled={isFavoritePending}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className={`absolute right-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#121619] shadow-xs transition-all hover:scale-105 hover:text-red-500 disabled:cursor-wait disabled:opacity-70 ${
            isFavorite
              ? "opacity-100 text-red-500"
              : "opacity-0 group-hover/preview:opacity-100"
          }`}
        >
          <Heart
            size={14}
            strokeWidth={2}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Title + Category Tag */}
      <div className="px-2 pt-3 flex items-center justify-between gap-2">
        <h3 className="font-inter text-[14.5px] font-semibold text-[#121619] dark:text-[#F2F4F8] truncate">
          {item.name}
        </h3>
        <span className="shrink-0 rounded-md border border-[#E2E5EC] dark:border-white/15 bg-[#F8F9FB] dark:bg-white/5 px-2 py-0.5 text-[11px] font-medium text-[#4B5563] dark:text-[#F2F4F8]/80">
          {categoryLabel}
        </span>
      </div>

      {/* Description */}
      <p className="px-2 mt-1.5 min-h-[34px] text-[12px] leading-[17px] text-[#6B7280] dark:text-[#F2F4F8]/70 line-clamp-2">
        {item.description ||
          "Editorial luxury consumer showcase featuring spec grids and clean responsive layout."}
      </p>

      {/* Bottom Row: Tier + Copies + Copy Button */}
      <div className="px-2 pb-1.5 mt-3.5 pt-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {isPro ? (
            <span className="rounded border border-[#F59E0B]/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#D97706]">
              PRO
            </span>
          ) : (
            <span className="rounded border border-[#D1D5DB] dark:border-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#4B5563] dark:text-[#F2F4F8]/75">
              FREE
            </span>
          )}
          <span className="text-[12px] text-[#6B7280] dark:text-[#F2F4F8]/70 truncate">
            {formatCompactCount(downloadCount)} copies
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          disabled={isCopying || isSuccess}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition-all cursor-pointer shrink-0 ${
            isSuccess
              ? "bg-emerald-500 text-white"
              : showLock
                ? "bg-[#5848F5]/80 text-white hover:bg-[#5848F5]"
                : "bg-[#5848F5] text-white hover:brightness-105"
          }`}
        >
          {isSuccess ? "Copied" : showLock ? "Unlock" : isCopying ? "Copying..." : "Copy"}
        </button>
      </div>
    </article>
  );
});

// â”€â”€ QUERY CONFIG (shared) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const STALE_TIME = 30 * 1000; // Treat SSR data as fresh; only refetch when genuinely stale
const GC_TIME = 5 * 60 * 1000; // 5 minutes â€” data kept in memory after unmount

function getDesignType(viewMode: ViewMode): "Wireframe" | "UI Design" {
  return viewMode === "wireframe" ? "Wireframe" : "UI Design";
}

function getPricingType(priceMode: PriceMode): "Free" | "Pro" | undefined {
  if (priceMode === "free") return "Free";
  if (priceMode === "pro") return "Pro";
  return undefined;
}

function useDebouncedValue<T>(value: T, delay = 250) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timeout);
  }, [value, delay]);

  return debounced;
}

function buildQueryOptions(
  search: string,
  tag: string,
  viewMode: ViewMode,
  priceMode: PriceMode,
) {
  // Access level is intentionally not part of the key: the API resolves it from
  // the request token, and including it caused the grid to reset whenever the
  // subscription state finished loading.
  return {
    queryKey: [
      "components",
      "list",
      search,
      tag,
      viewMode,
      priceMode,
      PAGE_SIZE,
    ],
    queryFn: ({ pageParam }: { pageParam: { skip: number; limit: number } }) =>
      componentsApi.list(search, tag, 1, pageParam.limit, {
        designType: getDesignType(viewMode),
        pricingType: getPricingType(priceMode),
        skip: pageParam.skip,
      }),
    initialPageParam: { skip: 0, limit: PAGE_SIZE },
    getNextPageParam: (
      lastPage: PaginatedComponentResponse,
      allPages: PaginatedComponentResponse[],
    ) => {
      const totalLoaded = allPages.reduce((acc, p) => acc + p.items.length, 0);
      return totalLoaded < lastPage.pagination.total
        ? { skip: totalLoaded, limit: PAGE_SIZE }
        : undefined;
    },
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    refetchInterval: false,
    placeholderData: keepPreviousData,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
  } as const;
}

// â”€â”€ Main Page â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function ComponentsClient({
  initialPage,
  initialTags = [],
  initialTotalCount = 0,
  initialFetchedAt = 0,
  initialIsProUser = false,
}: {
  initialPage: PaginatedComponentResponse | null;
  initialTags?: string[];
  initialTotalCount?: number;
  initialFetchedAt?: number;
  initialIsProUser?: boolean;
}) {
  const { user, isInitialized, setLoginModalOpen, setPricingModalOpen } =
    useAuth();
  const queryClient = useQueryClient();

  const { data: entireTotalCount = initialTotalCount } = useQuery({
    queryKey: ["components", "total-count"],
    queryFn: () => componentsApi.getTotalCount(),
    initialData: initialTotalCount > 0 ? initialTotalCount : undefined,
    initialDataUpdatedAt: initialFetchedAt,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
  });

  const { data: tags = [] } = useQuery({
    queryKey: ["components", "tags"],
    queryFn: () => componentsApi.getTags(),
    initialData: initialTags.length > 0 ? initialTags : undefined,
    initialDataUpdatedAt: initialFetchedAt,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
  });

  const categories = useMemo(() => ["All", ...tags], [tags]);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<ViewMode>(INITIAL_VIEW_MODE);
  const [priceMode, setPriceMode] = useState<PriceMode>(INITIAL_PRICE_MODE);
  const [platformMode, setPlatformMode] = useState<PlatformMode>(
    INITIAL_PLATFORM_MODE,
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [previewItem, setPreviewItem] = useState<null | ComponentItem>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const debouncedSearch = useDebouncedValue(search.trim());
  const activeTag = activeCategory === "All" ? "" : activeCategory;
  const isInitialQuery =
    debouncedSearch === "" &&
    activeTag === "" &&
    viewMode === INITIAL_VIEW_MODE &&
    priceMode === INITIAL_PRICE_MODE;

  const { data: subscriptionData, isLoading: isSubLoading } = useQuery({
    queryKey: ["subscription", "checkAccess"],
    queryFn: () => paymentsApi.checkAccess(),
    enabled: !!user,
    staleTime: 60000,
  });

  const isProUser =
    subscriptionData?.isProUser ?? user?.isProUser ?? initialIsProUser ?? false;

  const { data: currentSubscription, isLoading: isCurrentSubLoading } =
    useQuery({
      queryKey: ["subscription", "current"],
      queryFn: () => paymentsApi.getCurrentSubscription(),
      enabled: !!user && isProUser,
      staleTime: 60 * 1000,
    });

  const activeSubscription =
    currentSubscription ??
    subscriptionData?.subscription ??
    user?.subscription ??
    null;

  const { data: favoriteIdData } = useQuery({
    queryKey: ["favorite-component-ids"],
    queryFn: () => componentsApi.listFavoriteIds(),
    enabled: !!user,
    staleTime: 60 * 1000,
  });

  const favoriteIds = useMemo(
    () => new Set(favoriteIdData ?? []),
    [favoriteIdData],
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = window.setTimeout(
      () => setToastMessage(null),
      3000,
    );
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        window.clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  // â”€â”€ Data fetching â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    ...buildQueryOptions(debouncedSearch, activeTag, viewMode, priceMode),
    initialData:
      isInitialQuery && initialPage
        ? {
            pages: [initialPage],
            pageParams: [{ skip: 0, limit: PAGE_SIZE }],
          }
        : undefined,
    initialDataUpdatedAt: initialFetchedAt,
  });

  // Access level changed (login/upgrade/expiry): refresh the same cached list
  // instead of switching query keys and blanking the grid.
  const previousIsProUser = useRef(isProUser);
  useEffect(() => {
    if (previousIsProUser.current === isProUser) return;
    previousIsProUser.current = isProUser;
    refetch();
  }, [isProUser, refetch]);

  useEffect(() => {
    const unsubscribe = subscribeToComponentChanges(() => {
      queryClient.invalidateQueries({ queryKey: ["components"] });
      refetch();
      queryClient.invalidateQueries({ queryKey: ["components", "tags"] });
    });
    return unsubscribe;
  }, [queryClient, refetch]);

  const items = useMemo(
    () => data?.pages.flatMap((page) => page.items) ?? [],
    [data],
  );
  const total =
    data?.pages[0]?.pagination?.total ?? (initialPage?.pagination?.total || 0);

  // â”€â”€ Prefetch a category on hover â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const toggleFavoriteMutation = useMutation({
    mutationFn: (componentId: string) =>
      componentsApi.toggleFavorite(componentId),
    onMutate: async (componentId) => {
      await queryClient.cancelQueries({ queryKey: ["favorite-components"] });
      await queryClient.cancelQueries({ queryKey: ["favorite-component-ids"] });
      const previous = queryClient.getQueryData<PaginatedComponentResponse>([
        "favorite-components",
      ]);
      const previousIds = queryClient.getQueryData<string[]>([
        "favorite-component-ids",
      ]);
      const fallbackItem = items.find((item) => item._id === componentId);
      const isFavoriteId =
        previousIds?.includes(componentId) ?? favoriteIds.has(componentId);

      queryClient.setQueryData<string[]>(
        ["favorite-component-ids"],
        isFavoriteId
          ? (previousIds ?? []).filter((id) => id !== componentId)
          : [componentId, ...(previousIds ?? [])],
      );

      if (previous || fallbackItem) {
        const current = previous ?? {
          items: [],
          pagination: {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 0,
          },
        };
        const alreadyFavorite = current.items.some(
          (item) => item._id === componentId,
        );
        const nextItems = alreadyFavorite
          ? current.items.filter((item) => item._id !== componentId)
          : fallbackItem
            ? [{ ...fallbackItem, isFavorite: true }, ...current.items]
            : current.items;
        const totalFavorites = Math.max(
          0,
          current.pagination.total + (alreadyFavorite ? -1 : 1),
        );

        queryClient.setQueryData<PaginatedComponentResponse>(
          ["favorite-components"],
          {
            items: nextItems,
            pagination: {
              ...current.pagination,
              total: totalFavorites,
              totalPages: Math.ceil(totalFavorites / current.pagination.limit),
            },
          },
        );
      }

      return { previous, previousIds };
    },
    onError: (_error, _componentId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["favorite-components"], context.previous);
      }
      if (context?.previousIds) {
        queryClient.setQueryData(
          ["favorite-component-ids"],
          context.previousIds,
        );
      }
      showToast("Could not update favorite. Please try again.");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorite-components"] });
      queryClient.invalidateQueries({ queryKey: ["favorite-component-ids"] });
    },
  });

  const handleFavoriteToggle = useCallback(
    (item: ComponentItem) => {
      if (!user) {
        setLoginModalOpen(true);
        showToast("Sign in to save favorites.");
        return;
      }

      toggleFavoriteMutation.mutate(item._id);
    },
    [setLoginModalOpen, showToast, toggleFavoriteMutation, user],
  );

  const prefetchCategory = useCallback(
    (cat: string) => {
      const tag = cat === "All" ? "" : cat;
      queryClient.prefetchInfiniteQuery({
        ...buildQueryOptions(debouncedSearch, tag, viewMode, priceMode),
        // Only prefetch if data isn't already cached / fresh
      });
    },
    [debouncedSearch, priceMode, queryClient, viewMode],
  );

  const selectCategory = useCallback((cat: string) => {
    setActiveCategory((current) =>
      cat === "All" || current === cat ? "All" : cat,
    );
  }, []);

  const togglePriceMode = useCallback((mode: Exclude<PriceMode, "all">) => {
    setPriceMode((current) => (current === mode ? "all" : mode));
  }, []);

  // â”€â”€ Client-side filters â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const filtered = useMemo(() => {
    let out = items;
    // Non-pro users can only see free components or pro components unlocked by admin
    if (!isProUser) {
      out = out.filter(
        (i) => i.pricingType !== "Pro" || i.isVisibleWithoutSubscription,
      );
    }
    if (activeCategory !== "All") {
      out = out.filter((i) =>
        i.tags.some((t) =>
          t.toLowerCase().includes(activeCategory.toLowerCase()),
        ),
      );
    }
    if (priceMode === "pro") {
      out = out.filter(
        (i) => i.pricingType === "Pro" || i.tags.some((t) => /pro/i.test(t)),
      );
    } else if (priceMode === "free") {
      out = out.filter(
        (i) => i.pricingType !== "Pro" && !i.tags.some((t) => /pro/i.test(t)),
      );
    }
    if (viewMode === "wireframe") {
      out = out.filter(
        (i) =>
          i.designType === "Wireframe" ||
          i.designType === "Both" ||
          i.tags.some((t) => /wireframe/i.test(t)),
      );
    } else if (viewMode === "ui-design") {
      out = out.filter(
        (i) =>
          i.designType === "UI Design" ||
          i.designType === "Both" ||
          !i.designType ||
          i.tags.some((t) => /ui[\s-]*design/i.test(t)),
      );
    }
    if (platformMode === "web") {
      out = out.filter((i) => i.tags.some((t) => t.toLowerCase() === "web"));
    } else if (platformMode === "app") {
      out = out.filter((i) => i.tags.some((t) => t.toLowerCase() === "app"));
    }
    return out;
  }, [items, activeCategory, priceMode, viewMode, platformMode, isProUser]);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { root: null, rootMargin: "600px 0px", threshold: 0 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  // â”€â”€ Copy handler â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  async function onCopy(
    item: ComponentItem,
    closePreview?: () => void,
  ): Promise<boolean> {
    if (isProComponent(item) && !isProUser) {
      closePreview?.();
      setPricingModalOpen(true);
      showToast("Upgrade to Pro to copy this component.");
      return false;
    }

    setActiveId(item._id);
    try {
      const payload =
        item.figmaDataBase64 ||
        (
          await queryClient.fetchQuery({
            queryKey: ["components", "data", item._id],
            queryFn: () => componentsApi.getComponentData(item._id),
            staleTime: 10 * 60 * 1000,
          })
        ).figmaDataBase64;
      if (!payload) throw new Error("Component payload is missing.");
      await copyToFigma(payload, item.name);
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
      return true;
    } catch (error: any) {
      if (
        error?.response?.status === 403 ||
        error?.response?.data?.code === "PRO_SUBSCRIPTION_REQUIRED"
      ) {
        closePreview?.();
        setPricingModalOpen(true);
        showToast("Upgrade to Pro to copy this component.");
        return false;
      }
      console.error("Copy failed:", error);
      showToast("Failed to copy component data.");
      return false;
    } finally {
      setActiveId(null);
    }
  }

  async function recordDownload(item: ComponentItem): Promise<number | null> {
    try {
      const result = await componentsApi.recordDownload(item._id);
      queryClient.invalidateQueries({ queryKey: ["components", "list"] });
      return result.downloadCount;
    } catch (error) {
      console.error("Download count update failed:", error);
      return null;
    }
  }

  // How many skeleton cards to show
  const SKELETON_COUNT = PAGE_SIZE;
  const showSkeletons = isLoading && items.length === 0;
  // isFetching (but not initial load) = stale re-fetch in background â€” keep old data, no skeleton
  const showStaleIndicator = isFetching && !isLoading;

  const mainScrollRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const titleHeightRef = useRef<number>(68);

  useEffect(() => {
    if (!titleRef.current) return;
    const updateTitleHeight = () => {
      if (titleRef.current) {
        titleHeightRef.current = titleRef.current.offsetHeight || 68;
      }
    };
    updateTitleHeight();
    const ro = new ResizeObserver(updateTitleHeight);
    ro.observe(titleRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const scrollEl = mainScrollRef.current;
    if (!scrollEl) return;

    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          const scrollTop = scrollEl.scrollTop;
          const titleHeight = titleHeightRef.current || 68;
          const titleOffset = Math.min(scrollTop, titleHeight);
          if (titleRef.current) {
            titleRef.current.style.marginTop = `-${titleOffset}px`;
          }
        });
      }
    };

    onScroll();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      scrollEl.removeEventListener("scroll", onScroll);
    };
  }, [filtered.length, showSkeletons]);

  return (
    <div className="min-h-screen bg-[#F2F4F8] dark:bg-[#0A0A0D] font-inter text-[#121619] dark:text-[#F2F4F8]">
      <LandingNavbar noShadow />

      <div className="flex min-h-[calc(100dvh-66px)] flex-col md:flex-row">
        {/* Left Sidebar */}
        <aside className="w-full md:w-[288px] md:sticky md:top-[66px] md:h-[calc(100dvh-66px)] shrink-0 border-b md:border-b-0 md:border-r border-[#E2E5EC] dark:border-white/10 bg-[#F2F4F8] dark:bg-[#0E0E12] p-4 flex flex-col gap-5 md:overflow-hidden">
          {/* Subscription Status Card */}
          <div className="shrink-0 rounded-xl border border-[#E2E5EC] dark:border-white/10 bg-white dark:bg-[#14141A] p-3.5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                <span className="text-[12.5px] font-semibold text-[#121619] dark:text-[#F2F4F8] truncate">
                  {isProUser ? "Pro Subscription" : "Free Plan"}
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-[#ECFDF5] dark:bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-semibold text-[#059669] dark:text-emerald-400">
                {isProUser ? "Active" : "Free"}
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between text-[11.5px]">
              <span className="font-semibold text-[#121619] dark:text-[#F2F4F8]">
                {isProUser ? "197 days" : "25+ Free"}
              </span>
              <span className="text-[#6B7280] dark:text-[#F2F4F8]/65">
                {isProUser &&
                activeSubscription &&
                "endDate" in activeSubscription &&
                activeSubscription.endDate
                  ? `Until ${new Date(String(activeSubscription.endDate)).toLocaleDateString("en-US", { month: "short", year: "numeric" })}`
                  : isProUser
                    ? "Until Jun 2027"
                    : "Upgrade anytime"}
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB] dark:bg-white/10">
              <div
                className="h-full rounded-full bg-[#10B981]"
                style={{ width: isProUser ? "72%" : "30%" }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px]">
              <span className="text-[#6B7280] dark:text-[#F2F4F8]/70">
                200+ Figma Assets
              </span>
              {isProUser ? (
                <span className="font-semibold text-[#121619] dark:text-[#F2F4F8]">
                  Unlimited
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setPricingModalOpen(true)}
                  className="font-semibold text-[#5848F5] hover:underline cursor-pointer"
                >
                  Upgrade
                </button>
              )}
            </div>
          </div>

          {/* Libraries List */}
          <div className="flex flex-col md:flex-1 md:min-h-0 md:overflow-hidden">
            <div className="mb-2.5 shrink-0 flex items-center justify-between px-2 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#F2F4F8]/60">
              <span>LIBRARIES</span>
              <span>{entireTotalCount || filtered.length} TOTAL</span>
            </div>

            <nav className="flex md:flex-1 md:min-h-0 md:flex-col gap-1 overflow-x-auto md:overflow-x-visible md:overflow-y-auto md:overscroll-contain pb-1 md:pb-0 md:pr-1">
              {categories.map((cat) => {
                const isAll = cat === "All";
                const label = isAll ? "All Components" : cat;
                const isActive = activeCategory === cat;
                const count = isAll
                  ? entireTotalCount || filtered.length
                  : filtered.filter((item) => item.tags?.includes(cat)).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#EBE8FC] dark:bg-[#6651EA]/25 font-semibold text-[#5848F5] dark:text-[#F2F4F8]"
                        : "font-medium text-[#2A2D36] dark:text-[#F2F4F8]/75 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <LayoutGrid
                        size={14}
                        className={
                          isActive
                            ? "text-[#5848F5] dark:text-[#F2F4F8] shrink-0"
                            : "text-[#6B7280] dark:text-[#F2F4F8]/60 shrink-0"
                        }
                      />
                      <span className="truncate">{label}</span>
                    </span>
                    <span className="text-[11px] font-medium text-[#6B7280] dark:text-[#F2F4F8]/60">
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main
          ref={mainScrollRef}
          className="flex-1 px-5 py-6 sm:px-8"
        >
          {/* Header Row */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="font-inter text-[24px] sm:text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0A0A0D] dark:text-[#F2F4F8]">
                Browse Figma Components, Wireframe &amp; UI Design
              </h1>
              <p className="mt-1 font-inter text-[13.5px] text-[#4B5563] dark:text-[#F2F4F8]/75">
                Discover cleanly structured Figma components powered by smart
                variants and design tokens.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E2E5EC] dark:border-white/15 bg-white dark:bg-[#14141A] px-3.5 py-1.5 text-[12px] font-medium text-[#121619] dark:text-[#F2F4F8] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span>{filtered.length} components</span>
            </div>
          </div>

          {/* Sticky Filter Toolbar */}
          <div className="sticky top-[66px] z-30 mt-2 -mx-5 px-5 sm:-mx-8 sm:px-8 py-3 bg-[#F2F4F8]/95 dark:bg-[#0A0A0D]/95 backdrop-blur-md">
            <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-[#E2E5EC] dark:border-white/10 bg-white dark:bg-[#14141A] p-2 shadow-xs">
            {/* Search Input */}
            <div className="flex flex-1 min-w-[220px] items-center gap-2 rounded-lg border border-[#E5E7EB] dark:border-white/10 bg-[#F9FAFB] dark:bg-[#0A0A0D] px-3 py-2">
              <Search size={15} className="text-[#6B7280] shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, pattern, or keyword..."
                className="w-full bg-transparent text-[13px] text-[#121619] dark:text-[#F2F4F8] placeholder:text-[#9CA3AF] focus:outline-none"
              />
            </div>

            {/* View Mode Toggle: Wireframes | UI Design */}
            <div className="inline-flex items-center rounded-lg border border-[#E5E7EB] dark:border-white/10 bg-[#F9FAFB] dark:bg-[#0A0A0D] p-1">
              <button
                type="button"
                onClick={() => setViewMode("wireframe")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  viewMode === "wireframe"
                    ? "bg-[#D1D5DB]/70 dark:bg-white/15 text-[#121619] dark:text-[#F2F4F8]"
                    : "text-[#4B5563] dark:text-[#F2F4F8]/70 hover:text-[#121619] dark:hover:text-[#F2F4F8]"
                }`}
              >
                <Frame size={13} />
                <span>Wireframes</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("ui-design")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  viewMode === "ui-design"
                    ? "bg-[#D1D5DB]/70 dark:bg-white/15 text-[#121619] dark:text-[#F2F4F8]"
                    : "text-[#4B5563] dark:text-[#F2F4F8]/70 hover:text-[#121619] dark:hover:text-[#F2F4F8]"
                }`}
              >
                <PenTool size={13} />
                <span>UI Design</span>
              </button>
            </div>

            {/* Platform Filter: All | Web | Mobile */}
            <div className="inline-flex items-center rounded-lg border border-[#E5E7EB] dark:border-white/10 bg-[#F9FAFB] dark:bg-[#0A0A0D] p-1">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "web", label: "Web" },
                  { id: "app", label: "Mobile" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatformMode(p.id)}
                  className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                    platformMode === p.id
                      ? "bg-[#D1D5DB]/70 dark:bg-white/15 text-[#121619] dark:text-[#F2F4F8]"
                      : "text-[#4B5563] dark:text-[#F2F4F8]/70 hover:text-[#121619] dark:hover:text-[#F2F4F8]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Pricing Filter: Free | Pro */}
            <div className="inline-flex items-center rounded-lg border border-[#E5E7EB] dark:border-white/10 bg-[#F9FAFB] dark:bg-[#0A0A0D] p-1">
              <button
                type="button"
                onClick={() =>
                  setPriceMode(priceMode === "free" ? "all" : "free")
                }
                className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  priceMode === "free"
                    ? "bg-[#D1D5DB]/70 dark:bg-white/15 text-[#121619] dark:text-[#F2F4F8]"
                    : "text-[#4B5563] dark:text-[#F2F4F8]/70 hover:text-[#121619] dark:hover:text-[#F2F4F8]"
                }`}
              >
                Free
              </button>
              <button
                type="button"
                onClick={() =>
                  setPriceMode(priceMode === "pro" ? "all" : "pro")
                }
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  priceMode === "pro"
                    ? "bg-[#D1D5DB]/70 dark:bg-white/15 text-[#121619] dark:text-[#F2F4F8]"
                    : "text-[#4B5563] dark:text-[#F2F4F8]/70 hover:text-[#121619] dark:hover:text-[#F2F4F8]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                <span>Pro</span>
              </button>
            </div>
            </div>
          </div>

          {/* Grid */}
          {showSkeletons ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[290px] animate-pulse rounded-[12px] border border-[#E2E5EC] dark:border-white/10 bg-white dark:bg-[#14141A] p-1.5"
                >
                  <div className="aspect-[16/10] w-full rounded-[5px] bg-[#E5E7EB] dark:bg-white/10" />
                  <div className="mt-3 h-4 w-1/2 rounded bg-[#E5E7EB] dark:bg-white/10" />
                  <div className="mt-2 h-3 w-full rounded bg-[#E5E7EB] dark:bg-white/10" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-[#E2E5EC] dark:border-white/10 bg-white dark:bg-[#14141A] p-12 text-center">
              <p className="text-[15px] font-semibold text-[#121619] dark:text-[#F2F4F8]">
                No components found
              </p>
              <p className="mt-1 text-[13px] text-[#6B7280] dark:text-[#F2F4F8]/70">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((item, index) => (
                <ComponentCard
                  key={item._id}
                  item={item}
                  isCopying={activeId === item._id}
                  onCopy={() => onCopy(item)}
                  onDownloadRecorded={() => recordDownload(item)}
                  onPreview={() => setPreviewItem(item)}
                  isFavorite={favoriteIds.has(item._id)}
                  onFavoriteToggle={() => toggleFavoriteMutation.mutate(item._id)}
                  isFavoritePending={toggleFavoriteMutation.isPending}
                  isProUser={isProUser}
                  priority={index < 8}
                  viewMode={viewMode}
                />
              ))}
            </div>
          )}

          {/* Load More Trigger */}
          {hasNextPage && (
            <div ref={loadMoreRef} className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="rounded-full border border-[#E2E5EC] dark:border-white/15 bg-white dark:bg-[#14141A] px-6 py-2 text-[13px] font-medium text-[#121619] dark:text-[#F2F4F8] hover:border-[#5848F5] transition-colors cursor-pointer disabled:opacity-60"
              >
                {isFetchingNextPage ? "Loading more..." : "Load More"}
              </button>
            </div>
          )}
        </main>
      </div>

      {previewItem && (
        <PreviewModal
          item={previewItem}
          onClose={() => setPreviewItem(null)}
          onCopy={onCopy}
          isCopying={activeId === previewItem._id}
          isFavorite={favoriteIds.has(previewItem._id)}
          onFavoriteToggle={(it) => toggleFavoriteMutation.mutate(it._id)}
          isFavoritePending={toggleFavoriteMutation.isPending}
          onDownloadRecorded={recordDownload}
          isProUser={isProUser}
          viewMode={viewMode}
        />
      )}

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  );
}
