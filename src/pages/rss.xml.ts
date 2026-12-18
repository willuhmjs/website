// SPDX-License-Identifier: AGPL-3.0-or-later
// SPDX-FileCopyrightText: 2024-2026 William Faircloth and astro-nano contributors
import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE } from "@consts";

type Context = {
  site: string | URL;
};

// Make in-post links absolute so footnote anchors, relative links, and images
// still work when the HTML is displayed inside a feed reader.
function absolutize(html: string, postUrl: string, site: string | URL) {
  const base = String(site).replace(/\/+$/, "");
  return html
    .replace(/href="#/g, `href="${postUrl}#`)
    .replace(/href="\//g, `href="${base}/`)
    .replace(/src="\//g, `src="${base}/`);
}

// Feed readers never run the site stylesheet, so Shiki's dark-mode custom
// properties (--shiki-dark*) are dead markup here, and strict reader
// sanitizers may drop a whole style attribute that contains them. With older
// Shiki markup the light colors are --shiki-light* variables too; flatten
// those to concrete properties (preferring them as the light theme), then
// strip any leftover dark variables. The site's own markup is untouched, so
// its dark-mode highlighting keeps working.
function flattenHighlighting(html: string) {
  return html
    .replace(/style="([^"]*--shiki-light[^"]*)"/g, (_, style: string) => {
      const props: string[] = [];
      for (const [, suffix, value] of style.matchAll(/--shiki-light(-\w[\w-]*)?\s*:\s*([^;]+)/g)) {
        const prop = suffix === "-bg" ? "background-color" : suffix ? suffix.slice(1) : "color";
        props.push(`${prop}:${value.trim()}`);
      }
      return `style="${props.join(";")}"`;
    })
    .replace(/--shiki-dark[\w-]*\s*:\s*[^;"]*;?\s*/g, "");
}

export async function GET(context: Context) {
  const blog = (await getCollection("blog")).filter((post) => !post.data.draft);

  const items = [...blog].sort(
    (a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf(),
  );

  return rss({
    title: "William Faircloth's Blog",
    description:
      "The blog of William Faircloth — a cybersecurity student and systems administrator at Old Dominion University, writing about systems administration, cybersecurity, and topics he is passionate about.",
    site: context.site,
    items: items.map((item) => {
      const link = `/${item.collection}/${item.id}/`;
      const url = `${String(context.site).replace(/\/+$/, "")}${link}`;
      const notice =
        `<p><small>&copy; ${item.data.date.getUTCFullYear()} ${SITE.GOVNAME}. ` +
        `Licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>: ` +
        `copy, redistribute, translate, and adapt freely with attribution and share-alike. ` +
        `Original: <a href="${url}">${url}</a>.</small></p>`;
      return {
        title: item.data.title,
        description: item.data.description,
        content:
          flattenHighlighting(
            absolutize(item.rendered?.html ?? item.body ?? "", link, context.site),
          ) + notice,
        pubDate: item.data.date,
        link,
      };
    }),
  });
}
