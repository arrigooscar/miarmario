export default function Toast({ message }) {
  const S = {
    dark: '#2C2419',
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 80,
        left: '50%',
        transform: 'translateX(-50%)',
        background: S.dark,
        color: '#F5EEE6',
        padding: '10px 22px',
        borderRadius: 100,
        fontSize: 13,
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        zIndex: 999,
        whiteSpace: 'nowrap',
        animation: 'fadeUp .2s ease',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {message}
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateX(-50%) translateY(8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`}</style>
    </div>
  );
}
