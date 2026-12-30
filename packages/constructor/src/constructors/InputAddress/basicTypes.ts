import type { ConstrBind } from '@dxtmisha/functional'

import type { InputAddressPropsBasic } from './props'

/** Component registry inclusion contract for InputAddress / Контракт подключения компонента InputAddress */
export type InputAddressComponentInclude = {
  /** InputAddress component / Компонент ввода адреса InputAddress */
  inputAddress?: object
}

/** Properties inclusion contract for InputAddress / Контракт свойств для включения InputAddress */
export type InputAddressPropsInclude<
  InputAddress extends InputAddressPropsBasic = InputAddressPropsBasic
> = {
  /** Additional attributes passed to InputAddress / Дополнительные атрибуты для InputAddress */
  inputAddressAttrs?: ConstrBind<InputAddress>
}
