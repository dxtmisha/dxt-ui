import type { ConstrBind } from '@dxtmisha/functional'

import type { FormattedNumberPropsBasic } from './props'

/** Component map for including the FormattedNumber component / Карта компонентов для подключения компонента FormattedNumber */
export type FormattedNumberComponentInclude = {
  /** FormattedNumber component configuration / Конфигурация компонента FormattedNumber */
  formattedNumber?: object
}

/** Props used to configure an embedded FormattedNumber / Свойства для настройки встроенного FormattedNumber */
export type FormattedNumberPropsInclude<
  FormattedNumber extends FormattedNumberPropsBasic = FormattedNumberPropsBasic
> = {
  /** Additional attributes for FormattedNumber / Дополнительные атрибуты для FormattedNumber */
  formattedNumberAttrs?: ConstrBind<FormattedNumber>
}
