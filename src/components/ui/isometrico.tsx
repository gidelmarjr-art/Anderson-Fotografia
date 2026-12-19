import type { ReactNode } from "react";

/**
 * Objetos de fotografia em linha isométrica, desenhados por conta própria:
 * cada peça é uma forma 2D convexa, esticada ao longo de um eixo.
 * x desce para a direita, y desce para a esquerda e z sobe.
 */
type P2 = [number, number];
type Eixo = "x" | "y" | "z";

const COS = 0.866;
const projetar = (eixo: Eixo, [u, v]: P2, t: number): P2 => {
  const [x, y, z] = eixo === "z" ? [u, v, t] : eixo === "y" ? [u, t, v] : [t, u, v];
  return [(x - y) * COS, (x + y) * 0.5 - z];
};
const caminho = (p: P2[]) => `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

const circulo = (u: number, v: number, r: number, n = 40): P2[] =>
  Array.from({ length: n }, (_, i) => [u + r * Math.cos((i / n) * 2 * Math.PI), v + r * Math.sin((i / n) * 2 * Math.PI)]);

const ret = (u: number, v: number, l: number, a: number, r = 0): P2[] => {
  if (!r) return [[u, v], [u + l, v], [u + l, v + a], [u, v + a]];
  const cantos: [number, number, number][] = [[u + l - r, v + a - r, 0], [u + r, v + a - r, 1], [u + r, v + r, 2], [u + l - r, v + r, 3]];
  return cantos.flatMap(([cu, cv, q]) =>
    Array.from({ length: 7 }, (_, i): P2 => {
      const g = (q + i / 6) * (Math.PI / 2);
      return [cu + r * Math.cos(g), cv + r * Math.sin(g)];
    }),
  );
};

/** Contorno externo de um conjunto de pontos. */
const contorno = (pontos: P2[]): P2[] => {
  const p = [...pontos].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const lado = (ps: P2[]) => {
    const s: P2[] = [];
    for (const c of ps) {
      while (s.length > 1) {
        const [a, b] = [s[s.length - 2], s[s.length - 1]];
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) break;
        s.pop();
      }
      s.push(c);
    }
    return s.slice(0, -1);
  };
  return [...lado(p), ...lado(p.reverse())];
};

function Solido({ eixo = "z", forma, de, ate, className }: { eixo?: Eixo; forma: P2[]; de: number; ate: number; className?: string }) {
  const perto = forma.map((p) => projetar(eixo, p, ate));
  return (
    <g className={className}>
      <path className="iso-lado" d={caminho(contorno([...forma.map((p) => projetar(eixo, p, de)), ...perto]))} />
      <path className="iso-face" d={caminho(perto)} />
    </g>
  );
}

/** Desenho chapado sobre uma face. */
const Marca = ({ eixo = "z", forma, em, className = "iso-marca" }: { eixo?: Eixo; forma: P2[]; em: number; className?: string }) => (
  <path className={className} d={caminho(forma.map((p) => projetar(eixo, p, em)))} />
);

/** Grupo que sobe (n) quando o objeto está ativo. */
const Sobe = ({ n, children }: { n: number; children: ReactNode }) => (
  <g className="iso-sobe" style={{ "--n": `${-n}px` } as React.CSSProperties}>{children}</g>
);

/** Grupo que se afasta ao longo do eixo da lente quando a câmera está desmontada. */
const Peca = ({ d, children }: { d: number; children: ReactNode }) => (
  <g className="iso-peca" style={{ "--px": `${(-d * COS).toFixed(1)}px`, "--py": `${d * 0.5}px` } as React.CSSProperties}>{children}</g>
);

const C: P2 = [60, 36]; // centro da lente
const [A, B] = [projetar("y", C, 34), projetar("y", C, 240)];

function Camera() {
  return (
    <>
      <Peca d={-48}>
        <Solido eixo="y" forma={ret(20, 8, 80, 54, 6)} de={-8} ate={0} />
        <Marca eixo="y" forma={ret(27, 14, 66, 42, 3)} em={0} />
      </Peca>
      <Solido eixo="y" forma={ret(0, 0, 120, 72, 11)} de={0} ate={34} />
      <Solido forma={circulo(17, 16, 10)} de={72} ate={80} />
      <Marca forma={circulo(17, 16, 5)} em={80} />
      <Solido eixo="y" forma={[[36, 72], [84, 72], [76, 93], [44, 93]]} de={4} ate={32} />
      <Solido forma={circulo(102, 17, 7)} de={72} ate={78} className="iso-cor" />
      <Solido eixo="y" forma={ret(99, 4, 18, 62, 7)} de={34} ate={42} />
      <Marca eixo="y" forma={circulo(14, 58, 4)} em={34} />
      <path className="iso-eixo" d={`M${A.join(" ")}L${B.join(" ")}`} />
      <Peca d={26}>
        <Solido eixo="y" forma={ret(38, 21, 44, 30, 3)} de={34} ate={37} className="iso-cor" />
      </Peca>
      <Peca d={50}>
        <Solido eixo="y" forma={circulo(...C, 32)} de={34} ate={40} />
        <Marca eixo="y" forma={circulo(...C, 25)} em={40} />
      </Peca>
      <Peca d={72}>
        <Solido eixo="y" forma={circulo(...C, 28)} de={40} ate={62} />
        <Marca eixo="y" forma={circulo(...C, 21)} em={62} />
      </Peca>
      <Peca d={98}>
        <Solido eixo="y" forma={circulo(...C, 24)} de={62} ate={66} className="iso-vidro" />
      </Peca>
      <Peca d={118}>
        <Solido eixo="y" forma={circulo(...C, 31)} de={66} ate={78} />
        <Marca eixo="y" forma={circulo(...C, 25)} em={78} />
      </Peca>
      <Peca d={146}>
        <Solido eixo="y" forma={circulo(...C, 28)} de={78} ate={88} />
        <Marca eixo="y" forma={circulo(...C, 22)} em={88} className="iso-lente" />
        <Marca eixo="y" forma={circulo(...C, 12)} em={88} className="iso-iris" />
        <Marca eixo="y" forma={circulo(52, 46, 4)} em={88} className="iso-brilho" />
      </Peca>
    </>
  );
}

/** Câmera grande: `--aberta` (0 a 1) afasta as peças. */
export const CameraDesmontada = () => (
  <svg viewBox="-214 -92 376 262" className="iso iso-grande" aria-hidden><Camera /></svg>
);

const conversa = (
  <>
    <Solido forma={ret(-23, -40, 46, 80, 8)} de={0} ate={6} />
    <Marca forma={ret(-18, -35, 36, 70, 5)} em={6} />
    <Sobe n={12}><Solido forma={ret(-16, -28, 34, 18, 6)} de={12} ate={16} /></Sobe>
    <Sobe n={18}><Solido forma={ret(-14, 4, 34, 18, 6)} de={12} ate={16} className="iso-cor" /></Sobe>
  </>
);

const plano = (
  <>
    <Solido forma={ret(-36, -36, 72, 72, 8)} de={0} ate={8} />
    <Marca forma={ret(-28, -29, 56, 9, 3)} em={8} />
    {[0, 1, 2].flatMap((l) => [0, 1, 2].map((c) => {
      const dia = l === 1 && c === 1;
      const tile = <Solido key={`${l}${c}`} forma={ret(-28 + c * 20, -14 + l * 15, 16, 11, 2)} de={8} ate={11} className={dia ? "iso-cor" : undefined} />;
      return dia ? <Sobe key="dia" n={16}>{tile}</Sobe> : tile;
    }))}
  </>
);

const edicao = (
  <>
    <Solido forma={ret(-38, -34, 76, 68, 8)} de={0} ate={9} />
    {[-21, 0, 21].map((y, i) => (
      <g key={y}>
        <Marca forma={ret(-29, y - 1.5, 58, 3, 1.5)} em={9} />
        <g className="iso-desliza" style={{ "--d": [30, -26, 18][i] } as React.CSSProperties}>
          <Solido forma={ret([-25, 12, -10][i], y - 7, 13, 14, 3)} de={9} ate={18} className={i === 1 ? "iso-cor" : undefined} />
        </g>
      </g>
    ))}
  </>
);

const entrega = (
  <>
    {[0, 1, 2].map((i) => (
      <Sobe key={i} n={i * 7}><Solido forma={ret(-35, -35, 70, 70, 5)} de={i * 8} ate={i * 8 + 3} /></Sobe>
    ))}
    <Sobe n={21}>
      <Solido forma={ret(-35, -35, 70, 70, 5)} de={24} ate={27} />
      <Marca forma={ret(-28, -28, 56, 56, 2)} em={27} />
      <Marca forma={[[-28, 28], [-28, -2], [-12, -16], [8, 8], [16, 2], [28, 14], [28, 28]]} em={27} className="iso-lente" />
      <Marca forma={circulo(13, -15, 6)} em={27} />
    </Sobe>
  </>
);

const selfie = (
  <>
    <Solido forma={ret(-24, -42, 48, 84, 8)} de={0} ate={6} />
    <Marca forma={ret(-19, -37, 38, 74, 5)} em={6} />
    <Sobe n={12}>
      <Solido forma={circulo(0, -6, 15)} de={12} ate={16} className="iso-cor" />
      <Marca forma={circulo(0, -6, 8)} em={16} />
    </Sobe>
  </>
);

const objetos = [conversa, plano, <g key="c" transform="translate(-8 -5) scale(.56)"><Camera /></g>, edicao, entrega];

const caminhos = { evento: plano, selfie, fotos: entrega };
export const ObjetoDoCaminho = ({ qual }: { qual: keyof typeof caminhos }) => (
  <svg viewBox="-70 -66 140 112" className="iso" aria-hidden>{caminhos[qual]}</svg>
);

/** Um objeto por etapa: celular, calendário, câmera, mesa de edição e pilha de fotos. */
export const ObjetoDaEtapa = ({ etapa }: { etapa: number }) => (
  <svg viewBox="-70 -66 140 112" className="iso" aria-hidden>{objetos[etapa]}</svg>
);
