import type { ConstrBind } from '@dxtmisha/functional'

import type { InputTimeProps } from './props'
import type { InputTimeExpose } from './types'

/** Component map for including InputTime / Карта компонентов для подключения InputTime */
export type InputTimeComponentInclude = {
  /** InputTime component configuration / Конфигурация компонента InputTime */
  inputTime?: object
}

/** Events forwarded by InputTimeInclude / События, пробрасываемые через InputTimeInclude */
export type InputTimeEmitsInclude = {
  /** Emitted when user confirms time selection / Генерируется при подтверждении выбора времени */
  confirm: [value: string | undefined]
  /** Emitted when user cancels time selection / Генерируется при отмене выбора времени */
  cancel: []
}

/** Exposed API returned by InputTimeInclude / Экспортируемое API, возвращаемое InputTimeInclude */
export interface InputTimeExposeInclude extends InputTimeExpose {
  /** Returns the underlying InputTime component instance / Возвращает экземпляр компонента InputTime */
  getInputTimeElement(): ConstrBind<InputTimeExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded InputTime component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент InputTime.
 * @template InputTime InputTime props contract / контракт свойств InputTime
 */
export type InputTimePropsInclude<InputTime extends InputTimeProps = InputTimeProps> = {
  /** Additional attributes forwarded to InputTime / Дополнительные атрибуты, передаваемые в InputTime */
  inputTimeAttrs?: ConstrBind<InputTime>
}
