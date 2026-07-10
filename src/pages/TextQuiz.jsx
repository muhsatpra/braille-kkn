import React, { useState } from 'react';
import BrailleCell from '../BrailleCell';
import { BRAILLE_ALPHABET } from '../data';

const EXAMPLES = ['halo', 'kkn', 'braille', 'belajar', 'indonesia'];

export default function TextQuiz({ addScore }) {
  const [text, setText] = useState('');
  const [converted, setConverted] = useState(null);

  const convert = (val) => {
    const clean = val.toLowerCase().slice(0, 20);
    setText(clean);
    if (!clean) { setConverted(null); return; }
    const chars = clean.split('').map(ch => ({
      ch, dots: BRAILLE_ALPHABET[ch] || null, isSpace: ch === ' ',
    }));
    setConverted(chars);
    addScore('textquiz', 5);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Transliterasi Teks ke Braille</h2>
      <p style={{ color: '#64748b', marginBottom: 20, fontSize: 14 }}>
        Ketik kata atau kalimat untuk melihat representasi braille-nya secara visual (maksimal 20 huruf).
      </p>

      {/* Input */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '20px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>
          Teks yang ingin dikonversi:
        </label>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            type="text"
            value={text}
            maxLength={20}
            placeholder="Ketik di sini... (a-z, spasi)"
            onChange={e => convert(e.target.value)}
            style={{
              flex: 1, padding: '10px 14px', borderRadius: 10, border: '2px solid #e2e8f0',
              fontSize: 16, color: '#1e293b', outline: 'none', background: '#f8fafc',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => e.target.style.borderColor = '#2563eb'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
          <button
            onClick={() => { setText(''); setConverted(null); }}
            style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: 13, cursor: 'pointer' }}
          >
            Hapus
          </button>
        </div>
        <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 6 }}>{text.length}/20 karakter</div>

        {/* Contoh */}
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8, fontWeight: 500 }}>Coba contoh kata:</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {EXAMPLES.map(ex => (
              <button
                key={ex}
                onClick={() => convert(ex)}
                style={{ padding: '5px 14px', borderRadius: 20, border: '1px solid #bfdbfe', background: '#eff6ff', color: '#1d4ed8', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hasil konversi */}
      {converted && converted.length > 0 && (
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 16, fontWeight: 500 }}>
            Braille untuk: <strong style={{ color: '#1e293b' }}>"{text}"</strong>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end' }}>
            {converted.map((item, i) => {
              if (item.isSpace) return <div key={i} style={{ width: 20 }} />;
              if (!item.dots) return (
                <div key={i} style={{ textAlign: 'center', opacity: 0.4 }}>
                  <div style={{ width: 40, height: 56, background: '#f1f5f9', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#94a3b8' }}>?</div>
                  <div style={{ fontSize: 13, marginTop: 4, color: '#94a3b8' }}>{item.ch}</div>
                </div>
              );
              return (
                <div key={i} style={{ textAlign: 'center' }}>
                  <BrailleCell dots={item.dots} size="md" />
                  <div style={{ fontSize: 14, fontWeight: 700, marginTop: 6, textTransform: 'uppercase', color: '#1d4ed8' }}>{item.ch}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
