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

export function readingTime(html: string) {
  const textOnly = html.replace(/<[^>]+>/g, "");
  const wordCount = textOnly.split(/\s+/).length;
  const readingTimeMinutes = (wordCount / 200 + 1).toFixed();
  return `${readingTimeMinutes} min read`;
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
