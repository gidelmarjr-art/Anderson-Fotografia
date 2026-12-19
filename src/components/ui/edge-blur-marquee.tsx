"use client";

import { useEffect, useRef } from "react";

/** Doze fotos 4:3, quatro por fileira. */
export interface EdgeBlurMarqueeProps {
  fotos: string[];
  /** Pixels por segundo. */
  velocidade?: number;
  className?: string;
}

const COLUNAS = 4;
const FILEIRAS = 3;
const TILE = [512, 384] as const;

const VERTICE = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAGMENTO = `
precision highp float;
uniform vec2 R; uniform vec3 O; uniform vec4 C; uniform sampler2D T;
const vec3 PAPEL = vec3(.984,.980,.969);
vec3 foto(vec2 p){
  float passoY = C.y + C.z, passoX = C.x + C.z;
  float r = floor(p.y / passoY + .5);
  float f = mod(r + 1., 3.);
  float cx = p.x - (f < .5 ? O.x : f < 1.5 ? O.y : O.z);
  float c = floor(cx / passoX);
  vec2 l = vec2(cx - (c + .5) * passoX, p.y - r * passoY);
  vec2 q = abs(l) - C.xy * .5 + C.w;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - C.w;
  vec2 uv = clamp(l / C.xy + .5, .004, .996);
  vec3 cor = texture2D(T, (vec2(mod(c, 4.), f) + uv) / vec2(4., 3.)).rgb;
  return mix(cor, PAPEL, smoothstep(-.75, .75, d));
}
void main(){
  vec2 p = gl_FragCoord.xy - R * .5; p.y = -p.y;
  float e = smoothstep(.4, 1., abs(p.x) / (R.x * .5));
  float e2 = e * e;
  p.y /= 1. + .85 * e2;
  p.x -= sign(p.x) * e2 * R.x * .13;
  if (e < .004) { gl_FragColor = vec4(foto(p), 1.); return; }
  float abre = e2 * R.x * .1;
  float ruido = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  vec3 soma = vec3(0.), peso = vec3(0.);
  for (int i = 0; i < 16; i++) {
    float t = (float(i) + .5 + ruido * .8) / 16.;
    vec3 w = mix(vec3(1.), vec3(smoothstep(.62, .0, t), 1. - abs(t - .5) * 1.9, smoothstep(.38, 1., t)), .85 * e) + .02;
    vec2 s = p + vec2((t - .5) * abre * sign(p.x), (t - .5) * abre * .16);
    soma += foto(s) * w; peso += w;
  }
  gl_FragColor = vec4(soma / peso, 1.);
}`;

/**
 * Fileiras de fotos que deslizam e se desfazem nas bordas (curva, desfoque e separação de cor).
 * Cada fileira pode ser arrastada. Efeito inspirado em edge-blur-marquee-hero, de Cycloto (21st.dev).
 */
