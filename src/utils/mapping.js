// src/utils/mapping.js
// Retorna o require() da imagem para uso com <Image source={...} />
const map = {
  a: require('../../assets/a.png'),
  b: require('../../assets/b.png'),
  c: require('../../assets/c.png'),
  d: require('../../assets/d.png'),
  e: require('../../assets/e.png'),
  f: require('../../assets/f.png'),
  g: require('../../assets/g.png'),
  h: require('../../assets/h.png'),
  i: require('../../assets/i.png'),
  j: require('../../assets/j.png'),
  k: require('../../assets/k.png'),
  l: require('../../assets/l.png'),
  m: require('../../assets/m.png'),
  n: require('../../assets/n.png'),
  o: require('../../assets/o.png'),
  p: require('../../assets/p.png'),
  q: require('../../assets/q.png'),
  r: require('../../assets/r.png'),
  s: require('../../assets/s.png'),
  t: require('../../assets/t.png'),
  u: require('../../assets/u.png'),
  v: require('../../assets/v.png'),
  w: require('../../assets/w.png'),
  x: require('../../assets/x.png'),
  y: require('../../assets/y.png'),
  z: require('../../assets/z.png')
};

export function letterToAsset(letter) {
  if (!letter) return null;
  const l = letter.toLowerCase();
  return map[l] ?? null;
}

export const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
