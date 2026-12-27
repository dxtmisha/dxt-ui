import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { ImageComponentInclude } from '../Image'

import type { ImageZoomDetail, ImageZoomSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ImageZoomComponents = ButtonComponentInclude
  & ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ImageZoomEmits = {
  'zoom': [detail: ImageZoomDetail]
  'update:zoom': [zoom: number]
  'update:modelZoom': [zoom: number]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ImageZoomExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the current scale / Возвращает текущий масштаб */
  getZoom(): number
  /** Checks whether the image is zoomed / Проверяет, увеличено ли изображение */
  isZoomed(): boolean
  /** Sets the scale / Устанавливает масштаб */
  setZoom(zoom: number): void
  /** Increases the scale by one step / Увеличивает масштаб на один шаг */
  zoomIn(): void
  /** Decreases the scale by one step / Уменьшает масштаб на один шаг */
  zoomOut(): void
  /** Restores the initial scale and position / Восстанавливает начальный масштаб и положение */
  reset(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ImageZoomSlots {
  default?(props: ImageZoomSlotData): any
  controls?(props: ImageZoomSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ImageZoomClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  viewport: string
  content: string
  image: string
  controls: string
  zoomOut: string
  zoomReset: string
  zoomIn: string
  // :classes [!] System label / Системная метка
}
