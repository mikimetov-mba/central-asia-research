"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Slide = {
  id: string;
  title: string;
};

type SlideControlsProps = {
  slides: Slide[];
};

export default function SlideControls({ slides }: SlideControlsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const slideIds = useMemo(() => slides.map((slide) => slide.id), [slides]);

  const goToSlide = useCallback(
    (index: number) => {
      const nextSlide = slides[index];
      if (!nextSlide) {
        return;
      }

      setCopied(false);
      setActiveIndex(index);
      document.getElementById(nextSlide.id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#${nextSlide.id}`);
    },
    [slides],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visibleEntry) {
          return;
        }

        const nextIndex = slideIds.indexOf(visibleEntry.target.id);
        if (nextIndex >= 0) {
          setActiveIndex(nextIndex);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.45, 0.7] },
    );

    slideIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [slideIds]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        goToSlide(Math.min(activeIndex + 1, slides.length - 1));
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        goToSlide(Math.max(activeIndex - 1, 0));
      }

      if (event.key === "Home") {
        event.preventDefault();
        goToSlide(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        goToSlide(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, goToSlide, slides.length]);

  useEffect(() => {
    const activeHash = window.location.hash.replace("#", "");
    const initialIndex = slideIds.indexOf(activeHash);

    if (initialIndex >= 0) {
      requestAnimationFrame(() => goToSlide(initialIndex));
    }
  }, [goToSlide, slideIds]);

  async function copyCurrentLink() {
    const currentSlide = slides[activeIndex];
    const url = `${window.location.origin}${window.location.pathname}#${currentSlide.id}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt("Copy this slide link:", url);
    }
  }

  const currentSlide = slides[activeIndex];

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 px-4">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 border border-white/[0.08] bg-black/80 p-2 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => goToSlide(Math.max(activeIndex - 1, 0))}
          disabled={activeIndex === 0}
          className="h-10 border border-white/[0.08] px-4 text-sm text-white transition-colors hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:text-[#555]"
        >
          Previous
        </button>

        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-sm font-medium text-white">
            {activeIndex + 1}/{slides.length} / {currentSlide.title}
          </p>
          <button
            type="button"
            onClick={copyCurrentLink}
            className="mt-1 text-xs text-[#888780] transition-colors hover:text-[#378ADD]"
          >
            {copied ? "Link copied" : "Copy slide link"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => goToSlide(Math.min(activeIndex + 1, slides.length - 1))}
          disabled={activeIndex === slides.length - 1}
          className="h-10 bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-[#dcdcdc] disabled:cursor-not-allowed disabled:bg-[#222] disabled:text-[#555]"
        >
          Next
        </button>
      </div>
    </div>
  );
}
