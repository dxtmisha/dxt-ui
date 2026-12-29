import type { RouteLocationRaw } from 'vue-router'
import type { ConstrHrefProps } from '@dxtmisha/functional'

/**
 * Supported link target attribute values / Поддерживаемые значения атрибута target для ссылок
 */
export type EventClickTarget = '_blank' | '_self' | '_parent' | '_top' | (string & {})

/**
 * Resolved link bindings returned by EventClickInclude / Вычисленные привязки ссылки из EventClickInclude
 */
export type EventClickHrefProps = ConstrHrefProps & {
  /** Link target attribute / Атрибут target для ссылки */
  target?: EventClickTarget
  /** Link relationship attribute (automatically set to 'noopener noreferrer' for '_blank') / Атрибут rel ссылки */
  rel?: string
}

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
  /** Link target attribute (e.g. '_blank', '_self')/ Атрибут target для ссылки (например, '_blank', '_self') */
  target?: EventClickTarget
  /** Click event value/ Значение события клика */
  value?: EventClickValue['value']
  /** Additional click event details/ Дополнительные детали события клика */
  detail?: EventClickValue['detail']
  /** Item index / Индекс элемента */
  index?: number | string
}
