// уменьшаем снимок, чтобы он помещался в память браузера
export async function shrink(file: File) {
  const img = await createImageBitmap(file)
  const k = Math.min(1, 900 / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = img.width * k; c.height = img.height * k
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.7)
}
