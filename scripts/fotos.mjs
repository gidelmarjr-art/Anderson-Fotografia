/**
 * Prepara as fotos da biblioteca: npm run fotos
 *
 * Lê materiais/projetos/<projeto>/ (originais, de qualquer tamanho) e grava em
 * public/imagens/projetos/<projeto>/ uma versão grande e uma pequena de cada foto, sem os dados
 * da câmera e do GPS. As medidas vão para src/lib/projetos-fotos.json.
 * A ordem é a do nome do arquivo, e a primeira foto é a capa.
 * Para preparar só um projeto: npm run fotos -- casamento-ao-ar-livre
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGEM = "materiais/projetos";
const DESTINO = "public/imagens/projetos";
const MEDIDAS = "src/lib/projetos-fotos.json";
const GRANDE = 2000;
const PEQUENA = 900;

const medidas = existsSync(MEDIDAS) ? JSON.parse(await readFile(MEDIDAS, "utf8")) : {};
const pedidos = process.argv.slice(2);
const pastas = (await readdir(ORIGEM, { withFileTypes: true }))
  .filter((p) => p.isDirectory() && (!pedidos.length || pedidos.includes(p.name)))
  .map((p) => p.name);
let erros = 0;

for (const falta of pedidos.filter((p) => !pastas.includes(p))) {
  console.error(`Não achei a pasta ${ORIGEM}/${falta}`);
  erros++;
}

for (const pasta of pastas) {
  if (!/^[a-z0-9-]+$/.test(pasta)) {
    console.error(`"${pasta}": use só letras minúsculas sem acento, números e hífen no nome da pasta.`);
    erros++;
    continue;
  }
  const arquivos = (await readdir(path.join(ORIGEM, pasta)))
    .filter((a) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(a))
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));
  if (!arquivos.length) {
    console.error(`"${pasta}": nenhuma foto JPG, PNG, WebP, AVIF ou TIFF. Nada mudou.`);
    continue;
  }

  // Prepara tudo ao lado e só troca no fim: se uma foto falhar, as que estão no ar continuam.
  const nova = path.join(DESTINO, `.${pasta}`);
  await rm(nova, { recursive: true, force: true });
  await mkdir(nova, { recursive: true });
  try {
    const fotos = [];
    for (const [i, arquivo] of arquivos.entries()) {
      const nome = String(i + 1).padStart(2, "0");
      const foto = sharp(path.join(ORIGEM, pasta, arquivo)).rotate();
      const reduzir = (lado, qualidade, final) =>
        foto.clone().resize(lado, lado, { fit: "inside", withoutEnlargement: true }).webp({ quality: qualidade }).toFile(path.join(nova, final));
      const [g] = await Promise.all([reduzir(GRANDE, 84, `${nome}.webp`), reduzir(PEQUENA, 78, `${nome}-p.webp`)]).catch((e) => {
        throw new Error(`${arquivo}: ${e.message}`);
      });
      const [r, v, b] = await foto.clone().resize(1, 1, { fit: "fill" }).flatten().toColourspace("srgb").raw().toBuffer();
      fotos.push({ nome, largura: g.width, altura: g.height, cor: `rgb(${r} ${v} ${b})` });
    }
    await rm(path.join(DESTINO, pasta), { recursive: true, force: true });
    await rename(nova, path.join(DESTINO, pasta));
    medidas[pasta] = fotos;
    console.log(`${pasta}: ${fotos.length} fotos`);
  } catch (e) {
    await rm(nova, { recursive: true, force: true });
    console.error(`"${pasta}" não foi atualizado. ${e.message}`);
    erros++;
  }
}

await writeFile(MEDIDAS, `${JSON.stringify(medidas, null, 1)}\n`);

const textos = await readFile("src/lib/projetos.ts", "utf8");
for (const pasta of pastas) {
  if (medidas[pasta] && !textos.includes(`slug: "${pasta}"`)) console.log(`Falta escrever os dados de "${pasta}" em src/lib/projetos.ts para ele aparecer no site.`);
}
process.exitCode = erros ? 1 : 0;
