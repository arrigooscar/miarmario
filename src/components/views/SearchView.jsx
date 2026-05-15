import { useState } from 'react';
import { S } from '../../constants';
import { Card, ModeToggle, PhotoZone, Spinner, Swatch, PrimaryBtn } from '../atoms';
import { analyzePiecePhoto, analyzePieceText } from '../../lib/gemini';
import { toB64, compress, dist } from '../../lib/utils';

export default function SearchView({ combos }) {
  const [mode, setMode] = useState('photo');
  const [prev, setPrev] = useState(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [text, setText] = useState('');

  async function handlePhoto(f) {
    setResult(null);
    setPrev(URL.createObjectURL(f));
    setBusy(true);
    try {
      const comp = await compress(f);
      const b = comp.split(',')[1];
      const r = await analyzePiecePhoto(b, 'image/jpeg');
      findMatches(r.piece, r.color);
    } catch (e) {
      console.error(e);
    }
    setBusy(false);
  }

  async function handleText() {
    if (!text.trim()) return;
    setBusy(true);
    setResult(null);
    try {
      const r = await analyzePieceText(text);
      findMatches(r.piece, r.color);
    } catch (e) {
      console.error(e);
    }
    setBusy(false);
  }

  function findMatches(piece, color) {
    const matches = combos.filter((c) => {
      const p = c[piece];
      return p && dist(p.hex, color.hex) < 90;
    });
    setResult({ piece, color, matches });
  }

  const pL = { top: 'camisa / top', bottom: 'pantalón', shoes: 'zapatos' };

  return (
    <div>
      <Card style={{ marginBottom: 14 }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, color: S.text, margin: '0 0 5px' }}>
          ¿Qué prenda tienes?
        </h2>
        <p style={{ fontSize: 12, color: S.muted, margin: '0 0 14px' }}>Sube una foto o descríbela.</p>
        <ModeToggle mode={mode} setMode={(m) => { setMode(m); setResult(null); setPrev(null); }} />
        {mode === 'photo' ? (
          <PhotoZone label="Foto de tu prenda" sub="camisa, pantalón, zapatos…" prev={prev} loading={busy} onFile={handlePhoto} aspect="4/3" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              placeholder='"camisa azul marino","zapatillas blancas"…'
              style={{
                width: '100%',
                border: `1px solid ${S.border}`,
                borderRadius: 10,
                padding: '10px 14px',
                fontSize: 13,
                background: 'rgba(255,255,255,0.65)',
                outline: 'none',
                resize: 'none',
                fontFamily: "'DM Sans', sans-serif",
              }}
            />
            <PrimaryBtn onClick={handleText} disabled={busy || !text.trim()}>
              {busy ? (
                <>
                  <Spinner size={16} />
                  Buscando…
                </>
              ) : (
                'Buscar outfits →'
              )}
            </PrimaryBtn>
          </div>
        )}
      </Card>

      {result && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 12,
              padding: '11px 14px',
              background: 'rgba(255,255,255,0.5)',
              borderRadius: 12,
              border: `1px solid ${S.border}`,
            }}
          >
            <Swatch hex={result.color.hex} size={32} r={8} />
            <div>
              <p style={{ fontSize: 9, color: S.muted, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
                {pL[result.piece]} detectado
              </p>
              <p style={{ fontSize: 14, color: S.text, fontWeight: 500, margin: 0 }}>{result.color.name}</p>
            </div>
          </div>
          <p style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: S.muted, marginBottom: 10 }}>
            {result.matches.length > 0
              ? `${result.matches.length} outfit${result.matches.length !== 1 ? 's' : ''} compatible${result.matches.length !== 1 ? 's' : ''}`
              : 'Sin coincidencias'}
          </p>
          {result.matches.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '28px 0' }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 21, color: S.light, fontStyle: 'italic', lineHeight: 1.5, margin: 0 }}>
                Ningún outfit guardado<br />combina con este color.
              </p>
            </div>
          ) : (
            result.matches.map((c) => (
              <div key={c.id} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: 16, padding: 16, marginBottom: 10, backdropFilter: 'blur(6px)' }}>
                <p style={{ fontSize: 12, color: S.text, fontWeight: 500, margin: 0 }}>
                  {c.top?.name} + {c.bottom?.name} + {c.shoes?.name}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {!prev && !result && combos.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: S.light, fontStyle: 'italic', lineHeight: 1.5, margin: 0 }}>
            Tu armario está vacío.<br />Empieza guardando outfits.
          </p>
        </div>
      )}
    </div>
  );
}
