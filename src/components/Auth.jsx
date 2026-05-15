import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('signin'); // signin | signup

  async function handleSignIn() {
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
  }

  async function handleSignUp() {
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setError(error.message);
    else setError('Revisa tu email para confirmar la cuenta.');
    setLoading(false);
  }

  const S = {
    text: '#2C2419',
    light: '#B0A89E',
    muted: '#9A8F85',
    accent: '#8B6B4A',
    dark: '#2C2419',
    border: '#DDD5CC',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(140deg,#F5EEE6 0%,#EDE4D8 55%,#E6D9C8 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 44,
          fontWeight: 400,
          color: S.text,
          margin: 0,
          lineHeight: 1,
        }}>
          <em style={{ fontStyle: 'italic', color: S.accent }}>Mi</em> armario
        </h1>
        <p style={{
          fontSize: 10,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: S.light,
          marginTop: 6,
        }}>
          Asistente de moda personal
        </p>
      </div>

      <div style={{
        width: '100%',
        maxWidth: 400,
        background: 'rgba(255,255,255,0.72)',
        borderRadius: 20,
        padding: 28,
        border: `1px solid ${S.border}`,
        backdropFilter: 'blur(8px)',
      }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 22,
          fontWeight: 400,
          color: S.text,
          marginBottom: 8,
          margin: 0,
        }}>
          {mode === 'signin' ? 'Acceder' : 'Crear cuenta'}
        </h2>
        <p style={{ fontSize: 12, color: S.muted, lineHeight: 1.6, marginBottom: 20, margin: '8px 0 20px' }}>
          {mode === 'signin'
            ? 'Inicia sesión con tu email y contraseña.'
            : 'Crea una cuenta para empezar.'}
        </p>

        <div style={{ marginBottom: 14 }}>
          <p style={{
            fontSize: 10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: S.muted,
            marginBottom: 6,
            margin: '0 0 6px',
          }}>
            Email
          </p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            style={{
              width: '100%',
              border: `1px solid ${S.border}`,
              borderRadius: 10,
              padding: '11px 14px',
              fontSize: 13,
              background: 'rgba(255,255,255,0.8)',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <div style={{ marginBottom: 14 }}>
          <p style={{
            fontSize: 10,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: S.muted,
            marginBottom: 6,
            margin: '0 0 6px',
          }}>
            Contraseña
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (mode === 'signin' ? handleSignIn() : handleSignUp())}
            placeholder="••••••••"
            style={{
              width: '100%',
              border: `1px solid ${S.border}`,
              borderRadius: 10,
              padding: '11px 14px',
              fontSize: 13,
              background: 'rgba(255,255,255,0.8)',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        {error && (
          <p style={{
            fontSize: 11,
            color: error.includes('Revisa') ? S.accent : '#C0392B',
            marginBottom: 10,
            margin: '0 0 10px',
          }}>
            {error}
          </p>
        )}

        <button
          onClick={mode === 'signin' ? handleSignIn : handleSignUp}
          disabled={loading || !email.trim() || !password.trim()}
          style={{
            width: '100%',
            padding: 13,
            background:
              loading || !email.trim() || !password.trim() ? '#C5B9AE' : S.dark,
            color: '#F5EEE6',
            border: 'none',
            borderRadius: 11,
            fontSize: 12,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor:
              loading || !email.trim() || !password.trim()
                ? 'not-allowed'
                : 'pointer',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {loading ? 'Cargando…' : mode === 'signin' ? 'Acceder →' : 'Crear cuenta →'}
        </button>

        <button
          onClick={() => {
            setMode(mode === 'signin' ? 'signup' : 'signin');
            setError('');
          }}
          style={{
            width: '100%',
            marginTop: 12,
            padding: 11,
            border: `1px solid ${S.border}`,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.5)',
            fontSize: 11,
            color: S.muted,
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          {mode === 'signin' ? 'Crear cuenta' : 'Ya tengo cuenta'}
        </button>
      </div>
    </div>
  );
}
