import React, { useState } from 'react';
import BrailleCell from '../BrailleCell';
import { BRAILLE_NUMBERS, NUM_INDICATOR } from '../data';

const ALPHA_EQ = ['a','b','c','d','e','f','g','h','i','j'];

export default function Numbers({ addScore }) {
  const [selected, setSelected] = useState(null);
  const digits = ['0','1','2','3','4','5','6','7','8','9'];

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Angka Braille 0–9</h2>
      <p style={{ color: '#64748b', marginBottom: 20, fontSize: 14 }}>
        Angka braille menggunakan pola yang sama dengan huruf a–j, namun didahului indikator angka ⠼.
      </p>

      {/* Indikator angka */}
      <div style={{ background: '#fefce8', border: '2px solid #eab308', borderRadius: 12, padding: '16px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
        <BrailleCell dots={NUM_INDICATOR} size="md" />
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, color: '#854d0e' }}>⠼ Indikator Angka</div>
          <div style={{ fontSize: 13, color: '#713f12', marginTop: 4 }}>Titik 3, 4, 5, 6 aktif semua — wajib ditulis sebelum deretan angka</div>
        </div>
      </div>

      {/* Grid angka */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(85px, 1fr))', gap: 10, marginBottom: 24 }}>
        {digits.map(d => (
          <button
            key={d}
            onClick={() => { setSelected(d); addScore('numbers', 2); }}
            style={{
              background: selected === d ? '#dbeafe' : '#fff',
              border: `2px solid ${selected === d ? '#2563eb' : '#e2e8f0'}`,
              borderRadius: 12, padding: '14px 8px', textAlign: 'center', cursor: 'pointer',
              transition: 'all 0.15s', boxShadow: selected === d ? '0 0 0 3px #bfdbfe' : 'none',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
              <BrailleCell dots={BRAILLE_NUMBERS[d]} size="sm" highlight={selected === d} />
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: selected === d ? '#1d4ed8' : '#1e293b' }}>{d}</div>
          </button>
        ))}
      </div>

      {/* Detail selected */}
      {selected !== null && (
        <div style={{ background: '#dbeafe', border: '2px solid #2563eb', borderRadius: 16, padding: '24px', display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            <div style={{ textAlign: 'center' }}>
              <BrailleCell dots={NUM_INDICATOR} size="md" />
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 6, fontWeight: 500 }}>Indikator</div>
            </div>
            <div style={{ fontSize: 22, color: '#94a3b8', marginBottom: 20 }}>+</div>
            <div style={{ textAlign: 'center' }}>
              <BrailleCell dots={BRAILLE_NUMBERS[selected]} size="lg" highlight />
              <div style={{ fontSize: 11, color: '#1d4ed8', marginTop: 6, fontWeight: 600 }}>Angka {selected}</div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 64, fontWeight: 900, color: '#1d4ed8', lineHeight: 1 }}>{selected}</div>
            <div style={{ fontSize: 13, color: '#3b82f6', marginTop: 8 }}>
              Titik aktif: {BRAILLE_NUMBERS[selected].map((d, i) => d ? i+1 : null).filter(Boolean).join(', ')}
            </div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
              Pola sama dengan huruf "{ALPHA_EQ[parseInt(selected)] ?? 'a'}" dalam braille
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
