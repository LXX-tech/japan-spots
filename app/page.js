import { getPublishedSpots } from "../lib/notion";

export default async function HomePage() {
  const spots = await getPublishedSpots();

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>探索日本精选打卡地</h1>
        <p style={{ color: "#64748b" }}>实时同步 Notion 数据库 · 持续更新中</p>
      </div>

      {/* 顶部横幅广告预留位 */}
      <div style={{ background: "#e2e8f0", padding: "12px", textAlign: "center", borderRadius: "8px", marginBottom: "24px", fontSize: "12px", color: "#64748b" }}>
        [ Google AdSense 首页横幅广告预留位 ]
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
        {spots.map((spot) => (
          <a
            key={spot.id}
            href={`/spot/${spot.slug}`}
            style={{ background: "#fff", borderRadius: "12px", padding: "20px", textDecoration: "none", color: "inherit", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", display: "block" }}
          >
            <div style={{ display: "flex", gap: "8px", marginBottom: "10px", flexWrap: "wrap" }}>
              <span style={{ background: "#fee2e2", color: "#b91c1c", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" }}>
                {spot.prefecture}
              </span>
              {spot.tags.map((tag) => (
                <span key={tag} style={{ background: "#f1f5f9", color: "#475569", padding: "2px 8px", borderRadius: "4px", fontSize: "12px" }}>
                  #{tag}
                </span>
              ))}
            </div>
            <h2 style={{ fontSize: "18px", margin: "0 0 8px 0", color: "#0f172a" }}>{spot.name}</h2>
            <p style={{ fontSize: "14px", color: "#475569", lineHeight: "1.5", margin: 0 }}>{spot.summary}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
