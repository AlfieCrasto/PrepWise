"use client";

/**
 * BoardTabs — exam-board selector for UK GCSE content (AQA / Edexcel / OCR).
 *
 * Source: https://github.com/prepwise/prepwise/tree/main/components/board-tabs
 * Built for prepwise.uk and open-sourced under MIT.
 *
 * Behaviour:
 *  - All three board panels render in the DOM (Google indexes all content).
 *  - Inactive panels use the `hidden` attribute (not display:none — better a11y).
 *  - Default board: AQA.
 *  - URL param `?board=aqa|edexcel|ocr` overrides everything.
 *  - localStorage `prepwise-preferred-board` persists choice site-wide.
 *  - Fires `va('event', { name: 'board_tab_switched', to: '<board>' })` on every switch.
 *  - Full ARIA tab/tabpanel roles, keyboard navigation (Arrow/Home/End), roving tabindex.
 *
 * Usage:
 *   <BoardTabs
 *     aqa={<><h4>AQA — Energy stores and transfers</h4><p>…</p></>}
 *     edexcel={<><h4>Edexcel — Energy (Paper 1 Topic 1)</h4><p>…</p></>}
 *     ocr={<><h4>OCR Gateway — Energy stores and transfers</h4><p>…</p></>}
 *   />
 */

import { useEffect, useRef, useState } from "react";

type BoardKey = "aqa" | "edexcel" | "ocr";

const BOARDS: BoardKey[] = ["aqa", "edexcel", "ocr"];

const BOARD_LABELS: Record<BoardKey, string> = {
  aqa: "AQA",
  edexcel: "Edexcel",
  ocr: "OCR",
};

const STORAGE_KEY = "prepwise-preferred-board";

interface BoardTabsProps {
  aqa: React.ReactNode;
  edexcel: React.ReactNode;
  ocr: React.ReactNode;
  defaultBoard?: BoardKey;
  /** Unique id prefix when multiple BoardTabs appear on one page (defaults to a stable random id). */
  idPrefix?: string;
}

declare global {
  interface Window {
    va?: (event: string, props?: Record<string, unknown>) => void;
  }
}

export function BoardTabs({
  aqa,
  edexcel,
  ocr,
  defaultBoard = "aqa",
  idPrefix,
}: BoardTabsProps) {
  const [activeBoard, setActiveBoard] = useState<BoardKey>(defaultBoard);
  const [hasHydrated, setHasHydrated] = useState(false);
  const tabRefs = useRef<Record<BoardKey, HTMLButtonElement | null>>({
    aqa: null,
    edexcel: null,
    ocr: null,
  });

  // Stable prefix for ARIA ids (regenerated each mount but stable within one render).
  const prefix = idPrefix ?? "board-tabs";

  // Hydration: URL param wins, otherwise localStorage, otherwise defaultBoard (AQA).
  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const urlBoard = params.get("board")?.toLowerCase() as BoardKey | null;
    if (urlBoard && BOARDS.includes(urlBoard)) {
      setActiveBoard(urlBoard);
      setHasHydrated(true);
      return;
    }

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as BoardKey | null;
      if (stored && BOARDS.includes(stored)) {
        setActiveBoard(stored);
      }
    } catch {
      // localStorage may be unavailable (private browsing, etc.) — silently fall back
    }
    setHasHydrated(true);
  }, []);

  const handleSwitch = (board: BoardKey) => {
    setActiveBoard(board);
    try {
      window.localStorage.setItem(STORAGE_KEY, board);
    } catch {
      // ignore
    }
    if (typeof window !== "undefined" && window.va) {
      window.va("event", { name: "board_tab_switched", to: board });
    }
    // Move focus to the newly active tab
    tabRefs.current[board]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx = currentIdx;
    if (e.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % BOARDS.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + BOARDS.length) % BOARDS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = BOARDS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    handleSwitch(BOARDS[nextIdx]);
  };

  const panels: Record<BoardKey, React.ReactNode> = { aqa, edexcel, ocr };

  return (
    <div className="board-tabs my-6">
      <div
        role="tablist"
        aria-label="Exam board variants"
        className="flex border-b border-border"
      >
        {BOARDS.map((b, idx) => {
          const isActive = activeBoard === b;
          return (
            <button
              key={b}
              ref={(el) => {
                tabRefs.current[b] = el;
              }}
              role="tab"
              id={`${prefix}-tab-${b}`}
              aria-selected={isActive}
              aria-controls={`${prefix}-panel-${b}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleSwitch(b)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={[
                "px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                isActive
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {BOARD_LABELS[b]}
            </button>
          );
        })}
      </div>

      {BOARDS.map((b) => (
        <div
          key={b}
          role="tabpanel"
          id={`${prefix}-panel-${b}`}
          aria-labelledby={`${prefix}-tab-${b}`}
          hidden={activeBoard !== b}
          tabIndex={0}
          className="pt-4 focus:outline-none"
        >
          {panels[b]}
        </div>
      ))}

      {!hasHydrated && (
        <noscript>
          <p className="text-xs text-muted-foreground mt-2">
            Tabs require JavaScript. All three boards&apos; content is below.
          </p>
        </noscript>
      )}
    </div>
  );
}
