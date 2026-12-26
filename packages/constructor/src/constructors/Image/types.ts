import { type ConstrClass, type ConstrExpose } from '@dxtmisha/functional'

import type { ImageEventData, ImageEventItem, ImageTypeItem } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ImageComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ImageEmits = {
  /** Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты */
  load: [image: ImageEventData]
  /** Event emitted when the rendered image element fails to load / Событие, вызываемое при ошибке загрузки элемента изображения */
  error: [event: Event]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export type ImageExpose = ConstrExpose<HTMLDivElement, {
  /** Current image type / Текущий тип изображения */
  getType: () => ImageTypeItem
  /** Data for the current source, including the loaded responsive candidate / Данные текущего источника, включая загруженный адаптивный вариант */
  getData: () => ImageEventItem
}>

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ImageSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ImageClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
