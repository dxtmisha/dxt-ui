/** Photos of an external source with mixed proportions / Фотографии из внешнего источника с разными пропорциями */
const DEMO_PICTURES = [
  'https://picsum.photos/id/10/1600/1000',
  'https://picsum.photos/id/11/1600/1000',
  'https://picsum.photos/id/29/900/1400',
  'https://picsum.photos/id/15/1600/1000',
  'https://picsum.photos/id/28/1600/1000',
  'https://picsum.photos/id/64/900/1400'
]

/**
 * Returns a photo for the gallery demo pages. The photos repeat when the number exceeds their count.
 *
 * Возвращает фотографию для демо-страниц галереи. Фотографии повторяются, когда номер больше их количества.
 * @param number picture number / номер изображения
 * @returns picture URL / адрес изображения
 */
export const toDemoPicture = (number: number): string => DEMO_PICTURES[(number - 1) % DEMO_PICTURES.length]!

/**
 * Creates the list of gallery images.
 *
 * Создаёт список изображений галереи.
 * @param count number of images / количество изображений
 * @returns gallery images / изображения галереи
 */
export const toDemoGallery = (count: number) => Array.from({ length: count }, (_item, index) => {
  const number = index + 1

  return {
    key: `picture-${number}`,
    image: toDemoPicture(number),
    alt: `Picture ${number}`,
    caption: number % 2 === 0 ? undefined : `Caption of picture ${number}`
  }
})
