// SPDX-License-Identifier: AGPL-3.0-or-later
// SPDX-FileCopyrightText: 2024-2026 William Faircloth and astro-nano contributors
import { existsSync } from "node:fs";
import type { CollectionEntry } from "astro:content";

// A post is presented as signed when scripts/sign-posts.sh has produced a
// detached signature for it under public/pgp/signed/.
export function isSigned(post: CollectionEntry<"blog">) {
  const ext = post.filePath?.split(".").pop() ?? "mdx";
  return existsSync(`public/pgp/signed/${post.id}.${ext}.asc`);
}
