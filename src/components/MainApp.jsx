import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import SearchView from './views/SearchView';
import AddView from './views/AddView';
import ArmarioView from './views/ArmarioView';
import InventoryView from './views/InventoryView';
import InspirationView from './views/InspirationView';
import SmartBuyView from './views/SmartBuyView';
import Toast from './Toast';

const S = {
  card: 'rgba(255,255,255,0.60)',
  border: '#DDD5CC',
  text: '#2C2419',
  muted: '#9A8F85',
  light: '#B0A89E',
  accent: '#8B6B4A',
  dark: '#2C2419',
};

export default function MainApp({ session }) {
  const [view, setView] = useState('search');
  const [combos, setCombos] = useState([]);
  const [items, setItems] = useState([]);
  const [insps, setInsps] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [combosRes, itemsRes, inspsRes] = await Promise.all([
        supabase.from('outfits').select('*').eq('user_id', session.user.id),
        supabase.from('inventory').select('*').eq('user_id', session.user.id),
        supabase.from('inspirations').select('*').eq('user_id', session.user.id),
      ]);

      if (combosRes.data) setCombos(combosRes.data);
      if (itemsRes.data) setItems(itemsRes.data);
      if (inspsRes.data) setInsps(inspsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      showToast('Error cargando datos');
    } finally {
      setLoading(false);
    }
  }, [session.user.id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  const nav = [
    { id: 'search', icon: '⟡', label: 'Buscar' },
    { id: 'add', icon: '+', label: 'Añadir' },
    { id: 'all', icon: '◫', label: 'Armario' },
    { id: 'inv', icon: '▣', label: 'Inventario' },
    { id: 'insp', icon: '✦', label: 'Inspirar' },
    { id: 'buy', icon: '🛍', label: 'Comprar' },
  ];

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(140deg,#F5EEE6 0%,#EDE4D8 55%,#E6D9C8 100%)',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: `calc(env(safe-area-inset-top, 0px) + 18px) 20px 12px`,
          background: 'linear-gradient(180deg,rgba(245,238,230,0.95) 0%,transparent 100%)',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 30,
                fontWeight: 400,
                color: S.text,
                margin: 0,
                lineHeight: 1,
              }}
            >
              <em style={{ fontStyle: 'italic', color: S.accent }}>Mi</em> armario
            </h1>
            <p
              style={{
                fontSize: 9,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: S.light,
                marginTop: 3,
                margin: '3px 0 0',
              }}
            >
              {combos.length} outfits · {items.length} prendas · {insps.length} inspiraciones
            </p>
          </div>
          <button
            onClick={handleLogout}
            title="Cerrar sesión"
            style={{
              background: 'none',
              border: `1px solid ${S.border}`,
              borderRadius: 8,
              padding: '6px 10px',
              fontSize: 12,
              color: S.light,
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: '0.06em',
            }}
          >
            Salir
          </button>
        </div>
      </div>

      {/* Nav */}
      <div style={{ padding: '0 12px 10px', flexShrink: 0 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 3,
            background: 'rgba(255,255,255,0.42)',
            borderRadius: 14,
            padding: 3,
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.6)',
          }}
        >
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => setView(n.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                padding: '7px 1px',
                border: 'none',
                borderRadius: 10,
                background:
                  view === n.id ? 'rgba(255,255,255,0.92)' : 'transparent',
                color: view === n.id ? S.text : S.light,
                fontSize: 7.5,
                fontWeight: view === n.id ? 500 : 400,
                cursor: 'pointer',
                transition: 'all .2s',
                letterSpacing: '0.02em',
                boxShadow:
                  view === n.id
                    ? '0 2px 8px rgba(60,40,20,0.09)'
                    : 'none',
              }}
            >
              <span style={{ fontSize: 15 }}>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '0 20px',
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 20px)',
        }}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ fontSize: 14, color: S.muted }}>Cargando…</p>
          </div>
        ) : (
          <>
            {view === 'search' && <SearchView combos={combos} />}
            {view === 'add' && (
              <AddView
                combos={combos}
                setCombos={setCombos}
                items={items}
                showToast={showToast}
                session={session}
              />
            )}
            {view === 'all' && (
              <ArmarioView
                combos={combos}
                setCombos={setCombos}
                items={items}
                showToast={showToast}
                session={session}
              />
            )}
            {view === 'inv' && (
              <InventoryView
                items={items}
                setItems={setItems}
                combos={combos}
                showToast={showToast}
                session={session}
              />
            )}
            {view === 'insp' && (
              <InspirationView
                insps={insps}
                setInsps={setInsps}
                items={items}
                showToast={showToast}
                session={session}
              />
            )}
            {view === 'buy' && (
              <SmartBuyView
                items={items}
                setItems={setItems}
                combos={combos}
                showToast={showToast}
                session={session}
              />
            )}
          </>
        )}
      </div>

      {toast && <Toast message={toast} />}
    </div>
  );
}
