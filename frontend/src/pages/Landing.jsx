import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fff0f7 0%, #f3e8ff 50%, #fff0f7 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: -100, right: -100, width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(244,51,151,0.15) 0%, transparent 70%)',
        borderRadius: '50%'
      }} />
      <div style={{
        position: 'absolute', bottom: -150, left: -100, width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(123,47,247,0.12) 0%, transparent 70%)',
        borderRadius: '50%'
      }} />

      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 40 }}>
        <div style={{
          width: 64, height: 64,
          background: 'linear-gradient(135deg, var(--pink), var(--purple))',
          borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: 28, fontWeight: 800, fontFamily: 'Syne, sans-serif',
          boxShadow: '0 8px 32px rgba(244,51,151,0.3)'
        }}>S</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 42, fontWeight: 800, color: 'var(--pink)' }}>
          Shopora
        </h1>
      </div>

      <div style={{ textAlign: 'center', maxWidth: 560, padding: '0 24px', zIndex: 1 }}>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontSize: 48, fontWeight: 800,
          color: 'var(--dark)', lineHeight: 1.15, marginBottom: 20
        }}>
          <br />
          <span style={{ color: 'var(--pink)' }}>Social Commerce</span><br />
          Platform
        </h2>
        <p style={{ fontSize: 17, color: 'var(--gray)', lineHeight: 1.7, marginBottom: 36 }}>
          Empowering millions of entrepreneurs and shoppers. Sell, discover, and grow together on Shopora.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/register')}
            style={{ borderRadius: 12, padding: '14px 40px', fontSize: 16, boxShadow: '0 8px 24px rgba(244,51,151,0.3)' }}
          >
            Get Started →
          </button>
          <button
            className="btn btn-secondary btn-lg"
            onClick={() => navigate('/login')}
            style={{ borderRadius: 12, padding: '14px 40px', fontSize: 16 }}
          >
            Login
          </button>
        </div>

        {/* Feature chips */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 48, flexWrap: 'wrap' }}>
          {['🏪 10M+ Products', '🤝 Trusted Sellers', '🚀 Fast Delivery', '💰 Best Prices'].map(f => (
            <div key={f} style={{
              padding: '8px 16px', background: 'white', borderRadius: 30,
              fontSize: 13, fontWeight: 500, color: 'var(--dark)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
            }}>{f}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
