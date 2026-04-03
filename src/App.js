import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState('');
  const [activeTab, setActiveTab] = useState('MANAGEMENT');

  const handlePass = (e) => {
    const val = e.target.value;
    setPass(val);
    if (val === '113397') setAuth(true);
  };

  if (!auth) {
    return (
      <div className="lock-screen">
        <h1 style={{ fontSize: '3.5rem', marginBottom: '0', letterSpacing: '2px' }}>HI BOSS,</h1>
        <div style={{ width: '60px', height: '4px', background: '#4285F4', margin: '20px 0' }}></div>
        <p style={{ opacity: 0.8, letterSpacing: '1px', fontSize: '0.9rem' }}>PLEASE ENTER YOUR PASSCODE</p>
        <input 
          type="password" 
          className="passcode-input" 
          value={pass} 
          onChange={handlePass} 
          placeholder="••••••"
          autoFocus 
        />
      </div>
    );
  }

  return (
    <div className="main-layout">
      <nav className="sidebar">
        <div style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '900', letterSpacing: '2px' }}>
          <span style={{ color: '#4285F4' }}>MYPRO</span>MNGR
        </div>
        {['MANAGEMENT', 'FINANCE', 'KNOWLEDGE', 'PROJECTS'].map(item => (
          <button 
            key={item}
            className={`nav-item ${activeTab === item ? 'active' : ''}`}
            onClick={() => setActiveTab(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <main className="content-area">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, letterSpacing: '4px', fontSize: '1.8rem' }}>{activeTab}</h1>
          <div style={{ opacity: 0.6, fontWeight: 'bold' }}>FRIDAY, 03 APRIL 2026</div>
        </header>

        {activeTab === 'MANAGEMENT' && (
          <section>
            <div className="stats-grid">
              <div className="stat-card">
                <h3 style={{ color: '#4285F4', marginTop: 0 }}>CALENDAR</h3>
                <p style={{ opacity: 0.6, fontSize: '0.8rem' }}>No upcoming events for today.</p>
              </div>
              <div className="stat-card">
                <h3 style={{ color: '#4285F4', marginTop: 0 }}>TASKS</h3>
                <p style={{ opacity: 0.6, fontSize: '0.8rem' }}>You have 0 pending tasks.</p>
              </div>
              <div className="stat-card">
                <h3 style={{ color: '#4285F4', marginTop: 0 }}>TODAY'S TASK</h3>
                <p style={{ opacity: 0.6, fontSize: '0.8rem' }}>System initialization complete.</p>
              </div>
            </div>

            <div className="action-bar">
              <button className="btn-pro" style={{ background: '#34A853', color: 'white' }}>ADD</button>
              <button className="btn-pro" style={{ background: '#FBBC05', color: 'black' }}>EDIT</button>
              <button className="btn-pro" style={{ background: '#EA4335', color: 'white' }}>DELETE</button>
              <button className="btn-pro" style={{ background: '#4285F4', color: 'white' }}>REPLACE</button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;
