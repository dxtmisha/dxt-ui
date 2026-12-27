import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ImageComponentInclude } from '../Image'

import type { ModelEmitsSelected } from '../../types/modelTypes'

import type { GalleryThumbnailsItem, GalleryThumbnailsSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type GalleryThumbnailsComponents = ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type GalleryThumbnailsEmits = ModelEmitsSelected<number>
  & {
    change: [selected: number, item: GalleryThumbnailsItem | undefined]
  }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface GalleryThumbnailsExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the 1-based selected index / Возвращает номер выбранного изображения */
  getSelected(): number
  /** Selects an image by its 1-based index / Выбирает изображение по номеру */
  setSelected(selected: number): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface GalleryThumbnailsSlots {
  item?(props: GalleryThumbnailsSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type GalleryThumbnailsClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  image: string
  // :classes [!] System label / Системная метка
}
