import React, { useState, useCallback } from 'react';
import Home      from './pages/Home';
import Alphabet  from './pages/Alphabet';
import Numbers   from './pages/Numbers';
import Simulator from './pages/Simulator';
import Quiz      from './pages/Quiz';
import TextQuiz  from './pages/TextQuiz';
import Progress  from './pages/Progress';
import KKNGuide  from './pages/KKNGuide';
import Teaching  from './pages/Teaching';
import Account   from './pages/Account';

const NAV = [
  { id:'home',      label:'Beranda',   icon:'🏠' },
  { id:'alphabet',  label:'Alfabet',   icon:'🔤' },
  { id:'numbers',   label:'Angka',     icon:'🔢' },
  { id:'simulator', label:'Simulator', icon:'✋' },
  { id:'quiz',      label:'Kuis',      icon:'❓' },
  { id:'textquiz',  label:'Teks',      icon:'📝' },
  { id:'progress',  label:'Progres',   icon:'📊' },
  { id:'kknguide',  label:'KKN',       icon:'📚' },
  { id:'teaching',  label:'Mengajar',  icon:'🎓' },
  { id:'account',   label:'Akun',      icon:'👤' },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largFont, setLargFont] = useState(false);

  const [user, setUser] = useState(() => {
    try { const u = localStorage.getItem('bkkn_user'); return u ? JSON.parse(u) : null; }
    catch { return null; }
  });

  const [progress, setProgress] = useState(() => {
    try { const p = localStorage.getItem('bkkn_prog'); return p ? JSON.parse(p) : {}; }
    catch { return {}; }
  });

  const addScore = useCallback((moduleId, pts) => {
    setProgress(prev => {
      const next = { ...prev, [moduleId]: (prev[moduleId] || 0) + pts };
      localStorage.setItem('bkkn_prog', JSON.stringify(next));
      return next;
    });
  }, []);

  const navTo = (id) => { setPage(id); setSidebarOpen(false); };

  const commonProps = { setPage: navTo, addScore, progress, user, setUser };

  const renderPage = () => {
    switch (page) {
      case 'home':      return <Home {...commonProps} />;
      case 'alphabet':  return <Alphabet {...commonProps} />;
      case 'numbers':   return <Numbers {...commonProps} />;
      case 'simulator': return <Simulator {...commonProps} />;
      case 'quiz':      return <Quiz {...commonProps} />;
      case 'textquiz':  return <TextQuiz {...commonProps} />;
      case 'progress':  return <Progress {...commonProps} />;
      case 'kknguide':  return <KKNGuide {...commonProps} />;
      case 'teaching':  return <Teaching {...commonProps} />;
      case 'account':   return <Account {...commonProps} />;
      default:          return <Home {...commonProps} />;
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', minHeight: '100vh',
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      fontSize: largFont ? 17 : 15,
      background: highContrast ? '#000' : '#f8f9fa',
      color: highContrast ? '#fff' : '#1a1a1a',
    }}>
      {/* ── Header ── */}
      <header style={{
        height: 56, background: '#0c3272', display: 'flex', alignItems: 'center',
        padding: '0 16px', gap: 12, position: 'sticky', top: 0, zIndex: 200,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      }}>
        {/* Hamburger */}
        <button
          onClick={() => setSidebarOpen(o => !o)}
          style={{ background: 'none', border: 'none', color: '#fff', fontSize: 22, padding: 4, cursor: 'pointer', lineHeight: 1 }}
          aria-label="Buka menu"
        >
          ☰
        </button>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }} onClick={() => navTo('home')}>
          <span style={{ fontSize: 22, letterSpacing: 2 }}>⠃⠗⠇</span>
          <span style={{ fontWeight: 800, fontSize: 17, color: '#fff' }}>BrailleKKN</span>
        </div>
        <div style={{ flex: 1 }} />
        {/* Accessibility */}
        {[
          { label:'HC', active: highContrast, toggle: () => setHighContrast(v => !v), title:'Mode Kontras Tinggi' },
          { label:'A+', active: largFont,     toggle: () => setLargFont(v => !v),     title:'Font Lebih Besar' },
        ].map(btn => (
          <button
            key={btn.label}
            onClick={btn.toggle}
            title={btn.title}
            style={{
              padding: '4px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.35)',
              background: btn.active ? 'rgba(255,255,255,0.25)' : 'transparent',
              color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}
          >
            {btn.label}
          </button>
        ))}
        {/* User avatar */}
        <button onClick={() => navTo('account')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#fff', padding: 4 }} title="Akun">
          {user ? (
            <span style={{ display: 'inline-flex', width: 30, height: 30, background: '#3b82f6', borderRadius: '50%', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#fff' }}>
              {user.name[0].toUpperCase()}
            </span>
          ) : '👤'}
        </button>
      </header>

      {/* ── Layout ── */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* Sidebar overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 150 }}
          />
        )}
        {/* Sidebar */}
        <nav style={{
          position: 'fixed', top: 56, left: 0, bottom: 0, width: 220, zIndex: 160,
          background: highContrast ? '#111' : '#fff',
          borderRight: '1px solid #e2e8f0',
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.25s ease',
          overflowY: 'auto',
          boxShadow: sidebarOpen ? '2px 0 16px rgba(0,0,0,0.12)' : 'none',
        }}>
          {user && (
            <div style={{ padding: '16px 16px 10px', borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>Login sebagai</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>{user.name}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>{user.nim}</div>
            </div>
          )}
          {NAV.map(item => (
            <button
              key={item.id}
              onClick={() => navTo(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, width: '100%',
                padding: '12px 18px', background: page === item.id ? '#eff6ff' : 'none',
                border: 'none', textAlign: 'left', cursor: 'pointer',
                color: page === item.id ? '#1d4ed8' : '#374151',
                fontWeight: page === item.id ? 700 : 400, fontSize: 14,
                borderLeft: page === item.id ? '3px solid #1d4ed8' : '3px solid transparent',
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Main content */}
        <main style={{
          flex: 1, overflowY: 'auto', minHeight: 'calc(100vh - 56px - 60px)',
          background: highContrast ? '#000' : '#f8f9fa',
        }}>
          {renderPage()}
        </main>
      </div>

      {/* ── Bottom Tab Bar ── */}
      <nav style={{
        height: 60, background: highContrast ? '#111' : '#fff',
        borderTop: '1px solid #e2e8f0', display: 'flex',
        position: 'sticky', bottom: 0, zIndex: 100,
        boxShadow: '0 -2px 8px rgba(0,0,0,0.06)',
      }}>
        {NAV.slice(0, 6).map(item => (
          <button
            key={item.id}
            onClick={() => navTo(item.id)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 2, border: 'none', cursor: 'pointer',
              background: page === item.id ? '#eff6ff' : 'none',
              color: page === item.id ? '#1d4ed8' : '#64748b',
              borderTop: page === item.id ? '2px solid #1d4ed8' : '2px solid transparent',
              transition: 'all 0.15s', padding: '6px 0',
            }}
          >
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ fontSize: 10, fontWeight: page === item.id ? 700 : 400 }}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
