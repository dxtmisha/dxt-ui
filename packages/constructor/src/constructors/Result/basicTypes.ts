import type { ConstrBind } from '@dxtmisha/functional'

import type { ResultPropsBasic } from './props'

/** Semantic status variant of the Result screen / Семантический статус экрана Result */
export type ResultStatus = 'success' | 'error' | 'warning' | 'info' | 'empty'

/** Component map for including the Result component / Карта компонентов для подключения компонента Result */
export type ResultComponentInclude = {
  /** Result component configuration / Конфигурация компонента Result */
  result?: object
}

/** Props used to configure an embedded Result / Свойства для настройки встроенного Result */
export type ResultPropsInclude<
  Result extends ResultPropsBasic = ResultPropsBasic
> = {
  /** Additional attributes for Result / Дополнительные атрибуты для Result */
  resultAttrs?: ConstrBind<Result>
}
