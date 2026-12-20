// Converte as fotos originais de data/ em WebP otimizados para src/assets/img/.
// Uso: node scripts/optimize-images.mjs
import { mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import heicConvert from 'heic-convert'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, 'data')
const out = path.join(root, 'src', 'assets', 'img')

const jobs = [
  { file: 'ender-teknisa-awards.jpeg', name: 'ender-awards', width: 1000 },
  { file: 'ender-terno.jpg', name: 'ender-suit', width: 1000 },
  { file: 'ender-home-office.jpg', name: 'ender-setup', width: 1400 },
  { file: 'ender-trabalhando.jpg', name: 'team-lab', width: 1920 },
  // Selfie no escritório (suporte N2): corta o teto e mantém rosto + monitor
  { file: 'IMG_4731.heic', name: 'ender-office', width: 1000, crop: { top: 0.3, height: 0.6 } },
  // Em campo com o Face Eye, ao lado do totem/tablet
  { file: 'ender-faceeye-em-campo.jpeg', name: 'ender-field', width: 720 },
]

// Maior retângulo alinhado aos eixos dentro de um retângulo w×h girado por `angle` (radianos).
function innerRect(w, h, angle) {
  const sin = Math.abs(Math.sin(angle))
  const cos = Math.abs(Math.cos(angle))
  const long = Math.max(w, h)
  const short = Math.min(w, h)
  let wr
  let hr
  if (short <= 2 * sin * cos * long || Math.abs(sin - cos) < 1e-10) {
    const x = 0.5 * short
    ;[wr, hr] = w >= h ? [x / sin, x / cos] : [x / cos, x / sin]
  } else {
    const cos2 = cos * cos - sin * sin
    wr = (w * cos - h * sin) / cos2
    hr = (h * cos - w * sin) / cos2
  }
  return { width: Math.floor(wr), height: Math.floor(hr) }
}

async function straighten(buffer, degrees) {
  const { width: w, height: h } = await sharp(buffer).metadata()
  const rotated = await sharp(buffer).rotate(degrees, { background: '#000' }).toBuffer()
  const { width: rw, height: rh } = await sharp(rotated).metadata()
  const inner = innerRect(w, h, (degrees * Math.PI) / 180)
  return sharp(rotated)
    .extract({
      left: Math.round((rw - inner.width) / 2),
      top: Math.round((rh - inner.height) / 2),
      width: inner.width,
      height: inner.height,
    })
    .toBuffer()
}

async function load(file) {
  const buffer = await readFile(path.join(src, file))
  if (file.toLowerCase().endsWith('.heic')) {
    return Buffer.from(await heicConvert({ buffer, format: 'JPEG', quality: 0.92 }))
  }
  return buffer
}

await mkdir(out, { recursive: true })

for (const job of jobs) {
  const input = await load(job.file)
  const target = path.join(out, `${job.name}.webp`)
  let image = sharp(await sharp(input).rotate().toBuffer())
  if (job.crop) {
    const { width, height } = await image.metadata()
    image = image.extract({
      left: 0,
      top: Math.round(height * job.crop.top),
      width,
      height: Math.round(height * job.crop.height),
    })
  }
  if (job.straighten) {
    image = sharp(await straighten(await image.toBuffer(), job.straighten))
  }
  const info = await image
    .resize({ width: job.width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(target)
  console.log(`${job.name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
}

// Capturas do Capitalis (repo capitalis-frontend, docs/screenshots/)
const capOut = path.join(out, 'capitalis')
await mkdir(capOut, { recursive: true })
for (const name of ['dashboard-dark', 'dashboard', 'card', 'goals', 'movements', 'accounts', 'mobile']) {
  const info = await sharp(path.join(src, 'capitalis', `${name}.png`))
    .resize({ width: name === 'mobile' ? 420 : 1440, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(capOut, `${name}.webp`))
  console.log(`capitalis/${name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
}

// Logos das empresas (data/empresas/): corta a margem transparente e mantém o alfa.
// No site viram uma "máscara" pintada em cinza/lima, então a cor original não importa.
const logoOut = path.join(out, 'empresas')
await mkdir(logoOut, { recursive: true })
for (const name of ['teknisa', 'aiko', 'salta', 'cogna']) {
  const info = await sharp(path.join(src, 'empresas', `${name}.png`))
    .trim({ threshold: 1 })
    .resize({ height: 96, withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(path.join(logoOut, `${name}.webp`))
  console.log(`empresas/${name}.webp  ${info.width}x${info.height}  ratio ${(info.width / info.height).toFixed(2)}`)
}

// Avatar circular pequeno a partir do retrato de terno
const avatar = await sharp(await load('ender-terno.jpg'))
  .rotate()
  .extract({ left: 320, top: 30, width: 230, height: 230 })
  .resize(128, 128)
  .webp({ quality: 80 })
  .toFile(path.join(out, 'ender-avatar.webp'))
console.log(`ender-avatar.webp  ${avatar.width}x${avatar.height}`)
