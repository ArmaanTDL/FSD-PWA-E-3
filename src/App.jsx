import { useState, useEffect } from 'react'

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
)

function App() {
  const [data, setData] = useState(null)
  const [online, setOnline] = useState(navigator.onLine)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API fetch with delay for effect
    setLoading(true)
    fetch('/api/data')
      .then(res => res.json())
      .then(d => {
        setData(d)
        setLoading(false)
      })
      .catch(() => {
        setData('Offline - Cache Recovery Active')
        setLoading(false)
      })

    const handleOnline = () => setOnline(true)
    const handleOffline = () => setOnline(false)
    
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '4.5rem', marginBottom: '0rem', fontWeight: '800' }}>
          PWA-EXP-2026
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', letterSpacing: '0.2em', fontWeight: 'bold' }}>
          LAB EXPERIMENT #03
        </p>
      </header>

      <main className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '2.5rem' }}>
          <div className="status-pill">
            <span className={`status-dot ${online ? 'online-dot' : 'offline-dot'}`}></span>
            {online ? 'SYSTEM ONLINE' : 'NODE OFFLINE'}
          </div>
        </div>

        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Data Stream</h2>
          <div style={{ 
            background: 'rgba(0,0,0,0.2)', 
            padding: '1.5rem', 
            borderRadius: '16px', 
            border: '1px solid var(--glass-border)',
            fontFamily: 'monospace',
            minHeight: '60px',
            display: 'flex',
            alignItems: 'center'
          }}>
            {loading ? (
              <span className="gradient-text" style={{ fontWeight: 'bold' }}>ACCESSING CACHE...</span>
            ) : (
              <span style={{ color: online ? '#10b981' : '#f43f5e' }}>{data || 'No Response Received'}</span>
            )}
          </div>
        </section>

        <section>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: '600' }}>Protocol Verification</h3>
          <ul className="checklist">
            <li>
              <CheckIcon />
              <span>Identity Manifest Integration</span>
            </li>
            <li>
              <CheckIcon />
              <span>Service Worker Handshake</span>
            </li>
            <li>
              <CheckIcon />
              <span>Asset Vault (Offline Cache)</span>
            </li>
            <li>
              <CheckIcon />
              <span>Dynamic Routing Hijacking</span>
            </li>
          </ul>
        </section>

        <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
          <button style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            padding: '0.75rem 2rem', 
            borderRadius: '12px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 12px var(--primary-glow)'
          }}
          onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={e => e.target.style.transform = 'scale(1)'}
          onClick={() => window.location.reload()}
          >
            Re-Synchronize
          </button>
        </div>
      </main>

      <footer style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        &copy; 2026 Antigravity Research Division. All rights reserved.
      </footer>
    </div>
  )
}

export default App