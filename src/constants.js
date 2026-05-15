export const CATS = [
  { id: 'tank', label: 'Tank top', layer: 0, section: 'top', emoji: '🔲' },
  { id: 'camiseta', label: 'Camiseta', layer: 1, section: 'top', emoji: '👕' },
  { id: 'polo', label: 'Polo', layer: 1, section: 'top', emoji: '👔' },
  { id: 'camisa', label: 'Camisa', layer: 1, section: 'top', emoji: '👔' },
  { id: 'sudadera', label: 'Sudadera', layer: 2, section: 'top', emoji: '🧥' },
  { id: 'jersey', label: 'Jersey', layer: 2, section: 'top', emoji: '🧶' },
  { id: 'chaqueta', label: 'Chaqueta', layer: 2, section: 'top', emoji: '🧥' },
  { id: 'blazer', label: 'Blazer', layer: 2, section: 'top', emoji: '🕴' },
  { id: 'abrigo', label: 'Abrigo', layer: 2, section: 'top', emoji: '🧥' },
  { id: 'pantalon', label: 'Pantalón', layer: 3, section: 'bottom', emoji: '👖' },
  { id: 'chino', label: 'Chino', layer: 3, section: 'bottom', emoji: '👖' },
  { id: 'vaquero', label: 'Vaquero', layer: 3, section: 'bottom', emoji: '👖' },
  { id: 'short', label: 'Short', layer: 3, section: 'bottom', emoji: '🩳' },
  { id: 'zapatillas', label: 'Zapatillas', layer: 4, section: 'shoes', emoji: '👟' },
  { id: 'zapatos', label: 'Zapatos', layer: 4, section: 'shoes', emoji: '👞' },
  { id: 'botas', label: 'Botas', layer: 4, section: 'shoes', emoji: '🥾' },
  { id: 'mocasines', label: 'Mocasines', layer: 4, section: 'shoes', emoji: '🥿' },
  { id: 'cinturon', label: 'Cinturón', layer: 5, section: 'accessory', emoji: '🔗' },
  { id: 'gorro', label: 'Gorro', layer: 5, section: 'accessory', emoji: '🧢' },
  { id: 'bufanda', label: 'Bufanda', layer: 5, section: 'accessory', emoji: '🧣' },
  { id: 'reloj', label: 'Reloj', layer: 5, section: 'accessory', emoji: '⌚' },
  { id: 'gafas', label: 'Gafas de sol', layer: 5, section: 'accessory', emoji: '🕶' },
];

export const CAT = Object.fromEntries(CATS.map((c) => [c.id, c]));

export const SEC_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'top', label: 'Tops' },
  { id: 'bottom', label: 'Pantalones' },
  { id: 'shoes', label: 'Calzado' },
  { id: 'accessory', label: 'Accesorios' },
];

export const PRESETS = [
  { n: 'Blanco', h: '#F8F5F0' },
  { n: 'Crema', h: '#EDE8DC' },
  { n: 'Beige', h: '#D4C5A9' },
  { n: 'Camel', h: '#C19A6B' },
  { n: 'Marrón', h: '#7B5935' },
  { n: 'Negro', h: '#1A1A1A' },
  { n: 'Gris claro', h: '#C8C8C8' },
  { n: 'Gris', h: '#888888' },
  { n: 'Gris oscuro', h: '#444444' },
  { n: 'Marino', h: '#1B2A4A' },
  { n: 'Azul cielo', h: '#87CEEB' },
  { n: 'Azul royal', h: '#2C5BA1' },
  { n: 'Azul vaquero', h: '#4A7BA7' },
  { n: 'Vaquero oscuro', h: '#2E4A6B' },
  { n: 'Verde sage', h: '#8FAF8A' },
  { n: 'Verde botella', h: '#3A5C40' },
  { n: 'Verde oliva', h: '#6B7045' },
  { n: 'Khaki', h: '#C3B091' },
  { n: 'Terracota', h: '#C16A4F' },
  { n: 'Burdeos', h: '#6E2232' },
  { n: 'Naranja tostado', h: '#D4703A' },
  { n: 'Mostaza', h: '#C9A84C' },
  { n: 'Coral', h: '#E8785A' },
  { n: 'Rojo', h: '#C0392B' },
  { n: 'Lavanda', h: '#B8A9C9' },
  { n: 'Chocolate', h: '#3D2314' },
  { n: 'Tostado', h: '#A0785A' },
  { n: 'Rosa nude', h: '#E8C4B0' },
];

export const S = {
  card: 'rgba(255,255,255,0.60)',
  border: '#DDD5CC',
  text: '#2C2419',
  muted: '#9A8F85',
  light: '#B0A89E',
  accent: '#8B6B4A',
  dark: '#2C2419',
};

export const EMPTY = '#E5DDD5';
export const NTRL = '#C8BEB4';
