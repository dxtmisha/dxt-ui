import type { RouteLocationRaw } from 'vue-router'

/**
 * Value object for click events/ Объект значения для событий клика
 */
export type EventClickValue = {
  /** Event type/ Тип события */
  type: string
  /** Event value/ Значение события */
  value: any
  /** Additional event details/ Дополнительные детали события */
  detail: Record<string, any> | undefined
}

/**
 * Emits for click event handling/ События для обработки кликов
 */
export type EventClickEmits = {
  /** Full click event with MouseEvent/ Полное событие клика с MouseEvent */
  click: [
    event: MouseEvent,
    value: EventClickValue
  ]
  /** Lightweight click event/ Упрощённое событие клика */
  clickLite: [
    value: EventClickValue
  ]
  /** Navigation by the to property was requested/ Запрошен переход по свойству to */
  clickTo: [
    value: EventClickValue
  ]
}

/**
 * Exposed properties for click functionality/ Экспонируемые свойства для функциональности клика
 */
export interface EventClickExpose {
  /** Returns the click event value/ Возвращает значение события клика */
  getValue: () => EventClickValue['value'] | undefined
  /** Returns the click event detail/ Возвращает детали события клика */
  getDetail: () => EventClickValue['detail'] | undefined
}

/**
 * Props for click event handling/ Пропсы для обработки событий клика
 */
export type EventClickProps = {
  /** Navigation target (string or route object)/ Цель навигации (строка или объект роута) */
  to?: string | RouteLocationRaw
  /** Click event href/ Ссылка события клика */
  href?: string
  /** Click event value/ Значение события клика */
  value?: EventClickValue['value']
  /** Additional click event details/ Дополнительные детали события клика */
  detail?: EventClickValue['detail']
  /** Item index / Индекс элемента */
  index?: number | string
}
