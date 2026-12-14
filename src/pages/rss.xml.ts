import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { HOME } from "@consts";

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

export async function GET(context: Context) {
  const blog = (await getCollection("blog")).filter((post) => !post.data.draft);

  const items = [...blog].sort(
    (a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf(),
  );

  return rss({
    title: HOME.TITLE,
    description: HOME.DESCRIPTION,
    site: context.site,
    items: items.map((item) => {
      const link = `/${item.collection}/${item.id}/`;
      return {
        title: item.data.title,
        description: item.data.description,
        content: absolutize(item.rendered?.html ?? item.body, link, context.site),
        pubDate: item.data.date,
        link,
      };
    }),
  });
}
