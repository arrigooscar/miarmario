import { S, PRESETS } from '../constants';
import { useState } from 'react';

export function Swatch({ hex, size = 24, r = 6 }) {
  return (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: r,
        background: hex || '#E5DDD5',
        border: '1px solid rgba(0,0,0,0.09)',
        flexShrink: 0,
      }}
    />
  );
}

export function Spinner({ size = 22 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        border: '2.5px solid #DDD5CC',
        borderTopColor: S.accent,
        borderRadius: '50%',
        animation: 'spin .8s linear infinite',
        flexShrink: 0,
      }}
    />
  );
}

export function FieldLabel({ children }) {
  return (
    <p
      style={{
        fontSize: 10,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: S.muted,
        marginBottom: 7,
        margin: 0,
      }}
    >
      {children}
    </p>
  );
}

export function PrimaryBtn({ children, onClick, disabled, style = {} }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        padding: '12px 20px',
        background: disabled ? '#C5B9AE' : S.dark,
        color: '#F5EEE6',
        border: 'none',
        borderRadius: 11,
        fontSize: 12,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        fontFamily: "'DM Sans', sans-serif",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: S.card,
        border: `1px solid ${S.border}`,
        borderRadius: 16,
        padding: 18,
        backdropFilter: 'blur(6px)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Handle() {
  return (
    <div
      style={{
        width: 36,
        height: 4,
        background: S.border,
        borderRadius: 2,
        margin: '12px auto 0',
      }}
    />
  );
}

export function ModeToggle({ mode, setMode }) {
  return (
    <div
      style={{
        display: 'flex',
        background: 'rgba(255,255,255,0.4)',
        borderRadius: 10,
        padding: 3,
        marginBottom: 14,
      }}
    >
      {[
        { id: 'photo', label: '📷  Foto' },
        { id: 'text', label: '✍️  Texto' },
      ].map(({ id, label }) => (
        <button
          key={id}
          onClick={() => setMode(id)}
          style={{
            flex: 1,
            padding: '8px',
            border: 'none',
            borderRadius: 8,
            background: mode === id ? 'rgba(255,255,255,0.9)' : 'transparent',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            color: mode === id ? S.text : S.light,
            cursor: 'pointer',
            fontWeight: mode === id ? 500 : 400,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function PhotoZone({ onFile, preview, loading, label, sub, aspect = '3/4' }) {
  return (
    <div
      onClick={() => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
          if (e.target.files[0]) {
            onFile(e.target.files[0]);
          }
        };
        input.click();
      }}
      style={{
        border: preview ? 'none' : '1.5px dashed #C5B9AE',
        borderRadius: 14,
        overflow: 'hidden',
        cursor: 'pointer',
        background: preview ? 'transparent' : 'rgba(255,255,255,0.4)',
        aspectRatio: preview ? 'auto' : aspect,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      {loading ? (
        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <Spinner />
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: S.muted, margin: 0 }}>
            Analizando…
          </p>
        </div>
      ) : preview ? (
        <div style={{ width: '100%', position: 'relative' }}>
          <img
            src={preview}
            alt=""
            style={{
              width: '100%',
              borderRadius: 14,
              display: 'block',
              maxHeight: 260,
              objectFit: 'cover',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 10,
              right: 10,
              background: 'rgba(44,36,25,0.75)',
              borderRadius: 20,
              padding: '5px 12px',
            }}
          >
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: 'white', margin: 0 }}>
              cambiar foto
            </p>
          </div>
        </div>
      ) : (
        <>
          <span style={{ fontSize: 26 }}>📷</span>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: S.accent, fontWeight: 500, textAlign: 'center', margin: 0 }}>
            {label}
          </p>
          {sub && (
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                color: S.light,
                textAlign: 'center',
                margin: 0,
                padding: '0 12px',
              }}
            >
              {sub}
            </p>
          )}
        </>
      )}
    </div>
  );
}

export function ColorPicker({ value, onChange, onClear }) {
  const [tab, setTab] = useState('preset');
  const [desc, setDesc] = useState('');
  const [busy, setBusy] = useState(false);
  const [cHex, setCHex] = useState('#888888');

  return (
    <div
      style={{
        background: '#FAF6F0',
        border: `1px solid ${S.border}`,
        borderRadius: 12,
        overflow: 'hidden',
        marginTop: 8,
      }}
    >
      <div style={{ display: 'flex', borderBottom: `1px solid ${S.border}` }}>
        {['preset', 'texto'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: '9px',
              border: 'none',
              background: tab === t ? 'rgba(255,255,255,0.8)' : 'transparent',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: tab === t ? S.accent : S.light,
              cursor: 'pointer',
            }}
          >
            {t === 'preset' ? 'Paleta' : 'Descripción'}
          </button>
        ))}
        {value && (
          <button
            onClick={onClear}
            style={{
              padding: '9px 14px',
              border: 'none',
              borderLeft: `1px solid ${S.border}`,
              background: 'transparent',
              color: S.light,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              cursor: 'pointer',
            }}
          >
            Quitar
          </button>
        )}
      </div>
      {tab === 'preset' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, padding: 12, maxHeight: 200, overflowY: 'auto' }}>
          {PRESETS.map((c) => (
            <button
              key={c.n}
              onClick={() => onChange({ name: c.n, hex: c.h })}
              title={c.n}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                background: 'none',
                border: `2px solid ${value?.hex === c.h ? S.accent : 'transparent'}`,
                borderRadius: 9,
                padding: 5,
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: c.h,
                  border: '1px solid rgba(0,0,0,0.07)',
                  display: 'block',
                }}
              />
              <span
                style={{
                  fontSize: 8,
                  color: S.muted,
                  fontFamily: "'DM Sans', sans-serif",
                  textAlign: 'center',
                  lineHeight: 1.2,
                }}
              >
                {c.n}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder='"azul pato", "verde militar"…'
            style={{
              border: `1px solid ${S.border}`,
              borderRadius: 8,
              padding: '9px 12px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: S.text,
              background: 'white',
              outline: 'none',
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              type="color"
              value={cHex}
              onChange={(e) => setCHex(e.target.value)}
              style={{
                width: 40,
                height: 40,
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer',
                padding: 2,
              }}
            />
            <span style={{ fontSize: 11, color: S.light, fontFamily: "'DM Sans', sans-serif" }}>
              o ajusta el tono manualmente
            </span>
          </div>
          <PrimaryBtn onClick={() => {}}>
            Aplicar color
          </PrimaryBtn>
        </div>
      )}
    </div>
  );
}