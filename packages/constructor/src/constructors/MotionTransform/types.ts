import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmitsOpen } from '../../types/modelTypes'
import type { MotionTransformControlItem, MotionTransformEmitOptions } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MotionTransformComponents = {
  /** Close button component / Компонент кнопки закрытия */
  button?: object
}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MotionTransformEmits = ModelEmitsOpen & {
  /** Event triggered on transformation completion / Событие, вызываемое при завершении трансформации */
  transform: [
    event: Event | undefined,
    options: MotionTransformEmitOptions
  ]
  /** Lightweight transformation event / Облегченное событие трансформации */
  transformLite: [
    options: MotionTransformEmitOptions
  ]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MotionTransformExpose extends ConstrExpose<HTMLDivElement, object> {
  /**
   * Returns computed state indicating if component is shown or being prepared for display /
   * Возвращает вычисляемое состояние, указывающее отображается ли компонент или готовится к отображению
   */
  isShow(): boolean

  /** Returns state of window visibility / Возвращает состояние видимости окна */
  getOpen(): boolean

  /** Sets open state / Устанавливает состояние открытия */
  setOpen(open: boolean): void

  /** Transition to opening state / Переход в состояние открытия */
  toOpen(): void

  /** Transition to closing state / Переход в состояние закрытия */
  toClose(): void

  /** Toggles open state / Переключает состояние открытия */
  toggle(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MotionTransformSlots {
  /** Head slot for controls / Слот шапки для элементов управления */
  head?(props: MotionTransformControlItem): any
  /** Body slot for content / Слот тела для содержимого */
  body?(props: MotionTransformControlItem): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MotionTransformClasses = {
  /** Main class / Основной класс */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  context: string
  head: string
  body: string
  backdrop: string
  scrim: string
  clickNone: string
  close: string
  // :classes [!] System label / Системная метка
}
