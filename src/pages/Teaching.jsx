import React, { useState } from 'react';

const STEPS = [
  {
    icon:'🤝', title:'Langkah 1 — Bangun Kepercayaan',
    desc:`Sebelum mulai mengajar, luangkan waktu untuk membangun hubungan emosional yang kuat dengan calon peserta.

• Perkenalkan diri dengan hangat dan tulus
• Jelaskan tujuan kamu datang — bukan menghakimi, tapi berbagi
• Tanyakan kabar dan dengarkan dengan sungguh-sungguh
• Jelaskan manfaat konkret belajar braille: bisa membaca sendiri, menulis surat, memberi label barang pribadi
• Jangan memposisikan diri sebagai "guru yang tahu segalanya"`,
    tip:'Kepercayaan adalah fondasi. Tanpa ini, proses belajar apapun akan berat. Satu minggu pertama sebaiknya untuk kenalan dan mendengarkan, bukan mengajar.',
  },
  {
    icon:'⬛', title:'Langkah 2 — Kenalkan Konsep Sel Braille',
    desc:`Jelaskan secara sederhana bahwa braille menggunakan "sel" berisi 6 posisi titik yang bisa aktif atau tidak.

• Gunakan benda fisik: 6 kancing baju, 6 manik-manik, atau paku di papan
• Tunjukkan posisi: 2 kolom, 3 baris, total 6 titik
• Biarkan siswa menyentuh dan meraba langsung
• Jelaskan: titik 1,2,3 di kiri; titik 4,5,6 di kanan
• Dari 6 titik ini, bisa dibuat 64 kombinasi berbeda`,
    tip:'JANGAN hanya tunjukkan gambar. Pengalaman taktil langsung adalah kunci. Buat model fisik dari bahan apapun yang ada.',
  },
  {
    icon:'🔤', title:'Langkah 3 — Mulai Huruf Paling Sederhana',
    desc:`Mulai dari yang paling mudah, bukan dari A (karena A hanya titik 1, bisa terasa terlalu sederhana untuk dihafal posisinya).

Urutan yang disarankan:
① A — hanya titik 1 (kiri atas)
② B — titik 1 dan 2 (kolom kiri, dua atas)
③ L — titik 1, 2, 3 (seluruh kolom kiri)
④ C, D, E — mulai kenalkan kolom kanan
⑤ Nama diri siswa — motivasi paling kuat!

Ulangi setiap huruf minimal 5 kali sebelum lanjut ke huruf berikutnya.`,
    tip:'Minta siswa membuat "peta jari" sendiri — menggambar posisi titik di atas kertas besar dan menghubungkannya dengan huruf. Ini memperkuat memori visual dan taktil sekaligus.',
  },
  {
    icon:'✍️', title:'Langkah 4 — Latihan Menulis dengan Reglet',
    desc:`Kenalkan alat tulis braille: reglet (penggaris berlubang) dan stilus (alat pencungkil titik).

Yang perlu dipahami siswa:
• Kertas dijepit di reglet
• Menulis dari KANAN ke KIRI (terbalik)
• Ketika dibalik untuk dibaca, urutan menjadi benar (kiri ke kanan)
• Tekan stilus pada lubang sesuai pola titik yang diinginkan

Latihan bertahap:
1. Buat titik satu-satu dulu
2. Buat huruf A, B, C
3. Tulis nama sendiri`,
    tip:'Rekomendasikan 15–30 menit latihan SETIAP HARI. Konsistensi jauh lebih penting dari durasi. Buat "PR harian" yang menyenangkan, bukan menakutkan.',
  },
  {
    icon:'👆', title:'Langkah 5 — Latihan Membaca Taktil',
    desc:`Membaca braille menggunakan ujung jari telunjuk, bukan seluruh telapak.

Teknik yang benar:
• Jari telunjuk KANAN untuk membaca titik demi titik
• Jari telunjuk KIRI mengikuti dan mencari awal baris berikutnya
• Gerak dari kiri ke kanan, lembut dan konsisten
• Tidak perlu menekan keras — cukup sentuhan ringan
• Kecepatan akan meningkat sendiri seiring latihan

Latihan awal:
1. Raba satu sel, identifikasi titik aktif
2. Raba kata sederhana 2–3 huruf
3. Baca nama sendiri yang sudah ditulis sebelumnya`,
    tip:'Jangan minta kecepatan di awal. Akurasi jauh lebih penting. Kecepatan akan datang sendiri setelah ratusan jam latihan — itu wajar dan normal.',
  },
  {
    icon:'🏆', title:'Langkah 6 — Evaluasi, Apresiasi, dan Tindak Lanjut',
    desc:`Evaluasi yang baik adalah yang memotivasi, bukan menakutkan.

Cara evaluasi:
• Tunjukkan pola braille, minta siswa sebutkan hurufnya
• Ucapkan huruf, minta siswa buat pola braille-nya
• Baca kata pendek bersama-sama
• Catat perkembangan di buku jurnal pribadi siswa

Apresiasi:
• Rayakan setiap pencapaian, sekecil apapun
• Buat "portofolio braille" dari hasil tulisan siswa
• Beri sertifikat pencapaian sederhana (cetak sendiri)

Tindak lanjut pasca KKN:
• Buat grup WA untuk monitoring dan motivasi
• Rekomendasikan program kepada pemerintah desa
• Hubungkan siswa dengan komunitas tunanetra yang lebih luas`,
    tip:'Sebelum KKN berakhir, pastikan ada satu orang lokal (guru, relawan, atau tunanetra senior) yang bisa melanjutkan program ini. Keberhasilan KKN bukan saat kamu ada, tapi saat kamu sudah pergi.',
  },
];

