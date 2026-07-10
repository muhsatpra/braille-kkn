import React, { useState } from 'react';
import BrailleCell from '../BrailleCell';
import { BRAILLE_ALPHABET } from '../data';

export default function Alphabet({ addScore }) {
  const [selected, setSelected] = useState(null);
  const letters = Object.keys(BRAILLE_ALPHABET);

  const handleSelect = (ch) => {
    setSelected(ch);
    addScore('alphabet', 2);
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Alfabet Braille A–Z</h2>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>
        Klik kartu huruf untuk melihat detail pola titiknya. Sel braille memiliki 6 posisi titik (2 kolom × 3 baris).
      </p>

      {/* Info pola titik */}
      <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 12, padding: '14px 18px', marginBottom: 24, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <table style={{ borderCollapse: 'collapse', fontSize: 12 }}>
            <tbody>
              {[['1','4'],['2','5'],['3','6']].map(([l,r], i) => (
                <tr key={i}>
                  <td style={{ padding: '2px 8px', fontWeight: 600, color: '#1d4ed8' }}>Titik {l}</td>
                  <td style={{ padding: '2px 8px', color: '#64748b' }}>Kiri {i===0?'atas':i===1?'tengah':'bawah'}</td>
                  <td style={{ padding: '2px 8px', fontWeight: 600, color: '#1d4ed8' }}>Titik {r}</td>
                  <td style={{ padding: '2px 8px', color: '#64748b' }}>Kanan {i===0?'atas':i===1?'tengah':'bawah'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 13, color: '#3b82f6' }}>
          💡 Titik biru = aktif, abu-abu = tidak aktif
        </div>
      </div>

      {/* Grid huruf */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: 10, marginBottom: 24 }}>
        {letters.map(ch => (
          <button
            key={ch}
            onClick={() => handleSelect(ch)}
            style={{
              background: selected === ch ? '#dbeafe' : '#fff',
              border: `2px solid ${selected === ch ? '#2563eb' : '#e2e8f0'}`,
              borderRadius: 12, padding: '12px 8px', textAlign: 'center', cursor: 'pointer',
              transition: 'all 0.15s', boxShadow: selected === ch ? '0 0 0 3px #bfdbfe' : 'none',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
              <BrailleCell dots={BRAILLE_ALPHABET[ch]} size="sm" highlight={selected === ch} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, textTransform: 'uppercase', color: selected === ch ? '#1d4ed8' : '#1e293b' }}>
              {ch}
            </div>
          </button>
        ))}
      </div>

      {/* Detail selected */}
      {selected && (
        <div style={{ background: '#dbeafe', border: '2px solid #2563eb', borderRadius: 16, padding: '24px', display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
          <BrailleCell dots={BRAILLE_ALPHABET[selected]} size="lg" highlight />
          <div>
            <div style={{ fontSize: 72, fontWeight: 900, color: '#1d4ed8', textTransform: 'uppercase', lineHeight: 1 }}>{selected}</div>
            <div style={{ fontSize: 14, color: '#3b82f6', marginTop: 10, fontWeight: 600 }}>
              Titik aktif: {BRAILLE_ALPHABET[selected].map((d, i) => d ? i + 1 : null).filter(Boolean).join(', ')}
            </div>
            <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
              {BRAILLE_ALPHABET[selected].map((d, i) => d ? `Titik ${i+1}` : null).filter(Boolean).join(' · ')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
