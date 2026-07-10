import React from 'react';
import BrailleCell from '../BrailleCell';
import { BRAILLE_ALPHABET } from '../data';

const MODULES = [
  { id:'alphabet', icon:'🔤', title:'Alfabet Braille',      desc:'Pelajari 26 huruf A–Z beserta pola titiknya',           color:'#1d4ed8' },
  { id:'numbers',  icon:'🔢', title:'Angka Braille',         desc:'Kenali representasi angka 0–9 dalam braille',          color:'#0f766e' },
  { id:'simulator',icon:'✋', title:'Simulator Interaktif',  desc:'Klik titik dan temukan karakter yang terbentuk',        color:'#b91c1c' },
  { id:'quiz',     icon:'❓', title:'Kuis Identifikasi',     desc:'Uji kemampuan mengenali pola braille secara acak',      color:'#7c3aed' },
  { id:'textquiz', icon:'📝', title:'Transliterasi Teks',    desc:'Konversi teks biasa ke tampilan braille visual',        color:'#b45309' },
  { id:'progress', icon:'📊', title:'Progres Belajar',       desc:'Pantau perkembangan dan unduh laporan PDF',             color:'#0369a1' },
  { id:'kknguide', icon:'📚', title:'Panduan KKN',           desc:'Panduan khusus kegiatan KKN braille di lapangan',       color:'#0f766e' },
  { id:'teaching', icon:'🎓', title:'Cara Mengajar',         desc:'Teknik mengajarkan braille kepada tunanetra',           color:'#1d4ed8' },
];

export default function Home({ setPage, progress }) {
  const totalScore = Object.values(progress).reduce((a, b) => a + b, 0);
  const doneModules = Object.values(progress).filter(v => v > 0).length;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px' }}>
      {/* Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)',
        borderRadius: 20, padding: '40px 24px', marginBottom: 28, textAlign: 'center', color: '#fff'
      }}>
        <div style={{ fontSize: 48, letterSpacing: 8, fontWeight: 700, marginBottom: 8 }}>⠃ ⠗ ⠇</div>
        <h1 style={{ fontSize: 30, fontWeight: 800, margin: '0 0 8px', color: '#fff' }}>BrailleKKN</h1>
        <p style={{ color: '#bfdbfe', fontSize: 15, margin: '0 0 24px', lineHeight: 1.6 }}>
          Platform Pembelajaran Huruf Braille<br />untuk Pembekalan Mahasiswa KKN
        </p>
        <div style={{ display: 'inline-flex', gap: 32, background: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: '14px 28px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>{totalScore}</div>
            <div style={{ fontSize: 11, color: '#bfdbfe' }}>Total Poin</div>
          </div>
          <div style={{ width: 1, background: 'rgba(255,255,255,0.3)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>{doneModules}</div>
            <div style={{ fontSize: 11, color: '#bfdbfe' }}>Modul Aktif</div>
          </div>
        </div>
      </div>

      {/* Preview Braille A–F */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e2e8f0', padding: '20px 24px', marginBottom: 28, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
          Pratinjau Braille — Huruf A sampai F
        </div>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          {['a','b','c','d','e','f'].map(ch => (
            <div key={ch} style={{ textAlign: 'center' }}>
              <BrailleCell dots={BRAILLE_ALPHABET[ch]} size="md" />
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 6, color: '#1d4ed8', textTransform: 'uppercase' }}>{ch}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Module Cards */}
      <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>Modul Pembelajaran</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 14 }}>
        {MODULES.map(m => (
          <button
            key={m.id}
            onClick={() => setPage(m.id)}
            style={{
              background: '#fff', border: '1px solid #e2e8f0', borderTop: `4px solid ${m.color}`,
              borderRadius: 14, padding: '18px 16px', textAlign: 'left', cursor: 'pointer',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{ fontSize: 30, marginBottom: 10 }}>{m.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#1e293b', marginBottom: 6 }}>{m.title}</div>
            <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.5 }}>{m.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
