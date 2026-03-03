import React from 'react';
import { useNavigate } from 'react-router-dom';

const Error: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.errorPage}>
      <div style={styles.container}>
        <div style={styles.errorCode}>404</div>
        <div style={styles.divider}></div>
        
        <h1 style={styles.title}>Yo'ldan adashtingiz!</h1>
        <p style={styles.message}>
          Siz qidirayotgan sahifa mavjud emas yoki vaqtincha to'xtatilgan. 
          Xavotir olmang, asosiy yo'lga qaytishingizga yordam beramiz.
        </p>

        <div style={styles.buttonGroup}>
          <button onClick={() => navigate('/')} style={styles.homeBtn}>
            Asosiy sahifaga qaytish
          </button>
          <button onClick={() => navigate(-1)} style={styles.backBtn}>
            Orqaga
          </button>
        </div>
      </div>

      <div style={styles.glow}></div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  errorPage: {
    height: '100vh',
    background: '#0a0a0a',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#fff',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: 'system-ui, sans-serif',
  },
  container: {
    zIndex: 2,
    padding: '20px',
    maxWidth: '500px',
  },
  errorCode: {
    fontSize: '120px',
    fontWeight: '900',
    color: 'rgba(52, 152, 219, 0.2)',
    lineHeight: '1',
    marginBottom: '-20px',
    letterSpacing: '10px',
  },
  divider: {
    width: '60px',
    height: '4px',
    background: '#3498db',
    margin: '0 auto 30px',
    borderRadius: '2px',
  },
  title: {
    fontSize: '32px',
    fontWeight: '800',
    marginBottom: '15px',
    letterSpacing: '1px',
  },
  message: {
    fontSize: '16px',
    color: '#888',
    lineHeight: '1.6',
    marginBottom: '40px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
  },
  homeBtn: {
    padding: '15px 30px',
    background: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s',
    fontSize: '15px',
  },
  backBtn: {
    padding: '15px 30px',
    background: 'transparent',
    color: '#fff',
    border: '1px solid #333',
    borderRadius: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s',
    fontSize: '15px',
  },
  glow: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    background: 'rgba(52, 152, 219, 0.1)',
    filter: 'blur(100px)',
    borderRadius: '50%',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 1,
  }
};

export default Error;
