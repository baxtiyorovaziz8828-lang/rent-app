import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Error from './pages/Error';


const App: React.FC = () => {
  return (
    <Router>
      <header style={styles.header}>
        <nav style={styles.navbar}>
          <Link to="/" style={styles.logoWrapper}>
            <div style={styles.logoIcon}>
              <div style={styles.carRoof}></div>
              <div style={styles.carWindow}></div>
              <div style={styles.carWheelLeft}></div>
              <div style={styles.carWheelRight}></div>
            </div>
            <span style={styles.logoText}>
              LUXE<span style={{ color: '#3498db' }}>DRIVE</span>
            </span>
          </Link>

          <div style={styles.navLinks}>
            <Link to="/" className="nav-item" style={styles.navLink}>Asosiy</Link>
            <Link to="/admin" className="admin-pill" style={styles.adminPill}>
              <span className="pulse-dot" style={styles.statusDot}></span>
              Admin Panel
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </main>

      <style>{`
        .nav-item { 
          transition: 0.3s; 
          position: relative; 
          text-decoration: none;
        }
        .nav-item:hover { 
          color: #3498db !important; 
        }
        .nav-item::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -5px;
          left: 0;
          background: #3498db;
          transition: 0.3s;
        }
        .nav-item:hover::after { 
          width: 100%; 
        }
        
        .admin-pill {
          transition: 0.3s;
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .admin-pill:hover {
          transform: translateY(-2px);
          background: #222 !important;
          border-color: #3498db;
          box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
        }

        .pulse-dot {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(46, 204, 113, 0); }
          100% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
        }
      `}</style>
    </Router>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 5000,
    background: 'rgba(10, 10, 10, 0.85)',
    backdropFilter: 'blur(15px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  navbar: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 25px',
  },
  logoWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    textDecoration: 'none',
  },
  logoIcon: {
    width: '38px',
    height: '18px',
    background: '#3498db',
    borderRadius: '4px 12px 4px 4px',
    position: 'relative',
    marginTop: '8px',
  },
  carRoof: {
    position: 'absolute',
    top: '-8px',
    left: '8px',
    width: '18px',
    height: '10px',
    background: '#3498db',
    borderRadius: '6px 6px 0 0',
  },
  carWindow: {
    position: 'absolute',
    top: '-5px',
    left: '11px',
    width: '12px',
    height: '5px',
    background: '#0a0a0a',
    borderRadius: '3px 3px 0 0',
  },
  carWheelLeft: {
    position: 'absolute',
    bottom: '-4px',
    left: '6px',
    width: '8px',
    height: '8px',
    background: '#fff',
    borderRadius: '50%',
    border: '2px solid #0a0a0a',
  },
  carWheelRight: {
    position: 'absolute',
    bottom: '-4px',
    right: '6px',
    width: '8px',
    height: '8px',
    background: '#fff',
    borderRadius: '50%',
    border: '2px solid #0a0a0a',
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '900',
    color: '#fff',
    letterSpacing: '1.5px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '35px',
  },
  navLink: {
    color: '#e0e0e0',
    fontSize: '15px',
    fontWeight: '500',
  },
  adminPill: {
    background: '#111',
    padding: '8px 22px',
    borderRadius: '50px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '600',
    border: '1px solid #333',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    background: '#2ecc71',
    borderRadius: '50%',
  }
};

export default App;