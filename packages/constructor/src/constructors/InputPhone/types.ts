import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { FieldComponentInclude, FieldSlotsInclude } from '../Field'
import type { InputPhoneDialCodeComponentInclude } from '../InputPhoneDialCode'
import type { MaskComponentInclude } from '../Mask'

import type { FieldBasicEmits, FieldBasicExpose } from '../../types/fieldTypes'
import type { ModelEmitsCountry, ModelEmitsDigits, ModelEmitsE164 } from '../../types/modelTypes'
import type { InputPhoneDetail } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputPhoneComponents = FieldComponentInclude
  & MaskComponentInclude
  & InputPhoneDialCodeComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputPhoneEmits
  = FieldBasicEmits
    & ModelEmitsCountry
    & ModelEmitsDigits
    & ModelEmitsE164

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface InputPhoneExpose extends FieldBasicExpose, ConstrExpose<HTMLElement, object> {
  /** Returns current phone metadata context / Возвращает текущий контекст метаданных телефона */
  getDetail: () => InputPhoneDetail
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface InputPhoneSlots extends FieldSlotsInclude {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputPhoneClasses = {
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
