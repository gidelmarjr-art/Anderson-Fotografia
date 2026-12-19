"use client";

import { useEffect, useRef } from "react";

export interface CampoVentoProps {
  /** Objeto recortado (fundo transparente) que fica pousado na grama. */
  objeto: string;
  /** Largura dividida pela altura do objeto. */
  proporcao: number;
  descricao: string;
  className?: string;
}

/* ---------- shaders ---------- */
const V = "#version 300 es\nprecision highp float;";
const TELA = "vec4 tela(vec2 p,vec2 R){return vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0.,1.);}";
const COR_FS = `${V}in vec4 c;out vec4 o;void main(){o=vec4(c.rgb*c.a,c.a);}`;

const CEU_VS = `${V}out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const CEU_FS = `${V}
in vec2 u;out vec4 o;uniform vec2 R;uniform float T;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
  vec3 c=mix(vec3(.085,.345,.655),vec3(.46,.72,.92),pow(clamp(u.y/.8,0.,1.),2.1));
  // As nuvens só existem numa faixa: fora dela, não vale calcular.
  float faixa=smoothstep(.36,.56,u.y)*smoothstep(.82,.66,u.y);
  if(faixa>.002){
    float x=u.x*R.x/R.y;
    float q=f(vec2(x*1.7+T*.012,u.y*15.+n(vec2(x*3.+T*.01,u.y*5.))*1.5));
    c=mix(c,vec3(.96,.98,1.),smoothstep(.54,.78,q)*faixa*.85);
  }
  o=vec4(c,1.);
}`;

const CHAO_VS = `${V}in vec2 p;in vec3 k;uniform vec2 R;out vec4 c;${TELA}void main(){c=vec4(k,1.);gl_Position=tela(p,R);}`;

/* Cada folha de grama é uma tira curvada pelo vento. A=(x,y,altura,largura) B=(inclinação,acaso,névoa,-) */
const GRAMA_VS = `${V}
in vec2 q;in vec4 A;in vec4 B;uniform vec2 R;uniform float T;uniform vec4 C;out vec4 c;${TELA}
void main(){
  float t=q.x,r=B.y;
  float g=sin(A.x*.0052-T*1.15+A.y*.011+sin(A.y*.018+T*.35)*1.3)*.5+.5;
  g*=.65+.35*sin(A.x*.0017+T*.42);
  float b=B.x+g*.5+sin(T*(2.+r*2.2)+r*50.)*.05;
  vec2 p=vec2(A.x+b*A.z*t*t+q.y*A.w*.5*(1.-t*t),A.y-A.z*t*(1.-.2*b*b*t));
  vec3 raiz=mix(vec3(.15,.35,.06),vec3(.23,.46,.09),r);
  vec3 ponta=mix(vec3(.45,.69,.17),vec3(.73,.87,.36),fract(r*7.3));
  float mancha=sin(A.x*.009+A.y*.03)*sin(A.x*.0037-A.y*.013)*.5+.5;
  vec3 k=mix(raiz,ponta,pow(t,1.15))*(.8+.14*mancha+.2*g*t);
  vec2 d=(A.xy-vec2(C.x+C.z*.1,C.y))/vec2(C.z*1.15,C.z*.24);
  k*=mix(.36,1.,smoothstep(.45,1.25,length(d)));
  c=vec4(mix(k,vec3(.37,.64,.58),B.z),1.);
  gl_Position=tela(p,R);
}`;

/* Haste e pluma dos rabos-de-lebre. */
const HASTE_VS = `${V}in vec2 q;uniform vec2 R;uniform vec2 P,M,E;uniform float W;out vec4 c;${TELA}
void main(){float t=q.x;vec2 p=mix(mix(P,M,t),mix(M,E,t),t);c=vec4(mix(vec3(.30,.37,.13),vec3(.60,.52,.28),t),1.);gl_Position=tela(p+vec2(q.y*W*.5,0.),R);}`;
const PLUMA_VS = `${V}in vec2 q;in vec4 A;uniform vec2 R;uniform vec2 E;uniform float G,L,T;out vec4 c;${TELA}
void main(){
  float a=A.x,k=A.y,t=q.x;
  float f=mix(2.3,.62,(a+1.)*.5)*k-t*.5*k+sin(T*2.+A.w*30.)*.04;
  vec2 d=vec2(sin(f),cos(f)),n=vec2(d.y,-d.x);
  vec2 l=vec2(0.,(a*.27+.34)*L)+d*A.z*L*t+n*q.y*L*.018*(1.-t*.85);
  float s=sin(G),o=cos(G);
  vec2 p=E+vec2(l.x*o+l.y*s,l.x*s-l.y*o);
  vec3 cor=mix(vec3(.60,.43,.30),vec3(.97,.86,.73),clamp(.30+t*.42-k*.30+A.w*.22,0.,1.));
  c=vec4(cor,.95);gl_Position=tela(p,R);
}`;

const FOTO_VS = `${V}uniform vec2 R;uniform vec4 K;out vec2 u;${TELA}void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1);gl_Position=tela(K.xy+u*K.zw,R);}`;
const FOTO_FS = `${V}in vec2 u;out vec4 o;uniform sampler2D F;void main(){o=texture(F,u);}`;

/* ---------- ajuda ---------- */
/** Acaso com semente: o campo nasce igual em toda visita. */
const sorteio = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Plumas: lugar em x (em larguras do objeto, a partir do centro), altura da haste, inclinação e tamanho. */
const PLUMAS: [number, number, number, number][] = [
  [0.46, 1.22, -0.16, 1], [0.62, 1.34, -0.2, 1.08], [0.68, 1.16, -0.1, 0.94], [0.86, 1.42, -0.26, 1.1], [1.02, 1.04, -0.14, 0.96],
  [1.2, 1.28, -0.22, 1.06], [1.34, 0.9, -0.1, 0.9], [1.5, 1.16, -0.2, 1], [-1.02, 0.72, -0.12, 0.74], [-1.12, 0.56, -0.16, 0.7],
];
const FIOS = 440;

/** Campo de grama ao vento, com um objeto pousado no morro. Tudo desenhado na hora, em WebGL. */
export function CampoVento({ objeto, proporcao, descricao, className }: CampoVentoProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const tela = ref.current!;
    const gl = tela.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const programa = (vs: string, fs: string, attrs: string[] = []) => {
      const p = gl.createProgram()!;
      for (const [tipo, fonte] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
        const s = gl.createShader(tipo)!;
        gl.shaderSource(s, fonte);
        gl.compileShader(s);
        gl.attachShader(p, s);
      }
      attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p));
      const cache = new Map<string, WebGLUniformLocation | null>();
      return { p, u: (n: string) => { if (!cache.has(n)) cache.set(n, gl.getUniformLocation(p, n)); return cache.get(n)!; } };
    };
    const ceu = programa(CEU_VS, CEU_FS);
    const chao = programa(CHAO_VS, COR_FS, ["p", "k"]);
    const grama = programa(GRAMA_VS, COR_FS, ["q", "A", "B"]);
    const haste = programa(HASTE_VS, COR_FS, ["q"]);
    const pluma = programa(PLUMA_VS, COR_FS, ["q", "A"]);
    const foto = programa(FOTO_VS, FOTO_FS);

    const tira = (n: number) => new Float32Array(Array.from({ length: n + 1 }, (_, i) => [i / n, -1, i / n, 1]).flat());
    const buffer = (dados: Float32Array) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
      return b;
    };
    const ligar = (i: number, n: number, passo: number, inicio: number, div = 0) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, gl.FLOAT, false, passo * 4, inicio * 4);
      gl.vertexAttribDivisor(i, div);
    };
    const bFolha = buffer(tira(3));
    const bHaste = buffer(tira(18));
    const bFios = (() => {
      const r = sorteio(7);
      const d: number[] = [];
      for (let i = 0; i < FIOS; i++) {
        const a = r() * 2 - 1;
        // Primeiro o miolo, depois os fios que aparecem por cima.
        d.push(a, (r() * 2 - 1) * (0.5 + 0.5 * (i / FIOS)), (0.21 + r() * 0.07) * Math.sqrt(1 - a * a * 0.4), r());
      }
      return buffer(new Float32Array(d));
    })();
    const vao = (f: () => void) => {
      const v = gl.createVertexArray();
      gl.bindVertexArray(v);
      f();
      gl.bindVertexArray(null);
      return v;
    };
    const vHaste = vao(() => { gl.bindBuffer(gl.ARRAY_BUFFER, bHaste); ligar(0, 2, 2, 0); });
    const vPluma = vao(() => {
      gl.bindBuffer(gl.ARRAY_BUFFER, bFolha); ligar(0, 2, 2, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bFios); ligar(1, 4, 4, 0, 1);
    });
    const vVazio = gl.createVertexArray();

    const textura = gl.createTexture();
    let temFoto = false;

    let W = 1, H = 1, cx = 0, cw = 1, base = 0, chaoN = 0;
    let bChao: WebGLBuffer | null = null, bGrama: WebGLBuffer | null = null;
    let vChao: WebGLVertexArrayObject | null = null;
    let vaosGrama: WebGLVertexArrayObject[] = [];
    let lotes: [number, number][] = [];
    let frente = (x: number) => x;

    const montar = () => {
      W = tela.clientWidth;
      H = tela.clientHeight;
      // Desenhar maior e deixar o navegador reduzir alisa as folhas e pesa bem menos que o antialias da placa.
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
      tela.width = Math.round(W * dpr);
      tela.height = Math.round(H * dpr);
      const emPe = W < H * 1.05;
      cw = emPe ? Math.min(W * 0.62, H * 0.42) : Math.min(W * 0.25, H * 0.46);
      cx = emPe ? W * 0.5 : W * 0.71;
      const nivel = emPe ? 0.8 : 0.79;
      frente = (x) => H * (nivel + 0.015 * Math.sin((x / W) * 5 + 0.6)) - H * 0.055 * Math.exp(-(((x - cx) / (cw * 1.35)) ** 2));
      const fundo = (x: number) => H * (nivel - 0.055 + 0.012 * Math.sin((x / W) * 7 + 2));
      base = frente(cx) + H * 0.035;

      // Terra por baixo das folhas.
      const chaoV: number[] = [];
      const faixa = (y: (x: number) => number, a: number[], b: number[]) => {
        for (let i = 0; i < 64; i++) {
          const x0 = (i / 64) * W, x1 = ((i + 1) / 64) * W;
          for (const [x, yy, k] of [[x0, y(x0), a], [x1, y(x1), a], [x0, H, b], [x0, H, b], [x1, y(x1), a], [x1, H, b]] as [number, number, number[]][]) chaoV.push(x, yy, ...k);
        }
      };
      faixa(fundo, [0.35, 0.62, 0.52], [0.2, 0.45, 0.12]);
      faixa(frente, [0.27, 0.5, 0.11], [0.19, 0.41, 0.07]);
      chaoN = chaoV.length / 5;

      // Folhas, de trás para a frente.
      const r = sorteio(21);
      const folhas: number[][] = [];
      const tam = Math.max(0.62, Math.min(1.15, H / 850));
      const nFundo = Math.round((W * H * 0.07) / 16);
      for (let i = 0; i < nFundo; i++) {
        const x = r() * W, z = r();
        folhas.push([x, fundo(x) + z * H * 0.075, (9 + z * 14) * tam, (1.4 + z) * tam, 0.1 + r() * 0.5, r(), 0.62 * (1 - z), 0]);
      }
      const primeiras = folhas.length;
      const nFrente = Math.round((W * H * (1 - nivel + 0.04)) / (18 * tam));
      for (let i = 0; i < nFrente; i++) {
        const x = -20 + r() * (W + 30), z = r() ** 1.15, y0 = frente(x);
        folhas.push([x, y0 + z * (H - y0 + 34 * tam), (17 + z * 34 + r() * 10) * tam, (2.7 + z * 3.4) * tam, 0.02 + r() * 0.55, r(), 0.1 * (1 - z) ** 3, 0]);
      }
      const ordenar = (a: number[], b: number[]) => a[1] - b[1];
      const atras = folhas.slice(0, primeiras).sort(ordenar);
      const perto = folhas.slice(primeiras).sort(ordenar);
      const corte = perto.findIndex((f) => f[1] > base);
      lotes = [[0, primeiras], [primeiras, corte], [primeiras + corte, perto.length - corte]];

      gl.deleteBuffer(bChao); gl.deleteBuffer(bGrama); gl.deleteVertexArray(vChao);
      vaosGrama.forEach((v) => gl.deleteVertexArray(v));
      bChao = buffer(new Float32Array(chaoV));
      vChao = vao(() => { gl.bindBuffer(gl.ARRAY_BUFFER, bChao); ligar(0, 2, 5, 0); ligar(1, 3, 5, 2); });
      bGrama = buffer(new Float32Array([...atras, ...perto].flat()));
      vaosGrama = lotes.map(([ini]) => vao(() => {
        gl.bindBuffer(gl.ARRAY_BUFFER, bFolha); ligar(0, 2, 2, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, bGrama); ligar(1, 4, 8, ini * 8, 1); ligar(2, 4, 8, ini * 8 + 4, 1);
      }));
    };

    const usar = (g: typeof ceu) => { gl.useProgram(g.p); gl.uniform2f(g.u("R"), W, H); };
    const folhas = (i: number, T: number) => {
      usar(grama);
      gl.uniform1f(grama.u("T"), T);
      gl.uniform4f(grama.u("C"), cx, base, cw * 0.5, 0);
      gl.bindVertexArray(vaosGrama[i]);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 8, lotes[i][1]);
    };
    const desenhar = (T: number) => {
      gl.viewport(0, 0, tela.width, tela.height);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      usar(ceu);
      gl.uniform1f(ceu.u("T"), T);
      gl.bindVertexArray(vVazio);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      usar(chao);
      gl.bindVertexArray(vChao);
      gl.drawArrays(gl.TRIANGLES, 0, chaoN);
      folhas(0, T);
      folhas(1, T);

      PLUMAS.forEach(([dx, alt, inc, tm], i) => {
        const x = cx + dx * cw;
        if (x < -60 || x > W + 120) return;
        const h = alt * cw * (W < H * 1.05 ? 0.66 : 0.8);
        const y = frente(x) + H * 0.012;
        const v = Math.sin(T * 0.95 - x * 0.004 + i) * 0.1 + Math.sin(T * 1.9 + i * 2.1) * 0.025;
        const topo = [x + (inc + v) * h, y - h * (1 - (inc + v) ** 2 * 0.35)];
        usar(haste);
        gl.uniform2f(haste.u("P"), x, y);
        gl.uniform2f(haste.u("M"), x + (inc + v) * h * 0.12, y - h * 0.6);
        gl.uniform2f(haste.u("E"), topo[0], topo[1]);
        gl.uniform1f(haste.u("W"), Math.max(1.6, cw * 0.0085));
        gl.bindVertexArray(vHaste);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 38);
        usar(pluma);
        gl.uniform2f(pluma.u("E"), topo[0], topo[1]);
        gl.uniform1f(pluma.u("G"), (inc + v) * 1.9);
        gl.uniform1f(pluma.u("L"), cw * 0.27 * tm);
        gl.uniform1f(pluma.u("T"), T + i);
        gl.bindVertexArray(vPluma);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 8, FIOS);
      });

      if (temFoto) {
        const ch = cw / proporcao;
        usar(foto);
        gl.uniform4f(foto.u("K"), cx - cw / 2, base - ch + H * 0.012, cw, ch);
        gl.bindVertexArray(vVazio);
        gl.bindTexture(gl.TEXTURE_2D, textura);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      folhas(2, T);
    };

    let vivo = true, raf = 0, antes = 0, tempo = 8;
    const quadro = (agora: number) => {
      tempo += Math.min(agora - antes, 64) / 1000;
      antes = agora;
      desenhar(tempo);
      raf = requestAnimationFrame(quadro);
    };
    const io = new IntersectionObserver(([x]) => {
      cancelAnimationFrame(raf);
      if (x.isIntersecting && !parado) { antes = performance.now(); raf = requestAnimationFrame(quadro); }
    });
    const ro = new ResizeObserver(() => { montar(); desenhar(tempo); });

    // Só começa quando o banner está chegando.
    const perto = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      perto.disconnect();
      const img = new Image();
      img.src = objeto;
      void img.decode().catch(() => {}).then(() => {
        if (!vivo) return;
        if (img.naturalWidth) {
          gl.bindTexture(gl.TEXTURE_2D, textura);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          temFoto = true;
        }
        ro.observe(tela);
        io.observe(tela);
      });
    }, { rootMargin: "120% 0px" });
    perto.observe(tela);

    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      perto.disconnect();
      io.disconnect();
      ro.disconnect();
    };
  }, [objeto, proporcao]);

  return <canvas ref={ref} role="img" aria-label={descricao} className={className} />;
}
