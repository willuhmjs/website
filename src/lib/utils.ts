// SPDX-License-Identifier: AGPL-3.0-or-later
// SPDX-FileCopyrightText: 2024-2026 William Faircloth and astro-nano contributors
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date) {
  return Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}

// Reading speed estimate, in words per minute. Calibrated against a timed
// read-through of a real post (1,435 words in 4:45–5:00 ≈ 300 wpm) with a
// small buffer for slower readers; the general-population median is ~238 wpm.
const WORDS_PER_MINUTE = 275;

export function readingTime(body: string) {
  const text = body
    .replace(/^---[\s\S]*?---\s*/m, " ") // frontmatter
    .replace(/```[\s\S]*?```/g, " ") // fenced code blocks
    .replace(/`[^`]+`/g, " ") // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // link URLs
    .replace(/\[\^[^\]]*\]/g, " ") // footnote markers
    .replace(/<[^>]+>/g, " "); // HTML tags
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

export function dateRange(startDate?: Date, endDate?: Date | string): string {
  if (!startDate) return endDate === "Present" ? "Ongoing" : "";
  const startMonth = startDate.toLocaleString("default", { month: "long", timeZone: "UTC" });
  const startYear = startDate.getUTCFullYear().toString();
  let endMonth;
  let endYear;

  if (endDate) {
    if (typeof endDate === "string") {
      endMonth = "";
      endYear = endDate;
    } else {
      endMonth = endDate.toLocaleString("default", { month: "long", timeZone: "UTC" });
      endYear = endDate.getUTCFullYear().toString();
    }
  }

  return `${startMonth} ${startYear} - ${[endMonth, endYear].filter(Boolean).join(" ")}`;
}
