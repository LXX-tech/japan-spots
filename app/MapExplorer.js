'use client';

import { useState } from 'react';
import Link from 'next/link';

const PREFECTURE_COORDS = {
  '北海道': { x: 82, y: 16 }, '青森県': { x: 74, y: 33 }, '岩手県': { x: 76, y: 40 },
  '宮城県': { x: 74, y: 46 }, '秋田県': { x: 71, y: 39 }, '山形県': { x: 70, y: 45 },
  '福島県': { x: 71, y: 51 }, '茨城県': { x: 72, y: 57 }, '栃木県': { x: 69, y: 55 },
  '群馬県': { x: 66, y: 56 }, '埼玉県': { x: 68, y: 59 }, '千葉県': { x: 72, y: 62 },
  '東京都': { x: 68, y: 61 }, '神奈川県': { x: 67, y: 64 }, '新潟県': { x: 64, y: 50 },
  '富山県': { x: 58, y: 55 }, '石川県': { x: 55, y: 54 }, '福井県': { x: 53, y: 59 },
  '山梨県': { x: 64, y: 62 }, '長野県': { x: 61, y: 58 }, '岐阜県': { x: 56, y: 60 },
  '静岡県': { x: 62, y: 65 }, '愛知県': { x: 57, y: 65 }, '三重県': { x: 54, y: 68 },
  '滋賀県': { x: 52, y: 63 }, '京都府': { x: 49, y: 62 }, '大阪府': { x: 49, y: 66 },
  '兵庫県': { x: 46, y: 63 }, '奈良県': { x: 51, y: 67 }, '和歌山県': { x: 49, y: 71 },
  '鳥取県': { x: 41, y: 61 }, '島根県': { x: 35, y: 63 }, '岡山県': { x: 41, y: 65 },
  '広島県': { x: 36, y: 66 }, '山口県': { x: 30, y: 68 }, '徳島県': { x: 44, y: 71 },
  '香川県': { x: 42, y: 68 }, '愛媛県': { x: 37, y: 71 }, '高知県': { x: 40, y: 74 },
  '福岡県': { x: 26, y: 72 }, '佐賀県': { x: 23, y: 74 }, '長崎県': { x: 21, y: 76 },
  '熊本県': { x: 25, y: 78 }, '大分県': { x: 29, y: 75 }, '宮崎県': { x: 28, y: 81 },
  '鹿児島県': { x: 25, y: 85 }, '沖縄県': { x: 12, y: 88 },
};

const MONTHS = [
  { name: '1月', color: '#90CDF4' }, { name: '2月', color: '#90CDF4' },
  { name: '3月', color: '#FBB6CE' }, { name: '4月', color: '#FBB6CE' },
  { name: '5月', color: '#FBB6CE' }, { name: '6月', color: '#9AE6B4' },
  { name: '7月', color: '#9AE6B4' }, { name: '8月', color: '#9AE6B4' },
  { name: '9月', color: '#FBD38D' }, { name: '10月', color: '#FBD38D' },
  { name: '11月', color: '#FBD38D' }, { name: '12月', color: '#90CDF4' },
];

