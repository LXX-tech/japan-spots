const NOTION_TOKEN = process.env.NOTION_TOKEN;
const DATABASE_ID = process.env.DATABASE_ID;
const API_HOST = ['https', '://', 'api.', 'notion.', 'com', '/v1'].join('');

const headers = {
  Authorization: `Bearer ${NOTION_TOKEN}`,
  'Content-Type': 'application/json',
  'Notion-Version': '2022-06-28',
};

export async function getPublishedSpots() {
  const queryUrl = API_HOST + '/databases/' + DATABASE_ID + '/query';
  const res = await fetch(queryUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      filter: {
        property: 'Status',
        status: {
          equals: 'Published',
        },
      },
    }),
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return [];
  }

  const data = await res.json();

  return (data.results || []).map((page) => {
    const props = page.properties;
    // 自动兼容任意名称的第一列（标题列）
    const titleProp = Object.values(props).find((p) => p.type === 'title');
    const title = titleProp?.title?.[0]?.plain_text || '未命名打卡点';
    const slug = props['Slug']?.rich_text?.[0]?.plain_text || page.id;
    const months = props['推荐月份']?.multi_select?.map((item) => item.name) || [];
    const prefecture = props['都道府县']?.select?.name || '東京都';
    const summary = props['Summary']?.rich_text?.[0]?.plain_text || '';

    return {
      id: page.id,
      title,
      slug,
      months,
      prefecture,
      summary,
    };
  });
}

export async function getSpotBySlug(slug) {
  const spots = await getPublishedSpots();
  const spot = spots.find((item) => item.slug === slug);
  if (!spot) return null;

  const blocksUrl = API_HOST + '/blocks/' + spot.id + '/children';
  const res = await fetch(blocksUrl, {
    method: 'GET',
    headers,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return { ...spot, blocks: [] };
  }

  const data = await res.json();

  return {
    ...spot,
    blocks: data.results || [],
  };
}