export function EdgeBlurMarquee({ fotos, velocidade = 34, className }: EdgeBlurMarqueeProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const tela = ref.current!;
    const gl = tela.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compilar = (tipo: number, fonte: string) => {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERTICE));
    gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAGMENTO));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uR = u("R"), uO = u("O"), uC = u("C");

    // Todas as fotos numa textura só.
    const atlas = document.createElement("canvas");
    atlas.width = TILE[0] * COLUNAS;
    atlas.height = TILE[1] * FILEIRAS;
    const ctx = atlas.getContext("2d")!;
    ctx.fillStyle = "#e6e6e3";
    ctx.fillRect(0, 0, atlas.width, atlas.height);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) {
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    }

    const desloca = [0, -190, -80];
    const impulso = [0, 0, 0];
    let arrasto: null | { f: number; x: number; t: number } = null;
    let dpr = 1, W = 1, H = 1, carta = { w: 360, h: 270, vao: 28 };
    let vivo = true, raf = 0, antes = 0;

    const medir = () => {
      W = tela.clientWidth;
      H = tela.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      tela.width = Math.round(W * dpr);
      tela.height = Math.round(H * dpr);
      const h = W < 640 ? 168 : Math.min(330, Math.max(200, H * 0.3));
      carta = { w: h * (4 / 3), h, vao: W < 640 ? 16 : 28 };
    };
    const desenhar = () => {
      const { w, h, vao } = carta;
      const ciclo = (w + vao) * COLUNAS;
      gl.viewport(0, 0, tela.width, tela.height);
      gl.uniform2f(uR, tela.width, tela.height);
      gl.uniform3f(uO, ...(desloca.map((d) => (((d % ciclo) + ciclo) % ciclo) * dpr) as [number, number, number]));
      gl.uniform4f(uC, w * dpr, h * dpr, vao * dpr, (W < 640 ? 14 : 20) * dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const quadro = (agora: number) => {
      const dt = Math.min(agora - antes, 64) / 1000;
      antes = agora;
      for (let f = 0; f < FILEIRAS; f++) {
        if (arrasto?.f === f) continue;
        desloca[f] += (velocidade * (f === 1 ? 1 : -1) * (1 + f * 0.12) + impulso[f]) * dt;
        impulso[f] *= Math.exp(-dt * 2.2);
      }
      desenhar();
      raf = requestAnimationFrame(quadro);
    };

    const io = new IntersectionObserver(([x]) => {
      cancelAnimationFrame(raf);
      if (x.isIntersecting && !parado) { antes = performance.now(); raf = requestAnimationFrame(quadro); }
    });
    const ro = new ResizeObserver(() => { medir(); desenhar(); });

    let carregou = false;
    const carregar = () => {
      if (carregou) return;
      carregou = true;
      void Promise.all(fotos.slice(0, COLUNAS * FILEIRAS).map(async (src, i) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        ctx.drawImage(img, (i % COLUNAS) * TILE[0], Math.floor(i / COLUNAS) * TILE[1], ...TILE);
      }).map((p) => p.catch(() => {}))).then(() => {
        if (!vivo) return;
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, atlas);
        desenhar();
        tela.dataset.pronto = "";
        io.observe(tela);
      });
    };
    // As fotos só baixam quando a seção está chegando.
    const perto = new IntersectionObserver(([x]) => { if (x.isIntersecting) { carregar(); perto.disconnect(); } }, { rootMargin: "100% 0px" });
    perto.observe(tela);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, atlas);
    medir();
    ro.observe(tela);

    const pegar = (e: PointerEvent) => {
      if (parado || e.button !== 0) return;
      const r = tela.getBoundingClientRect();
      const linha = Math.round((e.clientY - r.top - H / 2) / (carta.h + carta.vao));
      arrasto = { f: (((linha + 1) % 3) + 3) % 3, x: e.clientX, t: e.timeStamp };
      impulso[arrasto.f] = 0;
      tela.setPointerCapture(e.pointerId);
    };
    const arrastar = (e: PointerEvent) => {
      if (!arrasto) return;
      const dx = e.clientX - arrasto.x;
      desloca[arrasto.f] += dx;
      impulso[arrasto.f] = impulso[arrasto.f] * 0.6 + (dx / Math.max(1, e.timeStamp - arrasto.t)) * 400;
      arrasto.x = e.clientX;
      arrasto.t = e.timeStamp;
    };
    const soltar = () => { arrasto = null; };
    tela.addEventListener("pointerdown", pegar);
    tela.addEventListener("pointermove", arrastar);
    tela.addEventListener("pointerup", soltar);
    tela.addEventListener("pointercancel", soltar);
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      perto.disconnect();
      tela.removeEventListener("pointerdown", pegar);
      tela.removeEventListener("pointermove", arrastar);
      tela.removeEventListener("pointerup", soltar);
      tela.removeEventListener("pointercancel", soltar);
    };
  }, [fotos, velocidade]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
