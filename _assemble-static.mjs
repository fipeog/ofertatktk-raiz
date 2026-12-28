import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { cp, mkdir, readFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';

const output = 'public';
const movie = 'front/media/vsltiktok.mp4';
const publishedPaths = [
  'apos-fronts', 'calendar-illustration.png', 'checkout', 'front',
  'front-premios', 'index.html', 'tracking.js', 'up1',
];

await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const path of publishedPaths) {
  await cp(path, join(output, path), {
    recursive: true,
    filter: source => resolve(source) !== resolve(movie),
  });
}

const hash = createHash('sha256');
async function* fragments() {
  for (let i = 0; i < 33; i++) {
    const part = await readFile(join('_release-media', `${String(i).padStart(3, '0')}.bin`));
    hash.update(part);
    yield part;
  }
}
await pipeline(fragments(), createWriteStream(join(output, movie)));
if (hash.digest('hex') !== '32ba6f6b098bc02b9c2256e3b0387db2859b1740dbe8d39f8c884032de37728e') {
  throw new Error('A assinatura do vídeo publicado não confere.');
}