export default function Teaching({ addScore }) {
  const [step, setStep] = useState(0);

  const goTo = (i) => {
    setStep(i);
    addScore('teaching', 3);
  };

  return (
    <div style={{ maxWidth: 750, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Panduan Mengajarkan Braille</h2>
      <p style={{ color: '#64748b', marginBottom: 20, fontSize: 14 }}>
        Panduan 6 langkah untuk mahasiswa KKN dalam mengajarkan braille kepada penyandang tunanetra.
      </p>

      {/* Step indicator */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {STEPS.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              border: `2px solid ${i === step ? '#2563eb' : i < step ? '#93c5fd' : '#e2e8f0'}`,
              background: i === step ? '#1d4ed8' : i < step ? '#dbeafe' : '#f8fafc',
              color: i === step ? '#fff' : i < step ? '#1d4ed8' : '#94a3b8',
              fontWeight: 700, fontSize: 14, cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            {i + 1}
          </button>
        ))}
        <div style={{ alignSelf: 'center', fontSize: 13, color: '#64748b', marginLeft: 4 }}>
          {step + 1} dari {STEPS.length}
        </div>
      </div>

      {/* Content */}
      <div style={{ background: '#fff', border: '2px solid #bfdbfe', borderRadius: 16, padding: '24px', marginBottom: 16, boxShadow: '0 2px 8px rgba(29,78,216,0.08)' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>{STEPS[step].icon}</div>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1e293b', marginBottom: 14 }}>{STEPS[step].title}</h3>
        <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.9, whiteSpace: 'pre-line', marginBottom: 16 }}>{STEPS[step].desc}</p>
        <div style={{ background: '#fefce8', border: '1px solid #fde047', borderRadius: 10, padding: '12px 16px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#854d0e', marginBottom: 4 }}>💡 Tips Penting</div>
          <div style={{ fontSize: 13, color: '#713f12', lineHeight: 1.7 }}>{STEPS[step].tip}</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <button
          onClick={() => step > 0 && goTo(step - 1)}
          disabled={step === 0}
          style={{
            padding: '10px 22px', borderRadius: 10, border: '1px solid #e2e8f0',
            background: '#f8fafc', cursor: step === 0 ? 'not-allowed' : 'pointer',
            opacity: step === 0 ? 0.4 : 1, fontWeight: 500, fontSize: 14,
          }}
        >
          ← Sebelumnya
        </button>
        <button
          onClick={() => step < STEPS.length - 1 && goTo(step + 1)}
          disabled={step === STEPS.length - 1}
          style={{
            padding: '10px 22px', borderRadius: 10, background: '#1d4ed8', border: 'none',
            color: '#fff', fontWeight: 700, fontSize: 14, cursor: step === STEPS.length - 1 ? 'not-allowed' : 'pointer',
            opacity: step === STEPS.length - 1 ? 0.4 : 1,
          }}
        >
          Selanjutnya →
        </button>
      </div>
    </div>
  );
}
