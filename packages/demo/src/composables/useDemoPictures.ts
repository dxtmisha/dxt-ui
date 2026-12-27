/**
 * Deterministic pictures for the gallery demo pages. A labelled grid makes zooming and panning visible.
 *
 * Детерминированные изображения для демо-страниц галереи. Сетка с подписями делает заметными масштаб и перемещение.
 * @param number picture number / номер изображения
 * @param width picture width / ширина изображения
 * @param height picture height / высота изображения
 * @returns SVG data URL / SVG в виде data URL
 */
export const toDemoPicture = (number: number, width: number = 1600, height: number = 1000): string => {
  const hue = number * 47 % 360
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs><pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/></pattern></defs>
<rect width="100%" height="100%" fill="hsl(${hue} 55% 42%)"/>
<rect width="100%" height="100%" fill="url(#grid)"/>
<circle cx="${width / 2}" cy="${height / 2}" r="${Math.min(width, height) / 3}" fill="hsl(${(hue + 60) % 360} 60% 55%)"/>
<text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="${Math.min(width, height) / 4}" text-anchor="middle" dominant-baseline="central">${number}</text>
<text x="24" y="48" fill="#fff" font-family="sans-serif" font-size="28">${width} × ${height} · top left</text>
<text x="${width - 24}" y="${height - 24}" fill="#fff" font-family="sans-serif" font-size="28" text-anchor="end">bottom right</text>
</svg>`

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/**
 * Creates the list of gallery images with mixed proportions.
 *
 * Создаёт список изображений галереи с разными пропорциями.
 * @param count number of images / количество изображений
 * @returns gallery images / изображения галереи
 */
export const toDemoGallery = (count: number) => Array.from({ length: count }, (_item, index) => {
  const number = index + 1
  const vertical = number % 3 === 0

  return {
    key: `picture-${number}`,
    image: toDemoPicture(number, vertical ? 900 : 1600, vertical ? 1400 : 1000),
    thumbnail: toDemoPicture(number, 200, 200),
    alt: `Picture ${number}`,
    caption: number % 2 === 0 ? undefined : `Caption of picture ${number}`
  }
})
