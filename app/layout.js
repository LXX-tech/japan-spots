export const metadata = {
  title: "日本小众打卡点指南 | 发现不一样的日本旅行",
  description: "精选日本各地高颜值拍照机位、动漫圣地与小众旅行路线攻略。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 未来申请到 Google AdSense 后，把官方给的 script 代码粘贴在这里 */}
      </head>
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", backgroundColor: "#f8fafc", color: "#1e293b" }}>
        <header style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "16px 24px" }}>
          <div style={{ maxWidth: "960px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <a href="/" style={{ fontSize: "20px", fontWeight: "bold", textDecoration: "none", color: "#0f172a" }}>
              🇯🇵 日本打卡点指南
            </a>
            <span style={{ fontSize: "14px", color: "#64748b" }}>精选摄影机位与攻略</span>
          </div>
        </header>

        <main style={{ maxWidth: "960px", margin: "24px auto", padding: "0 16px", minHeight: "75vh" }}>
          {children}
        </main>

        <footer style={{ background: "#fff", borderTop: "1px solid #e2e8f0", padding: "24px", textAlign: "center", fontSize: "13px", color: "#64748b" }}>
          <p>© {new Date().getFullYear()} 日本打卡点指南 · All Rights Reserved</p>
          <p>本站部分内容用于旅行参考 · 隐私政策与免责声明</p>
        </footer>
      </body>
    </html>
  );
}
