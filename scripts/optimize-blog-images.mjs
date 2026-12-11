// Gera as imagens do blog em public/img/blog a partir dos originais (que não são alterados).
// Uso: node scripts/optimize-blog-images.mjs ["pasta dos originais"]
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const src = process.argv[2] ?? '../gerador de fotods/signature-pisos/blog';
const out = 'public/img/blog';
mkdirSync(out, { recursive: true });

const slugs = [
  'como-calcular-quantidade-de-piso',
  'como-preparar-contrapiso',
  'piso-vinilico-ou-laminado',
  'raspagem-ou-troca-piso-de-madeira',
  'porcelanato-liquido-sobre-piso-antigo',
  'como-limpar-cimento-queimado',
  'granito-liquido-ou-porcelanato-liquido',
  'efeito-marmore-na-parede-da-tv',
  'impermeabilizacao-de-banheiro-antes-do-azulejo',
  'reforma-de-piso-em-apartamento-regras-do-condominio',
];

// destino -> arquivo original, quando o conteúdo veio com o nome trocado.
const origem = {
  'como-preparar-contrapiso-1': 'piso-vinilico-ou-laminado-capa', // teste do plástico
  'como-preparar-contrapiso-2': 'como-preparar-contrapiso-1', // régua
  'piso-vinilico-ou-laminado-capa': null, // aguardando foto nova (a gerada mostra madeira maciça)
};

// cortes (left, top, width, height) em 4:3 para tirar cachorros que não foram pedidos.
const corte = {
  'raspagem-ou-troca-piso-de-madeira-capa': { left: 0, top: 170, width: 1120, height: 840 },
  'raspagem-ou-troca-piso-de-madeira-1': { left: 240, top: 0, width: 1208, height: 906 },
};

let total = 0;
for (const slug of slugs) {
  for (const kind of ['capa', '1', '2']) {
    const name = `${slug}-${kind}`;
    const from = name in origem ? origem[name] : name;
    if (!from) continue;
    const file = join(src, `${from}.png`);
    if (!existsSync(file)) throw new Error(`Falta o original: ${file}`);
    const base = () => {
      const img = sharp(file);
      return corte[name] ? img.extract(corte[name]) : img;
    };
    const buf = await base().toBuffer();
    await sharp(buf).resize(1200, 900, { fit: 'cover' }).webp({ quality: 74 }).toFile(join(out, `${name}.webp`));
    await sharp(buf).resize(640, 480, { fit: 'cover' }).webp({ quality: 72 }).toFile(join(out, `${name}-640.webp`));
    if (kind === 'capa') {
      await sharp(buf).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true }).toFile(join(out, `${name}-og.jpg`));
    }
    total++;
  }
}
console.log(`${total} imagens processadas em ${out}`);
