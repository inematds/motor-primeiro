// VISUAIS: só leem o motor. Trocar um pelo outro não muda nenhuma regra.
const CORES = [[0.45, 0.85, 0.75], [0.98, 0.8, 0.08], [1, 0.32, 0.27]];
function visual2d(tela) {
  const c = tela.getContext('2d');
  return { desenhar(m) {
    const w = tela.width, h = tela.height, e = Math.min(w / 7, h / 4.2);
    const img = c.createImageData(w, h), d = new Uint32Array(img.data.buffer); d.fill(0xff100c0c);
    const cor = CORES.map(k => (255 << 24) | (k[2] * 255 << 16) | (k[1] * 255 << 8) | (k[0] * 255)), r = m.n > 20000 ? 1 : 2;
    for (let i = 0; i < m.n; i++) {
      const x = (w / 2 + m.pos[i * 3] * e) | 0, y = (h / 2 + m.pos[i * 3 + 2] * e) | 0;
      for (let a = 0; a < r; a++) for (let b = 0; b < r; b++) if (x + a >= 0 && x + a < w && y + b >= 0 && y + b < h) d[(y + b) * w + x + a] = cor[m.grupo[i]];
    }
    c.putImageData(img, 0, 0);
  } };
}
function visual3d(tela) {
  const g = tela.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true });
  if (!g) return null;
  const prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) {
    const x = g.createShader(t); g.shaderSource(x, '#version 300 es\nprecision highp float;\n' + s); g.compileShader(x);
    if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); g.attachShader(p, x); }
    g.linkProgram(p); return p; };
  const CAM = `uniform float giro, asp; vec4 cam(vec3 p){ float c=cos(giro), s=sin(giro); p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
    float i=.38; p=vec3(p.x,cos(i)*p.y-sin(i)*p.z,sin(i)*p.y+cos(i)*p.z); float z=6.2-p.z; return vec4(p.x*2.75/asp,(p.y+.12)*2.75,z*.98-.2,z);} `;
  // Cada peça é um losango de 4 triângulos, desenhado por instância: 1 chamada para todas.
  const pecas = prog(`in vec3 forma; in vec3 pos; in vec3 vel; in float grupo; uniform float tam; uniform vec3 cores[3]; out vec3 cor; ${CAM}
    void main(){ vec3 f=normalize(vel+vec3(1e-4,0,0)); vec3 l=normalize(cross(f,vec3(0,1,.01))); vec3 u=cross(l,f);
    vec3 q=f*forma.x*2.2+u*forma.y*.6+l*forma.z; gl_Position=cam(pos+q*tam); float luz=.45+.55*max(0.,dot(normalize(q),normalize(vec3(.4,.8,.5))));
    cor=cores[int(grupo)]*luz; }`, `in vec3 cor; out vec4 o; void main(){ o=vec4(cor,1.); }`);
  const bola = prog(`in vec3 forma; uniform vec3 centro; uniform vec3 raio; out vec3 n; ${CAM} void main(){ n=forma; gl_Position=cam(centro+forma*raio); }`,
    `in vec3 n; uniform vec3 tinta; out vec4 o; void main(){ float l=max(0.,dot(normalize(n),normalize(vec3(.4,.8,.5)))); float f=.5+.5*sin(n.y*26.); o=vec4(tinta*(.12+l*.8)*(.8+.2*f),1.); }`);
  const buf = (dados, uso) => { const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, dados, uso || g.STATIC_DRAW); return b; };
  const A = [1, 0, 0], B = [-.6, .6, 0], C = [-.6, -.4, .7], D = [-.6, -.4, -.7];
  const forma = buf(new Float32Array([A, B, C, A, C, D, A, D, B, B, D, C].flat()));
  const es = []; const N = 28; const pt = (a, b) => [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)];
  for (let i = 0; i < N; i++) for (let j = 0; j < N * 2; j++) { const q = Math.PI / N, a = i * q, b = j * q; es.push(...pt(a, b), ...pt(a + q, b), ...pt(a + q, b + q), ...pt(a, b), ...pt(a + q, b + q), ...pt(a, b + q)); }
  const esfera = buf(new Float32Array(es)); let bp, bv, bg, dono;
  const liga = (p, nome, b, n, passo) => { const l = g.getAttribLocation(p, nome); g.bindBuffer(g.ARRAY_BUFFER, b); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(l, passo); };
  const u = (p, n) => g.getUniformLocation(p, n);
  return { desenhar(m, giro) {
    if (dono !== m) { dono = m; bp = buf(m.pos, g.DYNAMIC_DRAW); bv = buf(m.vel, g.DYNAMIC_DRAW); bg = buf(Float32Array.from(m.grupo)); }
    g.viewport(0, 0, tela.width, tela.height); g.clearColor(.04, .045, .075, 1); g.enable(g.DEPTH_TEST); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    const asp = tela.width / tela.height;
    g.bindVertexArray(null); for (let i = 0; i < 4; i++) g.disableVertexAttribArray(i);
    g.useProgram(bola); g.uniform1f(u(bola, 'giro'), giro); g.uniform1f(u(bola, 'asp'), asp); liga(bola, 'forma', esfera, 3, 0);
    const bolas = Motor.BASE.map((b, i) => [b, [.34, .34, .34], CORES[i]]); bolas.push([[0, .95, 0], [.75, .13, .2], [.7, .72, .8]]);
    for (const [c, r, t] of bolas) { g.uniform3fv(u(bola, 'centro'), c); g.uniform3fv(u(bola, 'raio'), r); g.uniform3fv(u(bola, 'tinta'), t); g.drawArrays(g.TRIANGLES, 0, es.length / 3); }
    for (let i = 0; i < 4; i++) g.disableVertexAttribArray(i);
    g.useProgram(pecas); g.uniform1f(u(pecas, 'giro'), giro); g.uniform1f(u(pecas, 'asp'), asp); g.uniform1f(u(pecas, 'tam'), Math.max(.006, Math.min(.04, .9 / Math.sqrt(m.n))));
    g.uniform3fv(u(pecas, 'cores'), CORES.flat()); liga(pecas, 'forma', forma, 3, 0);
    g.bindBuffer(g.ARRAY_BUFFER, bp); g.bufferSubData(g.ARRAY_BUFFER, 0, m.pos); liga(pecas, 'pos', bp, 3, 1);
    g.bindBuffer(g.ARRAY_BUFFER, bv); g.bufferSubData(g.ARRAY_BUFFER, 0, m.vel); liga(pecas, 'vel', bv, 3, 1); liga(pecas, 'grupo', bg, 1, 1);
    g.drawArraysInstanced(g.TRIANGLES, 0, 12, m.n);
  } };
}
