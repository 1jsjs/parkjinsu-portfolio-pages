import { cp, mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');
// 새 사이트(첫 화면)와 옛 주소를 classic으로 넘기는 파일
const files = ['index.html', 'case.html', 'resume.html', 'portfolio.html', 'notes.html'];
// css·js·img·vendor는 새 사이트, classic은 이전 이력서형 사이트
const dirs = ['css', 'js', 'img', 'vendor', 'classic'];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of files) {
  await stat(path.join(root, file));
  await cp(path.join(root, file), path.join(output, file));
}
for (const dir of dirs) {
  await stat(path.join(root, dir));
  await cp(path.join(root, dir), path.join(output, dir), { recursive: true });
}
await writeFile(path.join(output, '.nojekyll'), '');
console.log(`Built ${files.length} pages and ${dirs.length} folders in ${output}`);
