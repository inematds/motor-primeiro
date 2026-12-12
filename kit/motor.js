// MOTOR: só regras e números. Não sabe o que é tela, cor ou 3D.
(function (raiz) {
  const GRUPOS = ['feito', 'andando', 'atrasado'];
  function sorteio(semente) { // mesma semente, mesma sequência
    let a = semente >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function campos(linha, sep) { // respeita aspas: "Silva, Ana" e "1.200,50" são um campo só
    const r = ['']; let aspas = false;
    for (const c of linha) { if (c === '"') aspas = !aspas; else if (c === sep && !aspas) r.push(''); else r[r.length - 1] += c; }
    return r;
  }
  function lerCSV(texto) {
    const linhas = texto.replace(/^﻿/, '').split(/\r?\n/);
    if (linhas.filter(l => l.trim()).length < 2) throw new Error('A planilha precisa de cabeçalho e pelo menos uma linha.');
    const sep = linhas[0].includes(';') ? ';' : ',';
    const cab = campos(linhas[0], sep).map(c => c.trim().toLowerCase());
    const col = cab.indexOf('status');
    if (col < 0) throw new Error('Falta a coluna "status".');
    const itens = [], recusadas = [];
    linhas.slice(1).forEach((l, i) => {
      if (!l.trim()) return; // linha vazia não conta, mas a numeração continua certa
      const g = GRUPOS.indexOf((campos(l, sep)[col] || '').trim().toLowerCase());
      if (g < 0) recusadas.push(i + 2); else itens.push(g);
    });
    return { itens, recusadas };
  }
  function exemplo(n, semente) {
    const r = sorteio(semente);
    return Array.from({ length: n }, () => { const x = r(); return x < 0.6 ? 0 : x < 0.88 ? 1 : 2; });
  }
  function criar(itens, semente) {
    const n = itens.length, r = sorteio(semente || 1);
    const m = { n, tempo: 0, grupo: Uint8Array.from(itens), pos: new Float32Array(n * 3), vel: new Float32Array(n * 3),
      ang: new Float32Array(n), raio: new Float32Array(n), alt: new Float32Array(n), saida: new Float32Array(n) };
    for (let i = 0; i < n; i++) {
      m.ang[i] = r() * Math.PI * 2; m.raio[i] = 0.55 + 0.5 * Math.sqrt(r()); m.alt[i] = (r() - 0.5) * 0.5; m.saida[i] = r() * 6;
      m.pos[i * 3] = (r() - 0.5) * 0.6; m.pos[i * 3 + 1] = 0.9 + (r() - 0.5) * 0.15; m.pos[i * 3 + 2] = (r() - 0.5) * 0.25;
    }
    return m;
  }
  const BASE = [[-2.1, -0.3, 0], [0, -0.7, 0.5], [2.1, -0.3, 0]];
  function passo(m, dt) { // cada peça sai do porta-drones e orbita a estação do seu status
    m.tempo += dt; const t = m.tempo, p = m.pos, v = m.vel;
    for (let i = 0; i < m.n; i++) {
      if (t < m.saida[i]) continue;
      const g = m.grupo[i], k = i * 3, a = m.ang[i] + t * (g === 2 ? 0.9 : 0.35) / m.raio[i], b = BASE[g];
      const alvo0 = b[0] + Math.cos(a) * m.raio[i], alvo1 = b[1] + m.alt[i], alvo2 = b[2] + Math.sin(a) * m.raio[i];
      v[k] += ((alvo0 - p[k]) * 2.2 - v[k] * 2.4) * dt; v[k + 1] += ((alvo1 - p[k + 1]) * 2.2 - v[k + 1] * 2.4) * dt;
      v[k + 2] += ((alvo2 - p[k + 2]) * 2.2 - v[k + 2] * 2.4) * dt;
      p[k] += v[k] * dt; p[k + 1] += v[k + 1] * dt; p[k + 2] += v[k + 2] * dt;
    }
  }
  function contar(m) { const c = [0, 0, 0]; for (const g of m.grupo) c[g]++; return c; }
  function digital(m) { // impressão digital do estado: prova que o visual não mexeu no motor
    const b = new Uint8Array(m.pos.buffer); let h = 2166136261;
    for (let i = 0; i < b.length; i++) h = Math.imul(h ^ b[i], 16777619);
    return (h >>> 0).toString(16).padStart(8, '0');
  }
  const api = { GRUPOS, BASE, lerCSV, exemplo, criar, passo, contar, digital };
  if (typeof module !== 'undefined') module.exports = api; else raiz.Motor = api;
})(typeof window !== 'undefined' ? window : globalThis);
