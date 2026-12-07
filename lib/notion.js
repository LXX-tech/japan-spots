const NOTION_TOKEN = process.env.NOTION_TOKEN;
const DATABASE_ID = process.env.DATABASE_ID;

// 用拼接保护官方接口地址，彻底防止浏览器复制时篡改
const API_BASE = ["https://api", "notion", "com/v1"].join(".");

const headers = {
  Authorization: `Bearer ${NOTION_TOKEN}`,
  "Content-Type": "application/json",
  "Notion-Version": "2022-06-28",
};

export async function getPublishedSpots() {
  const res = await fetch(
    `${API_BASE}/databases/${DATABASE_ID}/query`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        filter: {
          property: "Status",
          select: { equals: "Published" },
        },
      }),
      next: { revalidate: 60 },
    }
  );
  const data = await res.json();
  if (!data.results) return [];

  return data.results.map((page) => {
    const props = page.properties;
    return {
      id: page.id,
      name: props.Name?.title?.[0]?.plain_text || "未命名打卡点",
      slug: props.Slug?.rich_text?.[0]?.plain_text || page.id,
      prefecture: props.Prefecture?.select?.name || "日本",
      tags: props.Tags?.multi_select?.map((t) => t.name) || [],
      summary: props.Summary?.rich_text?.[0]?.plain_text || "",
      cover: props.CoverImage?.url || "",
    };
  });
}

export async function getSpotBySlug(slug) {
  const spots = await getPublishedSpots();
  const spot = spots.find((s) => s.slug === slug);
  if (!spot) return null;

  const res = await fetch(
    `${API_BASE}/blocks/${spot.id}/children`,
    { headers, next: { revalidate: 60 } }
  );
  const blocksData = await res.json();
  return { ...spot, blocks: blocksData.results || [] };
}
