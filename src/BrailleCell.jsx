import React from 'react';

/**
 * BrailleCell — Menampilkan sel braille 2x3 titik
 * dots: array [d1, d2, d3, d4, d5, d6]
 *   d1=kiri-atas  d2=kiri-tengah  d3=kiri-bawah
 *   d4=kanan-atas d5=kanan-tengah d6=kanan-bawah
 * size: 'sm' | 'md' | 'lg'
 * interactive: bisa diklik per-titik
 * highlight: border biru
 */
export default function BrailleCell({
  dots = [0, 0, 0, 0, 0, 0],
  size = 'md',
  interactive = false,
  onToggle,
  highlight = false,
}) {
  const config = {
    sm: { dotSize: 12, gap: 6,  pad: 10, radius: 10 },
    md: { dotSize: 16, gap: 8,  pad: 14, radius: 12 },
    lg: { dotSize: 22, gap: 12, pad: 18, radius: 16 },
  }[size] || { dotSize: 16, gap: 8, pad: 14, radius: 12 };

  const { dotSize, gap, pad, radius } = config;

  const cellStyle = {
    display: 'inline-flex',
    flexDirection: 'column',
    gap: gap,
    padding: pad,
    background: highlight ? '#dbeafe' : '#f1f5f9',
    border: `3px solid ${highlight ? '#2563eb' : '#cbd5e1'}`,
    borderRadius: radius,
    cursor: interactive ? 'pointer' : 'default',
    transition: 'all 0.15s',
    boxShadow: highlight ? '0 0 0 3px #bfdbfe' : 'none',
  };

  return (
    <div style={cellStyle}>
      {/* Baris 1: titik 1 (kiri) & 4 (kanan) */}
      {/* Baris 2: titik 2 (kiri) & 5 (kanan) */}
      {/* Baris 3: titik 3 (kiri) & 6 (kanan) */}
      {[
        [0, 3], // baris 1: titik ke-0 dan ke-3 dari array
        [1, 4], // baris 2
        [2, 5], // baris 3
      ].map(([leftIdx, rightIdx], rowNum) => (
        <div key={rowNum} style={{ display: 'flex', gap: gap }}>
          {[leftIdx, rightIdx].map((dotIdx) => {
            const isActive = dots[dotIdx] === 1;
            return (
              <div
                key={dotIdx}
                title={interactive ? `Titik ${dotIdx + 1}` : undefined}
                onClick={() => {
                  if (interactive && onToggle) onToggle(dotIdx);
                }}
                style={{
                  width: dotSize,
                  height: dotSize,
                  borderRadius: '50%',
                  background: isActive ? '#1d4ed8' : '#e2e8f0',
                  border: `2px solid ${isActive ? '#1e40af' : '#94a3b8'}`,
                  transition: 'all 0.15s ease',
                  cursor: interactive ? 'pointer' : 'default',
                  transform: isActive ? 'scale(1.1)' : 'scale(1)',
                  boxShadow: isActive
                    ? '0 2px 6px rgba(29,78,216,0.4)'
                    : '0 1px 2px rgba(0,0,0,0.1)',
                  flexShrink: 0,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
