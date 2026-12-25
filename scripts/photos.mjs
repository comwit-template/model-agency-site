// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진(원래 비율 그대로)과 필름·목록에 쓰는 작은 사진(긴 변 720, `-s`).
//   node scripts/photos.mjs <원본 폴더>
// 원본 폴더: {모델 id}/{portrait,full,1,2,3…}.png, crew/{wide,tall}.png, studio/{empty,table,table-tall}.png, walk.png 같은 낱장
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
mkdirSync('public/site', { recursive: true })
const isPhoto = (name) => /\.(png|jpe?g|webp)$/.test(name) && !/^ref\d/.test(name)

async function make(file, name) {
  const photo = sharp(file).rotate()
  const out = `public/site/${name}`
  const large = await photo
    .clone()
    .resize(2000, 2000, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(`${out}.webp`)
  const small = await photo
    .clone()
    .resize(720, 720, { fit: 'inside' })
    .webp({ quality: 74, smartSubsample: true })
    .toFile(`${out}-s.webp`)
  const kb = (size) => `${Math.round(size / 1024)}KB`
  console.log(name, `${large.width}x${large.height}`, kb(large.size), kb(small.size))
}

for (const entry of readdirSync(source, { withFileTypes: true })) {
  const at = join(source, entry.name)
  if (entry.isDirectory())
    for (const file of readdirSync(at).filter(isPhoto))
      await make(join(at, file), `${entry.name}-${parse(file).name}`)
  else if (isPhoto(entry.name)) await make(at, parse(entry.name).name)
}
