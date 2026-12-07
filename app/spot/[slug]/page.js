import Link from 'next/link';
import { getSpotBySlug } from '../../../lib/notion';

function renderBlock(block) {
  const { id, type } = block;
  const content = block[type];
  if (!content) return null;

  const text = content.rich_text?.map((t) => t.plain_text).join('') || '';

  if (type === 'heading_1') {
    return <h2 key={id} style={{ fontSize: '22px', marginTop: '28px', marginBottom: '12px', color: '#1A365D' }}>{text}</h2>;
  }
  if (type === 'heading_2') {
    return <h3 key={id} style={{ fontSize: '19px', marginTop: '24px', marginBottom: '10px', color: '#2B6CB0' }}>{text}</h3>;
  }
  if (type === 'heading_3') {
    return <h4 key={id} style={{ fontSize: '16px', marginTop: '20px', marginBottom: '8px', color: '#2D3748' }}>{text}</h4>;
  }
  if (type === 'bulleted_list_item' || type === 'numbered_list_item') {
    return <li key={id} style={{ marginBottom: '8px', lineHeight: '1.8', color: '#4A5568' }}>{text}</li>;
  }
  if (type === 'image') {
    const imgUrl = content.file?.url || content.external?.url;
    if (!imgUrl) return null;
    return (
      <div key={id} style={{ margin: '20px 0', textAlign: 'center' }}>
        <img src={imgUrl} alt="景点实拍" style={{ maxWidth: '100%', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
      </div>
    );
  }
  if (type === 'paragraph' && text) {
    return <p key={id} style={{ marginBottom: '16px', lineHeight: '1.85', color: '#2D3748', fontSize: '15.5px' }}>{text}</p>;
  }
  return null;
}

export default async function SpotDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = decodeURIComponent(resolvedParams.slug);
  const spot = await getSpotBySlug(slug);

  if (!spot) {
    return (
      <div style={{ maxWidth: '720px', margin: '60px auto', padding: '32px', backgroundColor: '#FFFFFF', borderRadius: '16px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '22px', marginBottom: '12px' }}>未找到该打卡点攻略</h1>
        <p style={{ color: '#718096', marginBottom: '24px' }}>该文章可能尚未发布或链接已更新。</p>
        <Link href="/" style={{ display: 'inline-block', padding: '10px 20px', backgroundColor: '#3182CE', color: '#FFFFFF', borderRadius: '10px', textDecoration: 'none', fontWeight: '600' }}>
          ← 返回月份地图
        </Link>
      </div>
    );
  }

  return (
    <article style={{ maxWidth: '820px', margin: '32px auto', padding: '32px', backgroundColor: '#FFFFFF', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
      <div style={{ marginBottom: '20px' }}>
        <Link href="/" style={{ color: '#3182CE', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>
          ← 返回日本月份地图
        </Link>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
        <span style={{ backgroundColor: '#EBF8FF', color: '#2B6CB0', padding: '4px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: '700' }}>
          {'📍 ' + spot.prefecture}
        </span>
        {spot.months.map((m) => (
          <span key={m} style={{ backgroundColor: '#F0FFF4', color: '#2F855A', padding: '4px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: '600' }}>
            {'🗓 ' + m + '推荐'}
          </span>
        ))}
      </div>

      <h1 style={{ fontSize: '28px', color: '#1A202C', margin: '0 0 16px', lineHeight: '1.4' }}>
        {spot.title}
      </h1>

      {spot.summary && (
        <div style={{ backgroundColor: '#F7FAFC', borderLeft: '4px solid #3182CE', padding: '14px 18px', borderRadius: '0 10px 10px 0', color: '#4A5568', fontSize: '14.5px', lineHeight: '1.7', marginBottom: '28px' }}>
          {spot.summary}
        </div>
      )}

      <div>
        {spot.blocks.length > 0 ? (
          spot.blocks.map((block) => renderBlock(block))
        ) : (
          <p style={{ color: '#718096' }}>详细图文攻略正在整理补充中，敬请期待。</p>
        )}
      </div>
    </article>
  );
}
