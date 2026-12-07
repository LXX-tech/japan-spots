import { getSpotBySlug } from "../../../lib/notion";

export default async function SpotDetailPage({ params }) {
  const spot = await getSpotBySlug(params.slug);

  if (!spot) {
    return <div style={{ textAlign: "center", padding: "40px" }}>找不到该打卡点，请返回首页。</div>;
  }

  return (
    <article style={{ background: "#fff", padding: "32px", borderRadius: "12px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
      <a href="/" style={{ color: "#2563eb", textDecoration: "none", fontSize: "14px" }}>← 返回所有打卡点</a>
      
      <h1 style={{ fontSize: "28px", marginTop: "16px", marginBottom: "12px" }}>{spot.name}</h1>
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <span style={{ background: "#fee2e2", color: "#b91c1c", padding: "4px 10px", borderRadius: "4px", fontSize: "13px" }}>{spot.prefecture}</span>
        {spot.tags.map((t) => (
          <span key={t} style={{ background: "#f1f5f9", color: "#475569", padding: "4px 10px", borderRadius: "4px", fontSize: "13px" }}>#{t}</span>
        ))}
      </div>

      {/* 文章顶部广告预留位 */}
      <div style={{ background: "#f1f5f9", padding: "16px", textAlign: "center", borderRadius: "8px", marginBottom: "24px", fontSize: "12px", color: "#64748b" }}>
        [ Google AdSense 文章内嵌广告预留位 ]
      </div>

      <div style={{ lineHeight: "1.8", fontSize: "16px", color: "#334155" }}>
        {spot.blocks.map((block) => {
          if (block.type === "heading_2") {
            return <h2 key={block.id} style={{ fontSize: "20px", marginTop: "24px" }}>{block.heading_2.rich_text[0]?.plain_text}</h2>;
          }
          if (block.type === "paragraph") {
            return <p key={block.id} style={{ marginBottom: "16px" }}>{block.paragraph.rich_text[0]?.plain_text}</p>;
          }
          return null;
        })}
      </div>
    </article>
  );
}
