import type { ConstrBind } from '@dxtmisha/functional'

import type { IconPropsBasic } from '../Icon'
import type { FieldMessagePropsBasic } from '../FieldMessage'
import type { FieldLabelPropsBasic } from '../FieldLabel'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { ProgressPropsBasic } from '../Progress'

import type { AriaList } from '../../types/ariaTypes'
import type { FieldPropsBasic } from './props'
import type { FieldSlots } from './types'

/**
 * Control data passed to slots and subcomponents /
 * Данные управления, передаваемые в слоты и под-компоненты
 */
export type FieldControl = {
  /** Unique element identifier for binding label and input / Уникальный идентификатор элемента для связывания label и input */
  id: string
  /** CSS classes for the visible input area / CSS-классы для видимой зоны ввода */
  className: string
  /** CSS classes for the hidden native input element / CSS-классы для скрытого нативного элемента ввода */
  classHidden: string
  /** CSS classes applied when the field is focused / CSS-классы, применяемые при фокусировке на поле */
  classForFocus: string

  /** Native input bindings, including validation and description attributes / Атрибуты нативного поля, включая состояние валидации и связь с описанием */
  binds:
    Pick<AriaList, 'aria-invalid' | 'aria-describedby'>
    & {
      /** Unique ID / Уникальный идентификатор */
      'id': string
      /** Class name / Имя класса */
      'class': string
      /** Disabled state / Состояние отключения */
      'disabled'?: boolean
      /** Read-only state / Состояние «только для чтения» */
      'readonly'?: boolean
      /** Input identification attribute / Идентификационный атрибут ввода */
      'data-input': string
    }
}

/**
 * Interface for describing which components need to be connected for Field work /
 * Интерфейс для описания, какие компоненты надо подключить для работы Field
 */
export type FieldComponentInclude = {
  /** Field component configuration / Конфигурация компонента поля */
  field?: object
}

/**
 * Type describing available slots for Field /
 * Тип, описывающий доступные слоты для Field
 */
export interface FieldSlotsInclude extends Omit<FieldSlots, 'default'> {
}

/**
 * Properties that can be passed to FieldInclude /
 * Свойства, которые можно передать в FieldInclude
 */
export type FieldPropsInclude<
  Icon extends IconPropsBasic = IconPropsBasic,
  Field extends FieldPropsBasic = FieldPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic
> = Omit<
  FieldPropsBasic<Icon, FieldLabel, FieldMessage, FieldCounter, Progress>,
  // Status
  | 'disabledPrevious'
  | 'disabledNext'

  // Value
  | 'to'
  | 'value'
  | 'maxlength'

  // Style
  | 'cancelShow'
  | 'counter'
  | 'counterTemplate'
  | 'counterTop'
  | 'iconArrowLeft'
  | 'iconArrowRight'
  | 'iconPlus'
  | 'iconMinus'
  | 'iconClose'
>
& {
  /** Whether the field is focused / Сфокусировано ли поле */
  focus?: boolean
  /** Whether the field is selected / Выбрано ли поле */
  selected?: boolean
  /** Whether the field is read-only / Находится ли поле в режиме «только для чтения» */
  readonly?: boolean
  /** Whether the field is disabled / Отключено ли поле */
  disabled?: boolean

  /** Alignment of content in the field / Выравнивание контента в поле */
  align?: 'center' | 'right' | 'left'

  /** Cancellation behavior / Поведение отмены */
  cancel?: 'auto' | 'always' | 'none'
  /** Additional attributes for the Field component / Дополнительные атрибуты для компонента поля */
  fieldAttrs?: ConstrBind<Field>
}
