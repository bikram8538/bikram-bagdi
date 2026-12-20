const tagged = /(?:^|[^\p{L}\p{M}\p{N}_])#BikramPortfolio(?![\p{L}\p{M}\p{N}_])/iu;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).end();
  const id = process.env.INSTAGRAM_USER_ID?.trim();
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token || !/^\d+$/.test(id || "")) return res.status(503).json({posts: []});
  try {
    const url = new URL(`https://graph.facebook.com/v25.0/${id}/media`);
    url.searchParams.set("fields", "caption,media_type,media_url,thumbnail_url,permalink,timestamp,username");
    url.searchParams.set("limit", "50");
    const response = await fetch(url, {
      headers: {Authorization: `Bearer ${token}`},
      signal: AbortSignal.timeout(6000), redirect: "error"
    });
    if (!response.ok) throw new Error();
    const {data} = await response.json();
    const posts = [];
    let featured = 0;
    for (const media of data) {
      if (media.username?.toLowerCase() !== "bikram.zip") continue;
      const image = media.media_type === "VIDEO" ? media.thumbnail_url : media.media_url;
      if (!/^https:\/\/[a-z0-9.-]+\.(cdninstagram.com|fbcdn.net|instagram.com)\//i.test(image)
        || !/^https:\/\/(www\.)?instagram\.com\/(p|reel|tv)\//i.test(media.permalink)
        || !Number.isFinite(Date.parse(media.timestamp))) continue;
      const caption = media.caption || "";
      const selected = tagged.test(caption);
      if (posts.length >= 6 && (!selected || featured >= 6)) continue;
      if (selected) featured++;
      posts.push({image, link: media.permalink, date: media.timestamp,
        caption: caption.replace(/#BikramPortfolio\b/ig, "").trim().slice(0, 180), featured: selected});
      if (featured === 6 && posts.length >= 6) break;
    }
    if (posts.length) res.setHeader("Vercel-CDN-Cache-Control", "public, s-maxage=1800");
    return res.status(200).json({posts});
  } catch {
    return res.status(502).json({posts: []});
  }
}
