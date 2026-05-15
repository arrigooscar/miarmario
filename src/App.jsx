import { useState, useEffect, useCallback } from 'react';
import { supabase } from './lib/supabase';
import Auth from './components/Auth';
import MainApp from './components/MainApp';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(140deg,#F5EEE6 0%,#EDE4D8 55%,#E6D9C8 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'DM Sans', sans-serif",
      }}>
        <p style={{ fontSize: 14, color: '#9A8F85' }}>Cargando…</p>
      </div>
    );
  }

  return session ? <MainApp session={session} /> : <Auth />;
}
