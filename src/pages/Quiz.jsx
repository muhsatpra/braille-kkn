import React, { useState, useCallback } from 'react';
import BrailleCell from '../BrailleCell';
import { BRAILLE_ALPHABET } from '../data';

const LETTERS = Object.keys(BRAILLE_ALPHABET);

function getNewQuestion() {
  const target = LETTERS[Math.floor(Math.random() * LETTERS.length)];
  const opts = new Set([target]);
  while (opts.size < 4) opts.add(LETTERS[Math.floor(Math.random() * LETTERS.length)]);
  return { target, opts: [...opts].sort(() => Math.random() - 0.5) };
}

export default function Quiz({ addScore }) {
  const [q, setQ] = useState(() => getNewQuestion());
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [streak, setStreak] = useState(0);

  const pick = (ch) => {
    if (answer) return;
    setAnswer(ch);
    setTotal(t => t + 1);
    if (ch === q.target) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
      addScore('quiz', 10);
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    setQ(getNewQuestion());
    setAnswer(null);
  };

  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Kuis Identifikasi Huruf</h2>
      <p style={{ color: '#64748b', marginBottom: 20, fontSize: 14 }}>Lihat pola braille lalu pilih huruf yang tepat.</p>

      {/* Skor */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        {[
          { label: `Benar ${score}/${total}`, bg: '#f0fdf4', color: '#15803d', border: '#86efac' },
          { label: `Akurasi ${accuracy}%`, bg: '#eff6ff', color: '#1d4ed8', border: '#93c5fd' },
          { label: `Streak ${streak} 🔥`, bg: '#fefce8', color: '#854d0e', border: '#fde047' },
        ].map(s => (
          <div key={s.label} style={{ padding: '6px 14px', borderRadius: 20, background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontSize: 13, fontWeight: 600 }}>{s.label}</div>
        ))}
      </div>

      {/* Soal */}
      <div style={{ background: '#fff', border: '2px solid #e2e8f0', borderRadius: 16, padding: '28px 24px', textAlign: 'center', marginBottom: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 16, fontWeight: 500 }}>Huruf braille apa ini?</div>
        <div style={{ display: 'inline-block' }}>
          <BrailleCell dots={BRAILLE_ALPHABET[q.target]} size="lg" />
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 10 }}>
          Titik aktif: {BRAILLE_ALPHABET[q.target].map((d,i) => d ? i+1 : null).filter(Boolean).join(', ')}
        </div>
      </div>

      {/* Pilihan */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
        {q.opts.map(ch => {
          const isTarget = ch === q.target;
          const isWrong = answer && ch === answer && !isTarget;
          let bg = '#fff', border = '#e2e8f0', color = '#1e293b';
          if (answer) {
            if (isTarget) { bg = '#f0fdf4'; border = '#16a34a'; color = '#15803d'; }
            else if (isWrong) { bg = '#fef2f2'; border = '#dc2626'; color = '#b91c1c'; }
          }
          return (
            <button
              key={ch}
              onClick={() => pick(ch)}
              style={{
                padding: '18px', borderRadius: 12, border: `2px solid ${border}`,
                background: bg, color, fontSize: 28, fontWeight: 800,
                textTransform: 'uppercase', cursor: answer ? 'default' : 'pointer',
                transition: 'all 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              }}
            >
              {ch}
              {answer && isTarget && <span style={{ fontSize: 14, display: 'block', marginTop: 2 }}>✓ Benar</span>}
              {answer && isWrong && <span style={{ fontSize: 14, display: 'block', marginTop: 2 }}>✗ Salah</span>}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {answer && (
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 16, fontWeight: 600, marginBottom: 14,
            color: answer === q.target ? '#15803d' : '#b91c1c'
          }}>
            {answer === q.target
              ? '🎉 Benar! Bagus sekali!'
              : `Ups, jawaban yang benar adalah "${q.target.toUpperCase()}"`}
          </div>
          <button
            onClick={next}
            style={{ padding: '12px 32px', borderRadius: 10, background: '#1d4ed8', border: 'none', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
          >
            Soal Berikutnya →
          </button>
        </div>
      )}
    </div>
  );
}
