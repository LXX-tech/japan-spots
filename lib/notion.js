import { Client } from '@notionhq/client';

const notion = new Client({ auth: process.env.NOTION_TOKEN });
const databaseId = process.env.DATABASE_ID;

export async function getPublishedSpots() {
  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: '状态',
      select: {
        equals: '已发布',
      },
    },
  });

  return response.results.map((page) => {
    const props = page.properties;
    const titleObj = props['名称']?.title || props['Name']?.title || [];
    const title = titleObj.length > 0 ? titleObj[0].plain_text : '未命名打卡点';
    const slug = props['Slug']?.rich_text?.[0]?.plain_text || page.id;
    const months = props['推荐月份']?.multi_select?.map((item) => item.name) || [];
    const prefecture = props['都道府县']?.select?.name || '東京都';
    const summary = props['简介']?.rich_text?.[0]?.plain_text || '';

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

  const blocks = await notion.blocks.children.list({
    block_id: spot.id,
  });

  return {
    ...spot,
    blocks: blocks.results,
  };
}
