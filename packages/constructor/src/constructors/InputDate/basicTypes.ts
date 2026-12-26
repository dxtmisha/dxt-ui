import type { ConstrBind } from '@dxtmisha/functional'

import type { CalendarValue } from '../Calendar'
import type { InputDateProps } from './props'
import type { InputDateExpose } from './types'

/** Component map for including InputDate / Карта компонентов для подключения InputDate */
export type InputDateComponentInclude = {
  /** InputDate component configuration / Конфигурация компонента InputDate */
  inputDate?: object
}

/** Events forwarded by InputDateInclude / События, пробрасываемые через InputDateInclude */
export type InputDateEmitsInclude = {
  /** Emitted when user confirms date selection / Генерируется при подтверждении выбора даты */
  confirm: [value: CalendarValue]
  /** Emitted when user cancels date selection / Генерируется при отмене выбора даты */
  cancel: []
}

/** Exposed API returned by InputDateInclude / Экспортируемое API, возвращаемое InputDateInclude */
export interface InputDateExposeInclude extends InputDateExpose {
  /** Returns the underlying InputDate component instance / Возвращает экземпляр компонента InputDate */
  getInputDateElement(): ConstrBind<InputDateExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded InputDate component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент InputDate.
 * @template InputDate InputDate props contract / контракт свойств InputDate
 */
export type InputDatePropsInclude<InputDate extends InputDateProps = InputDateProps> = {
  /** Additional attributes forwarded to InputDate / Дополнительные атрибуты, передаваемые в InputDate */
  inputDateAttrs?: ConstrBind<InputDate>
}
