export default function Header() {
  return (
    <header style={{
      textAlign: 'center',
      padding: '40px 20px 20px',
      position: 'relative',
      zIndex: 10,
    }}>
      <h1 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: '64px',
        fontWeight: 700,
        marginBottom: '16px',
        color: 'white',
        textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
      }}>
        <span style={{
          color: '#4ECDC4',
          textShadow: '0 0 20px rgba(78, 205, 196, 0.8), 0 0 40px rgba(78, 205, 196, 0.4)',
        }}>BEATBOX</span> BUILDER
      </h1>
      <p style={{
        fontSize: '20px',
        color: 'rgba(255, 255, 255, 0.8)',
        marginBottom: '40px',
      }}>
        Create music. No experience needed.
      </p>
    </header>
  );
}
