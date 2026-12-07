'use client';

import { useState } from 'react';
import Link from 'next/link';

const PREFECTURE_COORDS = {
  '北海道': { x: 81, y: 16 }, '青森県': { x: 74, y: 33 }, '岩手県': { x: 76, y: 40 },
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
  const [hoveredId, setHoveredId] = useState(null);

  const activeSpots = spots.filter((spot) => spot.months.includes(selectedMonth));

  const positionedSpots = activeSpots.map((spot, idx) => {
    const base = PREFECTURE_COORDS[spot.prefecture] || { x: 68, y: 61 };
    const samePrefCount = activeSpots.slice(0, idx).filter((s) => s.prefecture === spot.prefecture).length;
    return {
      ...spot,
      x: base.x + samePrefCount * 2.5,
      y: base.y + samePrefCount * 5.0,
    };
  });

  return (
    <div style={{ width: '100vw', maxWidth: '100%', boxSizing: 'border-box', padding: '16px 24px', display: 'flex', flexWrap: 'wrap', gap: '20px', minHeight: 'calc(100vh - 115px)' }}>
      <aside style={{ flex: '0 0 220px', backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '18px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '14px', color: '#2D3748', paddingLeft: '4px' }}>
            📅 选择出行月份
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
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
                    padding: '10px 10px',
                    borderRadius: '10px',
                    border: isSelected ? '2px solid #3182CE' : '1px solid #EDF2F7',
                    backgroundColor: isSelected ? '#EBF8FF' : '#FFFFFF',
                    color: isSelected ? '#2B6CB0' : '#4A5568',
                    fontWeight: isSelected ? '700' : '500',
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: m.color }}></span>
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
        </div>

        <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#F7FAFC', borderRadius: '10px', fontSize: '12px', color: '#718096', lineHeight: '1.6' }}>
          💡 点击左侧任意月份，右侧地图将自动标记当月精选打卡地，点击标签即可阅读完整攻略。
        </div>
      </aside>

      <section style={{ flex: '1 1 600px', backgroundColor: '#EEF6FA', borderRadius: '20px', padding: '24px', position: 'relative', minHeight: '640px', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '22px', left: '26px', zIndex: 10 }}>
          <h1 style={{ margin: 0, fontSize: '22px', color: '#1A365D' }}>
            {selectedMonth + ' · 日本精选打卡推荐'}
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#4A5568' }}>
            点击地图上的文章标题卡片，查看详细攻略与交通指南
          </p>
        </div>

        <div style={{ position: 'relative', width: 'min(100%, 620px)', aspectRatio: '1 / 1' }}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', display: 'block' }}>
            <path d="M74.5,14.5 C76,11 79,7 81.5,7.5 C84,8 88,11 92,10.5 C93.5,12 91,15 93.5,17 C91,19 88,19.5 85.5,22.5 C83,24.5 81,22 78.5,21.5 C76.5,22.5 74,24 73,21.5 C72.5,19 75,17 74.5,14.5 Z" fill="#C6F6D5" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M73.5,29 C75.5,28.5 77.5,30.5 77.5,33.5 C78.5,37 78,42 76.5,46 C75.5,49 74,51.5 72.5,52 C70.5,52.5 68.5,51.5 68.5,49 C69.5,45 70,39 70.5,34 C71,31 72,29.5 73.5,29 Z" fill="#D9F99D" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M68.5,52 C71,51.5 73.5,53 74,56 C74.5,59 73.5,63 71.5,64.5 C70,64 69.5,62 68.5,63.5 C67,64.5 65,64 64.5,61.5 C64,58.5 65.5,54 68.5,52 Z" fill="#FED7E2" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M68.5,49 C66,50 61,51 57,52.5 C54.5,53.5 53,56 52.5,59 C52,61.5 54,64.5 56.5,66 C59,66.5 62.5,66 64.5,64.5 C64.5,61.5 65.5,54 68.5,52 Z" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M52.5,59 C50,58.5 47,59 45.5,61 C44.5,63 45.5,66 47,68.5 C48.5,71 50.5,71.5 52.5,69.5 C54,68 54.5,66 56.5,66 C54,64.5 52,61.5 52.5,59 Z" fill="#E9D8FD" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M45.5,61 C42,60.5 37,61.5 33,63.5 C30,65 28.5,67 29.5,68.5 C31.5,69 36,68 40.5,67.5 C43.5,67 45.5,66.5 47,65.5 C45.5,64 45,62.5 45.5,61 Z" fill="#FED7AA" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M36,69.5 C39,68.5 42.5,68.5 44.5,70 C45.5,71.5 43.5,74 41,74.5 C38.5,75 35.5,74 35,72 C34.8,70.8 35.2,70 36,69.5 Z" fill="#FBCFE8" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M28.5,69.5 C30.5,70.5 31,73.5 30,77 C29,81 27.5,85 25,86.5 C23,86.5 22,83.5 21.5,80 C20.5,77 19.5,74.5 21.5,72 C23.5,70 26.5,69 28.5,69.5 Z" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="0.5" strokeLinejoin="round" />
            <rect x="6" y="82" width="12" height="12" rx="2" fill="rgba(255,255,255,0.4)" stroke="#90CDF4" strokeDasharray="1,1" strokeWidth="0.4" />
            <path d="M9.5,89.5 C11,88 13,86.5 14.5,87 C15.2,87.8 13.5,89.5 11.5,91 C10.2,91.5 9,90.5 9.5,89.5 Z" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="0.4" />

            {positionedSpots.length > 1 && (
              <polyline
                points={positionedSpots.map((s) => s.x + ',' + s.y).join(' ')}
                fill="none"
                stroke="#3182CE"
                strokeWidth="0.4"
                strokeDasharray="1.2,1.2"
              />
            )}
          </svg>

          {positionedSpots.map((spot) => {
            const isHovered = hoveredId === spot.id;
            return (
              <div
                key={spot.id}
                onMouseEnter={() => setHoveredId(spot.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  position: 'absolute',
                  left: spot.x + '%',
                  top: spot.y + '%',
                  transform: isHovered ? 'translate(-7px, -54%) scale(1.04)' : 'translate(-7px, -50%)',
                  transition: 'all 0.2s ease',
                  zIndex: isHovered ? 30 : 20,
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
                  boxShadow: isHovered ? '0 0 0 6px rgba(229, 62, 62, 0.35)' : '0 0 0 4px rgba(229, 62, 62, 0.25)',
                  flexShrink: 0,
                }} />

                <Link
                  href={'/spot/' + spot.slug}
                  style={{
                    backgroundColor: isHovered ? '#FFFFFF' : 'rgba(255, 255, 255, 0.96)',
                    padding: '8px 14px',
                    borderRadius: '12px',
                    boxShadow: isHovered ? '0 8px 24px rgba(49, 130, 206, 0.25)' : '0 4px 14px rgba(0, 0, 0, 0.1)',
                    border: isHovered ? '1.5px solid #3182CE' : '1px solid #E2E8F0',
                    textDecoration: 'none',
                    color: '#1A202C',
                    fontSize: '13px',
                    fontWeight: '600',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                  }}
                >
                  {'[' + spot.prefecture + '] ' + spot.title + ' · 查看攻略 →'}
                </Link>
              </div>
            );
          })}
        </div>

        {positionedSpots.length === 0 && (
          <div style={{
            position: 'absolute',
            bottom: '24px',
            right: '24px',
            backgroundColor: '#FFFFFF',
            padding: '16px 20px',
            borderRadius: '14px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            maxWidth: '300px',
            fontSize: '13px',
            color: '#4A5568',
          }}>
            {'✨ ' + selectedMonth + ' 的私藏打卡攻略正在整理更新中，你可以先点击左侧其他带数字徽章的月份探索！'}
          </div>
        )}
      </section>
    </div>
  );
}
