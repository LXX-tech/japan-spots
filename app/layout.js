import Link from 'next/link';

export const metadata = {
  title: '日本四季打卡手账 | 精选小众旅行与季节限定指南',
  description: '按月份探索日本 1～12 月最值得前往的神社、自然风光与季节限定打卡地。',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#FAF9F6', color: '#2D3748' }}>
        <header style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #EDF2F7', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 50 }}>
          <Link href="/" style={{ textDecoration: 'none', fontSize: '18px', fontWeight: '700', color: '#2B6CB0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🗾</span>
            <span>日本四季打卡手账</span>
          </Link>
          <nav style={{ display: 'flex', gap: '20px', fontSize: '14px' }}>
            <Link href="/" style={{ textDecoration: 'none', color: '#4A5568' }}>月份地图</Link>
            <Link href="/about" style={{ textDecoration: 'none', color: '#4A5568' }}>关于本站</Link>
            <Link href="/privacy" style={{ textDecoration: 'none', color: '#4A5568' }}>隐私政策</Link>
          </nav>
        </header>

        <main style={{ minHeight: 'calc(100vh - 120px)' }}>
          {children}
        </main>

        <footer style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #EDF2F7', padding: '20px 24px', textAlign: 'center', fontSize: '13px', color: '#718096' }}>
          <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <Link href="/about" style={{ color: '#718096', textDecoration: 'none' }}>关于本站</Link>
            <span>·</span>
            <Link href="/privacy" style={{ color: '#718096', textDecoration: 'none' }}>隐私政策与免责声明</Link>
          </div>
          <div>© {new Date().getFullYear()} 日本四季打卡手账 · All Rights Reserved</div>
        </footer>
      </body>
    </html>
  );
}