export default function MapExplorer({ spots }) {
  const firstActiveMonth = MONTHS.find((m) => spots.some((s) => s.months.includes(m.name)))?.name || '7月';
  const [selectedMonth, setSelectedMonth] = useState(firstActiveMonth);

  const activeSpots = spots.filter((spot) => spot.months.includes(selectedMonth));

  const positionedSpots = activeSpots.map((spot, idx) => {
    const base = PREFECTURE_COORDS[spot.prefecture] || { x: 68, y: 61 };
    const samePrefCount = activeSpots.slice(0, idx).filter((s) => s.prefecture === spot.prefecture).length;
    return {
      ...spot,
      x: base.x + samePrefCount * 2.5,
      y: base.y + samePrefCount * 4.5,
    };
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
      <aside style={{ flex: '1 1 200px', maxWidth: '240px', backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
        <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '12px', color: '#2D3748', paddingLeft: '6px' }}>
          📅 选择出行月份
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '8px' }}>
          {MONTHS.map((m) => {
            const count = spots.filter((s) => s.months.includes(m.name)).length;
            const isSelected = selectedMonth === m.name;
            return (
              <button
                key={m.name}
                onClick={() => setSelectedMonth(m.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  border: isSelected ? '2px solid #3182CE' : '1px solid #EDF2F7',
                  backgroundColor: isSelected ? '#EBF8FF' : '#FFFFFF',
                  color: isSelected ? '#2B6CB0' : '#4A5568',
                  fontWeight: isSelected ? '700' : '500',
                  cursor: 'pointer',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: m.color }}></span>
                  {m.name}
                </span>
                {count > 0 && (
                  <span style={{ fontSize: '11px', backgroundColor: isSelected ? '#3182CE' : '#EDF2F7', color: isSelected ? '#FFF' : '#718096', padding: '1px 6px', borderRadius: '99px' }}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      <section style={{ flex: '3 1 580px', backgroundColor: '#F0F7FA', borderRadius: '20px', padding: '20px', position: 'relative', minHeight: '560px', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '18px', left: '22px', zIndex: 10 }}>
          <h1 style={{ margin: 0, fontSize: '20px', color: '#1A365D' }}>
            {selectedMonth} · 日本精选打卡推荐
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#4A5568' }}>
            点击地图上的文章标题卡片，查看详细攻略与交通指南
          </p>
        </div>

        <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', minHeight: '520px' }}>
          <path d="M75,8 L91,10 L93,20 L83,24 L76,22 L74,15 Z" fill="#C6F6D5" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M72,30 L78,32 L78,49 L69,52 L69,36 Z" fill="#D9F99D" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M66,53 L74,54 L74,64 L65,65 L64,57 Z" fill="#FED7E2" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M53,52 L66,51 L65,66 L54,66 L52,58 Z" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M45,59 L54,60 L54,72 L45,70 Z" fill="#E9D8FD" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M29,62 L45,60 L45,67 L29,69 Z" fill="#FED7AA" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M35,69 L45,69 L44,75 L35,74 Z" fill="#FBCFE8" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M20,70 L30,71 L29,87 L21,86 Z" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="0.6" />
          <rect x="6" y="82" width="12" height="12" rx="2" fill="none" stroke="#90CDF4" strokeDasharray="1,1" strokeWidth="0.5" />
          <path d="M10,89 L14,87 L15,89 L11,91 Z" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="0.5" />

          {positionedSpots.length > 1 && (
            <polyline
              points={positionedSpots.map((s) => `${s.x},${s.y}`).join(' ')}
              fill="none"
              stroke="#3182CE"
              strokeWidth="0.4"
              strokeDasharray="1.2,1.2"
            />
          )}
        </svg>

        {positionedSpots.map((spot) => (
          <div
            key={spot.id}
            style={{
              position: 'absolute',
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              transform: 'translate(-12px, -50%)',
              zIndex: 20,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              backgroundColor: '#E53E3E',
              border: '3px solid #FFFFFF',
              boxShadow: '0 0 0 4px rgba(229, 62, 62, 0.25)',
              flexShrink: 0,
            }} />

            <Link
              href={`/spot/${spot.slug}`}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.96)',
                padding: '8px 14px',
                borderRadius: '12px',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
                border: '1px solid #E2E8F0',
                textDecoration: 'none',
                color: '#1A202C',
                fontSize: '13px',
                fontWeight: '600',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span style={{ fontSize: '11px', color: '#3182CE', backgroundColor: '#EBF8FF', padding: '2px 6px', borderRadius: '6px' }}>
                {spot.prefecture}
              </span>
              <span>{spot.title}</span>
              <span style={{ color: '#A0AEC0' }}>→</span>
            </Link>
          </div>
        ))}

        {positionedSpots.length === 0 && (
          <div style={{
            position: 'absolute',
            bottom: '24px',
            right: '24px',
            backgroundColor: '#FFFFFF',
            padding: '16px 20px',
            borderRadius: '14px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            maxWidth: '280px',
            fontSize: '13px',
            color: '#4A5568',
          }}>
            ✨ <strong>{selectedMonth}</strong> 的私藏打卡攻略正在整理更新中，你可以先点击左侧其他带数字徽章的月份探索！
          </div>
        )}
      </section>
    </div>
  );
}
