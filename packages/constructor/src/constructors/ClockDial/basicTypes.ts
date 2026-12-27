import type { ConstrBind, ConstrStyles } from '@dxtmisha/functional'
import type { ClockDialProps } from './props'

/** Values excluded from selection: a list or a predicate / Значения, недоступные для выбора: список или предикат */
export type ClockDialDisabledValues = readonly number[] | ((value: number) => boolean)

/** Clock dial tick mark item data / Данные элемента деления/метки циферблата часов */
export type ClockDialMarkItem = {
  /** Display label / Отображаемая метка */
  name: string
  /** Rotation angle CSS string / CSS-строка угла поворота */
  rotate: string
  /** Inner section indicator for 24-hour mode / Индикатор внутренней секции для 24-часового режима */
  section: boolean
  /** Inline custom CSS styles / Пользовательские инлайн-стили CSS */
  style: ConstrStyles
  /** Numeric value / Числовое значение */
  value: number
  /** Disabled state / Состояние отключения */
  disabled: boolean
}

/** Clock dial mark slot payload data / Данные для слота деления/метки циферблата часов */
export type ClockDialMarkSlot = {
  /** Clock dial mark item configuration object / Объект конфигурации элемента метки циферблата */
  item: ClockDialMarkItem
}

/** Event payload item for ClockDial / Элемент полезной нагрузки события для ClockDial */
export type ClockDialEventItem = {
  /** Clock type / Тип часов */
  clock?: ClockDialProps['type']
  /** Selected clock mark item / Выбранный элемент метки часов */
  item?: ClockDialMarkItem
  /** Selected numeric value / Выбранное числовое значение */
  value?: number
}

/** ClockDial component inclusion type / Тип включения компонента ClockDial */
export type ClockDialComponentInclude = {
  /** ClockDial component configuration / Конфигурация компонента ClockDial */
  clockDial?: object
}

/**
 * Props for embedding ClockDial attributes inside another component.
 *
 * Свойства для встраивания атрибутов ClockDial в другой компонент.
 * @template ClockDial ClockDial props contract / контракт свойств ClockDial
 */
export type ClockDialPropsInclude<ClockDial extends ClockDialProps = ClockDialProps> = {
  /** Bound attributes passed directly to the ClockDial component / Атрибуты, передаваемые напрямую в компонент ClockDial */
  clockDialAttrs?: ConstrBind<ClockDial>
}
