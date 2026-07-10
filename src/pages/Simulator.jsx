import React, { useState, useEffect, useRef } from 'react';
import BrailleCell from '../BrailleCell';
import { BRAILLE_ALPHABET, BRAILLE_NUMBERS } from '../data';

const DOT_NAMES = [
  'Titik 1 — kiri atas',
  'Titik 2 — kiri tengah',
  'Titik 3 — kiri bawah',
  'Titik 4 — kanan atas',
  'Titik 5 — kanan tengah',
  'Titik 6 — kanan bawah',
];

export default function Simulator({ addScore }) {
  const [dots, setDots] = useState([0,0,0,0,0,0]);
  const [matched, setMatched] = useState(null);
  const scored = useRef(false);

  const toggle = (idx) => {
    setDots(prev => {
      const next = [...prev];
      next[idx] = next[idx] ? 0 : 1;
      return next;
    });
    scored.current = false;
  };

  useEffect(() => {
    const key = dots.join('');
    let found = null;
    for (const [ch, pat] of Object.entries(BRAILLE_ALPHABET)) {
      if (pat.join('') === key) { found = ch; break; }
    }
    if (!found) {
      for (const [num, pat] of Object.entries(BRAILLE_NUMBERS)) {
        if (pat.join('') === key) { found = num; break; }
      }
    }
    setMatched(found);
    if (found && !scored.current) {
      addScore('simulator', 5);
      scored.current = true;
    }
  }, [dots]);

  const reset = () => { setDots([0,0,0,0,0,0]); setMatched(null); scored.current = false; };
  const activeCount = dots.filter(Boolean).length;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Simulator Sel Braille Interaktif</h2>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>
        Klik titik-titik pada sel braille untuk mengaktifkan atau menonaktifkannya. Karakter yang terbentuk akan terdeteksi otomatis.
      </p>

      <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Sel interaktif */}
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#64748b', marginBottom: 14, textAlign: 'center' }}>
            Klik titik untuk aktifkan/nonaktifkan
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <BrailleCell dots={dots} size="lg" interactive onToggle={toggle} />
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8', textAlign: 'center', marginTop: 12 }}>
            {activeCount} titik aktif
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14, justifyContent: 'center' }}>
            <button
              onClick={reset}
              style={{ padding: '8px 20px', borderRadius: 8, border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Hasil */}
        <div style={{ flex: 1, minWidth: 200 }}>
          {/* Karakter terdeteksi */}
          <div style={{
            background: matched ? '#f0fdf4' : '#f8fafc',
            border: `2px solid ${matched ? '#16a34a' : '#e2e8f0'}`,
            borderRadius: 16, padding: 28, textAlign: 'center', marginBottom: 16,
            minHeight: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s',
          }}>
            {matched ? (
              <>
                <div style={{ fontSize: 80, fontWeight: 900, color: '#15803d', textTransform: 'uppercase', lineHeight: 1 }}>{matched}</div>
                <div style={{ fontSize: 14, color: '#16a34a', marginTop: 8, fontWeight: 600 }}>✓ Karakter terdeteksi!</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 48, color: '#cbd5e1' }}>?</div>
                <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 6 }}>Klik titik di sebelah kiri</div>
              </>
            )}
          </div>

          {/* Status 6 titik */}
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 10 }}>Status titik:</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {DOT_NAMES.map((name, i) => (
                <div
                  key={i}
                  onClick={() => toggle(i)}
                  style={{
                    padding: '6px 10px', borderRadius: 8, fontSize: 11, cursor: 'pointer',
                    background: dots[i] ? '#dbeafe' : '#f8fafc',
                    border: `1px solid ${dots[i] ? '#2563eb' : '#e2e8f0'}`,
                    color: dots[i] ? '#1d4ed8' : '#94a3b8',
                    fontWeight: dots[i] ? 600 : 400, transition: 'all 0.15s',
                  }}
                >
                  {dots[i] ? '🔵' : '⚪'} {name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
