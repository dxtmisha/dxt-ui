import type { ConstrClass } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { CarouselComponentInclude } from '../Carousel'
import type { CollageBarComponentInclude } from '../CollageBar'
import type { GalleryThumbnailsComponentInclude } from '../GalleryThumbnails'
import type { IconComponentInclude } from '../Icon'
import type { ImageZoomComponentInclude } from '../ImageZoom'
import type { WindowComponentInclude, WindowEmitOptions } from '../Window'

import type { ModelEmitsOpen, ModelEmitsSelected } from '../../types/modelTypes'

import type { GalleryItem, GallerySlotCaption, GallerySlotControl } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type GalleryComponents = ButtonComponentInclude
  & CarouselComponentInclude
  & CollageBarComponentInclude
  & GalleryThumbnailsComponentInclude
  & IconComponentInclude
  & ImageZoomComponentInclude
  & WindowComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type GalleryEmits = ModelEmitsOpen
  & ModelEmitsSelected<number>
  & {
    change: [selected: number, item: GalleryItem | undefined]
    window: [options: WindowEmitOptions]
    zoom: [zoom: number]
  }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface GalleryExpose {
  /** Opens the gallery, optionally at a 1-based index / Открывает галерею, при необходимости на указанном номере */
  toOpen(index?: number): void
  /** Closes the gallery / Закрывает галерею */
  toClose(): void
  /** Returns whether the gallery is open / Возвращает, открыта ли галерея */
  getOpen(): boolean
  /** Returns the 1-based selected index / Возвращает номер выбранного изображения */
  getSelected(): number
  /** Selects an image by its 1-based index / Выбирает изображение по номеру */
  setSelected(selected: number): void
  /** Shows the next image / Показывает следующее изображение */
  next(): void
  /** Shows the previous image / Показывает предыдущее изображение */
  previous(): void
  /** Increases the scale by one step / Увеличивает масштаб на один шаг */
  zoomIn(): void
  /** Decreases the scale by one step / Уменьшает масштаб на один шаг */
  zoomOut(): void
  /** Restores the initial scale / Восстанавливает начальный масштаб */
  resetZoom(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface GallerySlots {
  control?(props: GallerySlotControl): any
  caption?(props: GallerySlotCaption): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type GalleryClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  window: string
  body: string
  toolbar: string
  counter: string
  actions: string
  download: string
  zoomOut: string
  zoomReset: string
  zoomIn: string
  hide: string
  close: string
  carousel: string
  slide: string
  file: string
  imageZoom: string
  caption: string
  galleryThumbnails: string
  // :classes [!] System label / Системная метка
}
