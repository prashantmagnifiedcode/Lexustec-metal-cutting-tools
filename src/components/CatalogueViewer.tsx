"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import CataloguePage1 from "./CataloguePage1";

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   CATALOGUE PAGES REGISTRY
   Add new pages here as they are created
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const CATALOGUE_PAGES = [
  { id: 1, title: "Indexable Cutting Inserts" },
  // { id: 2, title: "Solid Carbide End Mills" },
  // { id: 3, title: "Tool Holders & Accessories" },
];

const PAGE_NATURAL_WIDTH = 960;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   COMPONENT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
export default function CatalogueViewer() {
  const [zoom, setZoom] = useState(75);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState("");
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const zoomWrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Calculate fit-to-width zoom ──
  const calcFitZoom = useCallback(() => {
    if (typeof window === "undefined") return 75;
    const padding = 64;
    const available = window.innerWidth - padding;
    return Math.min(100, Math.max(30, Math.round((available / PAGE_NATURAL_WIDTH) * 100)));
  }, []);

  // ── Set initial zoom on mount ──
  useEffect(() => {
    setZoom(calcFitZoom());
  }, [calcFitZoom]);

  // ── Zoom handlers ──
  const zoomIn = useCallback(() => setZoom((z) => Math.min(z + 10, 200)), []);
  const zoomOut = useCallback(() => setZoom((z) => Math.max(z - 10, 30)), []);
  const zoomFit = useCallback(() => setZoom(calcFitZoom()), [calcFitZoom]);
  const zoom100 = useCallback(() => setZoom(100), []);

  // ── Ctrl+Scroll wheel zoom & keyboard shortcuts ──
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 5 : -5;
        setZoom((z) => Math.min(200, Math.max(30, z + delta)));
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "=" || e.key === "+") {
          e.preventDefault();
          setZoom((z) => Math.min(z + 10, 200));
        } else if (e.key === "-") {
          e.preventDefault();
          setZoom((z) => Math.max(z - 10, 30));
        } else if (e.key === "0") {
          e.preventDefault();
          setZoom(100);
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel);
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // ── Download single page as PNG ──
  const downloadPage = useCallback(
    async (index: number) => {
      const el = pageRefs.current[index];
      const wrapper = zoomWrapperRef.current;
      if (!el || !wrapper || isDownloading) return;

      setIsDownloading(true);
      setDownloadStatus(`Preparing Page ${index + 1}...`);
      setShowDownloadMenu(false);

      try {
        // Temporarily reset zoom for clean capture
        const savedZoom = wrapper.style.zoom;
        wrapper.style.zoom = "1";
        await new Promise((r) => setTimeout(r, 150));

        const { default: html2canvas } = await import("html2canvas");
        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
        });

        // Restore zoom
        wrapper.style.zoom = savedZoom;

        const link = document.createElement("a");
        link.download = `LexusTec_Catalogue_Page_${index + 1}.png`;
        link.href = canvas.toDataURL("image/png", 1.0);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch {
        // Restore zoom on error
        wrapper.style.zoom = String(zoom / 100);
        alert("Download failed. Please try printing the page (Ctrl+P) instead.");
      } finally {
        setIsDownloading(false);
        setDownloadStatus("");
      }
    },
    [isDownloading, zoom]
  );

  // ── Download all pages ──
  const downloadAll = useCallback(async () => {
    const wrapper = zoomWrapperRef.current;
    if (!wrapper || isDownloading) return;

    setIsDownloading(true);
    setShowDownloadMenu(false);

    try {
      // Temporarily reset zoom for clean capture
      const savedZoom = wrapper.style.zoom;
      wrapper.style.zoom = "1";
      await new Promise((r) => setTimeout(r, 150));

      const { default: html2canvas } = await import("html2canvas");

      for (let i = 0; i < CATALOGUE_PAGES.length; i++) {
        const el = pageRefs.current[i];
        if (!el) continue;

        setDownloadStatus(
          `Downloading Page ${i + 1} of ${CATALOGUE_PAGES.length}...`
        );

        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
        });

        const link = document.createElement("a");
        link.download = `LexusTec_Catalogue_Page_${i + 1}.png`;
        link.href = canvas.toDataURL("image/png", 1.0);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (i < CATALOGUE_PAGES.length - 1) {
          await new Promise((r) => setTimeout(r, 800));
        }
      }

      // Restore zoom
      wrapper.style.zoom = savedZoom;
    } catch {
      // Restore zoom on error
      wrapper.style.zoom = String(zoom / 100);
      alert("Download failed. Please try printing the page (Ctrl+P) instead.");
    } finally {
      setIsDownloading(false);
      setDownloadStatus("");
    }
  }, [isDownloading, zoom]);

  // ── Print (save as PDF) ──
  const handlePrint = useCallback(() => {
    setShowDownloadMenu(false);
    window.print();
  }, []);

  // ── Close dropdown on outside click ──
  useEffect(() => {
    if (!showDownloadMenu) return;
    const close = () => setShowDownloadMenu(false);
    window.addEventListener("click", close, { once: true });
    return () => window.removeEventListener("click", close);
  }, [showDownloadMenu]);

  // ── Render page component by index ──
  const renderPage = (index: number) => {
    switch (index) {
      case 0:
        return <CataloguePage1 />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-zinc-800 min-h-[calc(100vh-2rem)] print:bg-white print:min-h-0 ">
      {/* ═══════════════════ DOWNLOAD OVERLAY ═══════════════════ */}
      {isDownloading && (
        <div className="fixed inset-0 z-[100] bg-zinc-900/85 backdrop-blur-sm flex items-center justify-center print:hidden">
          <div className="flex flex-col items-center gap-4 bg-zinc-800/80 border border-zinc-700/50 rounded-2xl px-8 py-6 shadow-2xl">
            <svg
              className="animate-spin h-8 w-8 text-[#D4A843]"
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
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <p className="text-white text-sm font-bold">{downloadStatus}</p>
            <p className="text-zinc-400 text-[10px] font-medium">
              Please wait while we prepare your download...
            </p>
          </div>
        </div>
      )}

      {/* ═══════════════════ TOOLBAR ═══════════════════ */}
      <div className="sticky top-30 z-40 bg-zinc-900/95 backdrop-blur-xl border-b border-zinc-700/50 shadow-xl print:hidden">
        <div className="flex items-center justify-between px-3 md:px-5 py-2 gap-2 flex-wrap">
          {/* ── Left: Title ── */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#003478] flex items-center justify-center shrink-0">
              <i className="ri-book-open-fill text-white text-sm" />
            </div>
            <div className="min-w-0">
              <h2 className="text-white text-xs md:text-sm font-bold leading-tight truncate">
                LexusTec Catalogue
              </h2>
              <p className="text-zinc-500 text-[9px] md:text-[10px] font-medium">
                {CATALOGUE_PAGES.length} page
                {CATALOGUE_PAGES.length !== 1 ? "s" : ""} • 2026 Edition
              </p>
            </div>
          </div>

          {/* ── Center: Zoom controls ── */}
          <div className="flex items-center gap-0.5 bg-zinc-800/80 rounded-xl px-1 py-0.5 border border-zinc-700/50">
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoom <= 30}
              className="w-7 h-7 rounded-lg hover:bg-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-zinc-300 transition-colors cursor-pointer"
              aria-label="Zoom out"
            >
              <i className="ri-subtract-line text-sm" />
            </button>

            <button
              type="button"
              onClick={zoom100}
              className="px-2 py-1 rounded-lg hover:bg-zinc-700 text-zinc-200 text-[11px] font-bold tabular-nums min-w-[44px] text-center transition-colors cursor-pointer"
              title="Reset to 100%"
            >
              {zoom}%
            </button>

            <button
              type="button"
              onClick={zoomIn}
              disabled={zoom >= 200}
              className="w-7 h-7 rounded-lg hover:bg-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-zinc-300 transition-colors cursor-pointer"
              aria-label="Zoom in"
            >
              <i className="ri-add-line text-sm" />
            </button>

            <div className="w-px h-5 bg-zinc-700 mx-0.5" />

            <button
              type="button"
              onClick={zoomFit}
              className="px-2 py-1 rounded-lg hover:bg-zinc-700 text-zinc-400 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              title="Fit to view"
            >
              Fit
            </button>
          </div>

          {/* ── Right: Download & Print ── */}
          <div className="flex items-center gap-1.5">
            {/* Download dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDownloadMenu((v) => !v);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#003478] text-white hover:bg-[#004499] text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <i className="ri-download-2-line text-sm" />
                <span className="hidden sm:inline">Download</span>
                <i
                  className={`ri-arrow-down-s-line text-sm transition-transform ${
                    showDownloadMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown menu */}
              {showDownloadMenu && (
                <div className="absolute right-0 top-full mt-1.5 w-56 bg-zinc-900 border border-zinc-700/60 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="px-3 py-2 border-b border-zinc-700/40">
                    <p className="text-zinc-500 text-[8px] font-bold uppercase tracking-widest">
                      Download Options
                    </p>
                  </div>

                  {/* Per-page download buttons */}
                  {CATALOGUE_PAGES.map((page, i) => (
                    <button
                      key={page.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadPage(i);
                      }}
                      className="w-full text-left px-3 py-2.5 hover:bg-zinc-800 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <div className="w-6 h-6 rounded-md bg-zinc-800 border border-zinc-700/40 flex items-center justify-center shrink-0">
                        <i className="ri-file-image-line text-[#D4A843] text-xs" />
                      </div>
                      <div>
                        <p className="text-white text-[10px] font-bold">
                          Page {i + 1} — {page.title}
                        </p>
                        <p className="text-zinc-500 text-[8px] font-medium">
                          Download as PNG
                        </p>
                      </div>
                    </button>
                  ))}

                  <div className="border-t border-zinc-700/40">
                    {/* Download all */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadAll();
                      }}
                      className="w-full text-left px-3 py-2.5 hover:bg-zinc-800 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <div className="w-6 h-6 rounded-md bg-[#003478]/30 border border-[#003478]/50 flex items-center justify-center shrink-0">
                        <i className="ri-download-cloud-2-line text-[#3B82F6] text-xs" />
                      </div>
                      <div>
                        <p className="text-white text-[10px] font-bold">
                          Download All Pages
                        </p>
                        <p className="text-zinc-500 text-[8px] font-medium">
                          {CATALOGUE_PAGES.length} PNG file
                          {CATALOGUE_PAGES.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </button>

                    {/* Print / Save as PDF */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrint();
                      }}
                      className="w-full text-left px-3 py-2.5 hover:bg-zinc-800 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <div className="w-6 h-6 rounded-md bg-zinc-800 border border-zinc-700/40 flex items-center justify-center shrink-0">
                        <i className="ri-printer-line text-zinc-400 text-xs" />
                      </div>
                      <div>
                        <p className="text-white text-[10px] font-bold">
                          Print / Save as PDF
                        </p>
                        <p className="text-zinc-500 text-[8px] font-medium">
                          Opens system print dialog
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Quick print */}
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-800/80 border border-zinc-700/50 text-zinc-300 hover:bg-zinc-700 hover:text-white text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <i className="ri-printer-line text-sm" />
              <span className="hidden md:inline">Print</span>
            </button>
          </div>
        </div>

        {/* Zoom shortcut hints */}
        <div className="hidden md:flex items-center justify-center gap-4 px-4 py-1 bg-zinc-800/50 border-t border-zinc-800/80">
          <span className="text-zinc-600 text-[8px] font-semibold tracking-wider uppercase">
            <kbd className="text-zinc-500 px-1 py-0.5 bg-zinc-800 rounded border border-zinc-700/40 text-[7px] mr-1">
              Ctrl
            </kbd>
            + Scroll to Zoom
          </span>
          <span className="text-zinc-700">·</span>
          <span className="text-zinc-600 text-[8px] font-semibold tracking-wider uppercase">
            <kbd className="text-zinc-500 px-1 py-0.5 bg-zinc-800 rounded border border-zinc-700/40 text-[7px] mr-1">
              Ctrl
            </kbd>
            + / − to Zoom In / Out
          </span>
          <span className="text-zinc-700">·</span>
          <span className="text-zinc-600 text-[8px] font-semibold tracking-wider uppercase">
            <kbd className="text-zinc-500 px-1 py-0.5 bg-zinc-800 rounded border border-zinc-700/40 text-[7px] mr-1">
              Ctrl
            </kbd>
            +
            <kbd className="text-zinc-500 px-1 py-0.5 bg-zinc-800 rounded border border-zinc-700/40 text-[7px] mx-0.5">
              0
            </kbd>
            Reset
          </span>
        </div>
      </div>

      {/* ═══════════════════ PAGES CONTAINER ═══════════════════ */}
      <div
        ref={containerRef}
        className="py-6 md:py-10 px-3 md:px-6 print:p-0"
      >
        <div
          ref={zoomWrapperRef}
          className="flex flex-col items-center gap-10 print:gap-0"
          style={{ zoom: zoom / 100 }}
        >
          {CATALOGUE_PAGES.map((page, i) => (
            <div key={page.id} className="relative group">
              {/* ── Page label (shows on hover) ── */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity print:hidden pointer-events-none">
                <span className="inline-flex items-center gap-1.5 bg-zinc-900/90 text-zinc-300 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-zinc-700/50 backdrop-blur-sm whitespace-nowrap">
                  <i className="ri-file-text-line text-[10px]" />
                  Page {i + 1} — {page.title}
                </span>
              </div>

              {/* ── Per-page download button (shows on hover) ── */}
              <button
                type="button"
                onClick={() => downloadPage(i)}
                disabled={isDownloading}
                className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-all bg-zinc-900/80 hover:bg-[#003478] text-white rounded-lg px-3 py-2 text-[9px] font-bold uppercase tracking-wider backdrop-blur-sm border border-zinc-700/30 flex items-center gap-1.5 disabled:opacity-30 print:hidden cursor-pointer shadow-lg"
              >
                <i className="ri-download-2-line text-xs" />
                Download Page {i + 1}
              </button>

              {/* ── Page content (captured for download) ── */}
              <div
                ref={(el) => {
                  pageRefs.current[i] = el;
                }}
                className="print:break-after-page"
              >
                {renderPage(i)}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom info ── */}
        <div
          className="text-center mt-10 print:hidden"
          style={{ zoom: zoom / 100 }}
        >
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            End of Catalogue • {CATALOGUE_PAGES.length} Page
            {CATALOGUE_PAGES.length !== 1 ? "s" : ""}
          </p>
          <p className="text-zinc-600 text-[8px] font-medium mt-1">
            © 2026 LexusTec. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
