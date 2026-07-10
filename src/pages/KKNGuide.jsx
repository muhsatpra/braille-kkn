import React, { useState } from 'react';

const SECTIONS = [
  {
    icon:'📋', title:'Pengenalan Braille dalam KKN',
    content:`Mahasiswa KKN yang bertugas di komunitas penyandang disabilitas netra perlu memahami sistem braille sebagai alat komunikasi dasar.

Braille adalah sistem membaca-menulis taktil yang ditemukan oleh Louis Braille pada 1824. Sistem ini memungkinkan tunanetra mengakses informasi tertulis secara mandiri menggunakan ujung jari mereka.

Di Indonesia, braille digunakan dalam pendidikan formal, bahan bacaan sehari-hari, hingga media informasi publik. Peran mahasiswa KKN sangat penting dalam memperluas akses literasi braille di daerah-daerah yang belum terjangkau.`
  },
  {
    icon:'🎒', title:'Persiapan Sebelum KKN',
    content:`① Pelajari 26 huruf dasar braille dengan aplikasi ini hingga hafal
② Kuasai angka 1–10 dan cara penulisannya
③ Latih kepekaan jari untuk membaca taktil (15 menit/hari)
④ Siapkan alat: reglet, stilus, kertas braille tebal
⑤ Hubungi yayasan tunanetra atau SLB-A setempat
⑥ Pelajari etika berkomunikasi dengan penyandang tunanetra
⑦ Siapkan rencana kegiatan dan target peserta`
  },
  {
    icon:'🏘', title:'Kegiatan di Lapangan',
    content:`• Kunjungan awal: identifikasi kebutuhan literasi di komunitas
• Workshop pengenalan braille untuk masyarakat umum
• Sesi membaca-menulis braille untuk tunanetra
• Pembuatan bahan ajar braille sederhana (papan nama, label)
• Sosialisasi pentingnya braille kepada keluarga penyandang tunanetra
• Pelatihan guru pendamping dan orang tua
• Pendampingan individu bagi tunanetra yang ingin belajar`
  },
  {
    icon:'🔧', title:'Alat dan Bahan',
    content:`REGLET & STILUS
Alat cetak braille manual yang terjangkau. Harga sekitar Rp 30.000–80.000. Cocok untuk kegiatan KKN karena portabel.

MESIN TIK BRAILLE (PERKINS)
Untuk produksi bahan braille lebih banyak dan cepat. Bisa dipinjam dari yayasan tunanetra setempat.

KERTAS BRAILLE
Lebih tebal dari kertas biasa (gramasi 120–160 gsm) agar titik tidak tembus. Bisa menggunakan kertas HVS 100 gsm jika terbatas.

BUKU PANDUAN
Kamus braille bahasa Indonesia bisa diunduh gratis dari Kemendikbud.

TEKNOLOGI DIGITAL
Aplikasi braille di smartphone, display braille portabel — untuk yang ingin belajar via teknologi.`
  },
  {
    icon:'💡', title:'Tips Sukses KKN Braille',
    content:`• Bangun kepercayaan lebih dulu sebelum mengajar
• Jangan tergesa-gesa — braille membutuhkan latihan berulang
• Libatkan tunanetra senior sebagai mentor/fasilitator
• Dokumentasikan setiap kegiatan (foto, video, absensi)
• Buat kelompok belajar kecil (3–5 orang) agar lebih efektif
• Beri apresiasi sekecil apapun pencapaian peserta
• Koordinasi dengan SLB-A atau yayasan tunanetra lokal
• Buat grup WhatsApp untuk monitoring setelah KKN selesai`
  },
  {
    icon:'📄', title:'Laporan dan Dokumentasi KKN',
    content:`JURNAL HARIAN
Catat tanggal, lokasi, jumlah peserta, materi yang diajarkan, dan catatan perkembangan individual.

FOTO & VIDEO
Dokumentasikan proses pembelajaran (dengan izin peserta). Foto before-after sangat kuat untuk laporan.

TESTIMONI
Kumpulkan testimoni dari peserta, keluarga, dan tokoh masyarakat tentang manfaat program.

LAPORAN AKHIR
Format: latar belakang → tujuan → pelaksanaan → hasil → hambatan → rekomendasi → lampiran.

TINDAK LANJUT
Rekomendasikan program berkelanjutan kepada desa/kelurahan agar tidak berhenti saat KKN selesai.`
  },
];

export default function KKNGuide() {
  const [open, setOpen] = useState(0);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>Panduan KKN Braille</h2>
      <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '12px 16px', marginBottom: 24 }}>
        <p style={{ margin: 0, fontSize: 13, color: '#1d4ed8', fontWeight: 500 }}>
          📌 Modul ini dirancang khusus untuk mahasiswa yang akan menjalankan KKN di komunitas penyandang disabilitas netra.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {SECTIONS.map((s, i) => (
          <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              style={{
                width: '100%', padding: '16px 18px', background: 'none', border: 'none',
                display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', textAlign: 'left',
                borderLeft: `4px solid #1d4ed8`,
              }}
            >
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <span style={{ fontWeight: 600, fontSize: 15, color: '#1e293b', flex: 1 }}>{s.title}</span>
              <span style={{ fontSize: 18, color: '#94a3b8', transition: 'transform 0.2s', transform: open === i ? 'rotate(180deg)' : 'rotate(0)' }}>▾</span>
            </button>
            {open === i && (
              <div style={{ padding: '0 18px 18px 18px', borderTop: '1px solid #f1f5f9' }}>
                <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.9, whiteSpace: 'pre-line', margin: '14px 0 0' }}>{s.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
