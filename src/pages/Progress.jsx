import React from 'react';

const MODULES = [
  { id:'alphabet', label:'Alfabet Braille', max:52,  icon:'🔤', color:'#1d4ed8' },
  { id:'numbers',  label:'Angka Braille',   max:20,  icon:'🔢', color:'#0f766e' },
  { id:'simulator',label:'Simulator',       max:50,  icon:'✋', color:'#b91c1c' },
  { id:'quiz',     label:'Kuis Huruf',      max:100, icon:'❓', color:'#7c3aed' },
  { id:'textquiz', label:'Kuis Teks',       max:80,  icon:'📝', color:'#b45309' },
  { id:'teaching', label:'Cara Mengajar',   max:18,  icon:'🎓', color:'#0369a1' },
];
const MAX_TOTAL = MODULES.reduce((a, m) => a + m.max, 0);

const BADGES = [
  { label:'Pemula',      desc:'≥ 10 poin',     earned: (t) => t >= 10,  icon:'🌱' },
  { label:'Pelajar',     desc:'≥ 50 poin',     earned: (t) => t >= 50,  icon:'📖' },
  { label:'Mahir',       desc:'≥ 150 poin',    earned: (t) => t >= 150, icon:'⭐' },
  { label:'Ahli Braille',desc:'Semua modul',   earned: (t, p) => MODULES.every(m => (p[m.id]||0) > 0), icon:'🏆' },
];

export default function Progress({ progress, user }) {
  const total = Object.values(progress).reduce((a, b) => a + b, 0);
  const pct = Math.min(100, Math.round((total / MAX_TOTAL) * 100));

  const downloadReport = () => {
    const lines = [
      '╔══════════════════════════════════════════╗',
      '║     LAPORAN PROGRES BELAJAR BRAILLE      ║',
      '║           PROGRAM KKN 2024/2025          ║',
      '╚══════════════════════════════════════════╝',
      '',
      `Nama     : ${user?.name || 'Mahasiswa KKN'}`,
      `NIM      : ${user?.nim  || '-'}`,
      `Email    : ${user?.email|| '-'}`,
      `Tanggal  : ${new Date().toLocaleDateString('id-ID', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}`,
      '',
      '──────────────────────────────────────────',
      'RINGKASAN PROGRES',
      '──────────────────────────────────────────',
      `Total Poin   : ${total} / ${MAX_TOTAL}`,
      `Persentase   : ${pct}%`,
      `Status       : ${pct >= 80 ? 'SANGAT BAIK ✓' : pct >= 50 ? 'CUKUP BAIK' : 'PERLU DITINGKATKAN'}`,
      '',
      '──────────────────────────────────────────',
      'DETAIL PER MODUL',
      '──────────────────────────────────────────',
      ...MODULES.map(m => {
        const pts = progress[m.id] || 0;
        const p = Math.min(100, Math.round((pts / m.max) * 100));
        return `${(m.icon + ' ' + m.label).padEnd(28)}: ${String(pts).padStart(3)}/${m.max} poin  (${p}%)`;
      }),
      '',
      '──────────────────────────────────────────',
      'LENCANA DIRAIH',
      '──────────────────────────────────────────',
      ...BADGES.filter(b => b.earned(total, progress)).map(b => `${b.icon} ${b.label}`),
      '',
      '══════════════════════════════════════════',
      'BrailleKKN — Platform Pembelajaran Braille',
      'untuk Pembekalan Mahasiswa KKN',
      '══════════════════════════════════════════',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `laporan-braille-kkn-${user?.nim || 'mahasiswa'}.txt`;
    a.click();
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Progres Belajar</h2>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>Pantau perkembangan belajar braille kamu.</p>

      {/* Summary card */}
      <div style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)', borderRadius: 18, padding: '24px', color: '#fff', marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 12, color: '#bfdbfe', marginBottom: 4 }}>Total Poin</div>
            <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1, color: '#fff' }}>{total}</div>
            <div style={{ fontSize: 12, color: '#93c5fd', marginTop: 4 }}>dari {MAX_TOTAL} poin maksimum</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#fff' }}>{pct}%</div>
            <div style={{ fontSize: 12, color: '#bfdbfe' }}>selesai</div>
          </div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 6, height: 10 }}>
          <div style={{ width: `${pct}%`, height: '100%', background: '#fff', borderRadius: 6, transition: 'width 0.5s' }} />
        </div>
      </div>

      {/* Per modul */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {MODULES.map(m => {
          const pts = progress[m.id] || 0;
          const p = Math.min(100, Math.round((pts / m.max) * 100));
          return (
            <div key={m.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '14px 16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{m.icon}</span>
                  <span style={{ fontWeight: 600, fontSize: 14, color: '#1e293b' }}>{m.label}</span>
                </div>
                <span style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>{pts}/{m.max}</span>
              </div>
              <div style={{ background: '#f1f5f9', borderRadius: 4, height: 8 }}>
                <div style={{ width: `${p}%`, height: '100%', background: m.color, borderRadius: 4, transition: 'width 0.4s' }} />
              </div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4 }}>{p}% selesai</div>
            </div>
          );
        })}
      </div>

      {/* Badges */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '18px', marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14, color: '#1e293b' }}>Lencana Pencapaian</div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {BADGES.map(b => {
            const has = b.earned(total, progress);
            return (
              <div key={b.label} style={{
                textAlign: 'center', padding: '12px 14px', borderRadius: 12, minWidth: 80,
                background: has ? '#fefce8' : '#f8fafc',
                border: `2px solid ${has ? '#eab308' : '#e2e8f0'}`,
                opacity: has ? 1 : 0.45, transition: 'all 0.2s',
              }}>
                <div style={{ fontSize: 28 }}>{b.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: has ? '#854d0e' : '#94a3b8', marginTop: 4 }}>{b.label}</div>
                <div style={{ fontSize: 10, color: '#94a3b8' }}>{b.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Download */}
      <button
        onClick={downloadReport}
        style={{ width: '100%', padding: '14px', borderRadius: 12, background: '#1d4ed8', border: 'none', color: '#fff', fontWeight: 700, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}
      >
        ⬇ Unduh Laporan Progres (.txt)
      </button>
    </div>
  );
}
