import type { ConstrBind } from '@dxtmisha/functional'

import type { InputLanguagePropsBasic } from './props'
import type { InputLanguageExpose } from './types'

/**
 * Interface for describing which components need to be connected for InputLanguage work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы InputLanguage.
 */
export type InputLanguageComponentInclude = {
  /** InputLanguage component configuration / Конфигурация компонента InputLanguage */
  inputLanguage?: object
}

/**
 * Exposed API returned by InputLanguageInclude.
 *
 * Экспортируемое API, возвращаемое InputLanguageInclude.
 */
export interface InputLanguageExposeInclude extends InputLanguageExpose {
  /** Returns the underlying InputLanguage component instance / Возвращает экземпляр компонента InputLanguage */
  getInputLanguageElement(): ConstrBind<InputLanguageExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded InputLanguage component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент InputLanguage.
 * @template InputLanguage InputLanguage props contract / контракт свойств InputLanguage
 */
export type InputLanguagePropsInclude<
  InputLanguage extends InputLanguagePropsBasic = InputLanguagePropsBasic
> = {
  /** Additional attributes forwarded to InputLanguage / Дополнительные атрибуты, передаваемые в InputLanguage */
  inputLanguageAttrs?: ConstrBind<InputLanguage>
}
