import React, { useState } from 'react';

export default function Account({ user, setUser }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', email:'', nim:'', password:'' });
  const [msg, setMsg] = useState(null);

  const update = (field, val) => setForm(f => ({ ...f, [field]: val }));

  const submit = () => {
    setMsg(null);
    if (mode === 'register') {
      if (!form.name.trim() || !form.email.trim() || !form.nim.trim()) {
        setMsg({ type:'error', text:'Lengkapi semua field yang wajib diisi.' });
        return;
      }
      const newUser = { name: form.name, email: form.email, nim: form.nim };
      setUser(newUser);
      localStorage.setItem('bkkn_user', JSON.stringify(newUser));
      setMsg({ type:'success', text:`Akun berhasil dibuat! Selamat datang, ${form.name} 🎉` });
    } else {
      const saved = localStorage.getItem('bkkn_user');
      if (saved) {
        const u = JSON.parse(saved);
        setUser(u);
        setMsg({ type:'success', text:`Selamat datang kembali, ${u.name}! 👋` });
      } else {
        setMsg({ type:'error', text:'Akun tidak ditemukan. Silakan daftar terlebih dahulu.' });
      }
    }
  };

  const logout = () => {
    setUser(null);
    setMsg({ type:'success', text:'Berhasil logout.' });
  };

  if (user) {
    return (
      <div style={{ maxWidth: 460, margin: '0 auto', padding: '24px 16px' }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20, color: '#1e293b' }}>Akun Saya</h2>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '24px', marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, color: '#1d4ed8' }}>
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#1e293b' }}>{user.name}</div>
              <div style={{ fontSize: 13, color: '#64748b' }}>{user.email}</div>
              <div style={{ fontSize: 13, color: '#94a3b8' }}>NIM: {user.nim}</div>
            </div>
          </div>
          <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 8, padding: '10px 14px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: '#15803d', fontWeight: 500 }}>✓ Kamu sudah login. Progres belajarmu tersimpan secara lokal.</div>
          </div>
          <button
            onClick={logout}
            style={{ padding: '10px 20px', borderRadius: 8, border: '2px solid #fca5a5', background: '#fef2f2', color: '#b91c1c', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}
          >
            Logout
          </button>
        </div>
        {msg && (
          <div style={{ background: msg.type === 'error' ? '#fef2f2' : '#f0fdf4', border: `1px solid ${msg.type === 'error' ? '#fca5a5' : '#86efac'}`, borderRadius: 8, padding: '10px 14px', fontSize: 13, color: msg.type === 'error' ? '#b91c1c' : '#15803d' }}>
            {msg.text}
          </div>
        )}
      </div>
    );
  }

  const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: 10, border: '2px solid #e2e8f0',
    fontSize: 14, color: '#1e293b', background: '#f8fafc', outline: 'none', marginBottom: 12,
    boxSizing: 'border-box',
  };

  return (
    <div style={{ maxWidth: 440, margin: '0 auto', padding: '24px 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, color: '#1e293b' }}>
        {mode === 'login' ? 'Masuk ke Akun' : 'Daftar Akun Baru'}
      </h2>
      <p style={{ color: '#64748b', fontSize: 13, marginBottom: 20 }}>
        {mode === 'login' ? 'Masuk untuk menyimpan dan melanjutkan progres belajarmu.' : 'Buat akun untuk mulai belajar dan menyimpan progres.'}
      </p>

      {/* Tab */}
      <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: 10, padding: 4, marginBottom: 20 }}>
        {['login','register'].map(m => (
          <button
            key={m}
            onClick={() => { setMode(m); setMsg(null); }}
            style={{
              flex: 1, padding: '8px', borderRadius: 8, border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all 0.15s',
              background: mode === m ? '#fff' : 'transparent',
              color: mode === m ? '#1d4ed8' : '#64748b',
              boxShadow: mode === m ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            }}
          >
            {m === 'login' ? 'Masuk' : 'Daftar'}
          </button>
        ))}
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        {mode === 'register' && (
          <>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Nama Lengkap *</label>
            <input style={inputStyle} value={form.name} onChange={e => update('name', e.target.value)} placeholder="Nama Lengkap Mahasiswa" />
            <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>NIM *</label>
            <input style={inputStyle} value={form.nim} onChange={e => update('nim', e.target.value)} placeholder="Nomor Induk Mahasiswa" />
          </>
        )}
        <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Email {mode === 'register' ? '*' : ''}</label>
        <input style={inputStyle} type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="nama@universitas.ac.id" />
        <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Kata Sandi</label>
        <input style={{ ...inputStyle, marginBottom: 0 }} type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Minimal 6 karakter" />

        {msg && (
          <div style={{
            marginTop: 12, padding: '10px 14px', borderRadius: 8, fontSize: 13,
            background: msg.type === 'error' ? '#fef2f2' : '#f0fdf4',
            color: msg.type === 'error' ? '#b91c1c' : '#15803d',
            border: `1px solid ${msg.type === 'error' ? '#fca5a5' : '#86efac'}`,
          }}>
            {msg.text}
          </div>
        )}

        <button
          onClick={submit}
          style={{ width: '100%', padding: '12px', borderRadius: 10, background: '#1d4ed8', border: 'none', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginTop: 16 }}
        >
          {mode === 'login' ? 'Masuk' : 'Buat Akun'}
        </button>
      </div>
    </div>
  );
}
