import type { ConstrBind } from '@dxtmisha/functional'

import type { FormattedDatePropsBasic } from './props'

/** Month style or full Intl options / Стиль месяца или полные настройки Intl */
export type FormattedDateOptions = Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions

/** Component map for including the FormattedDate component / Карта компонентов для подключения компонента FormattedDate */
export type FormattedDateComponentInclude = {
  /** FormattedDate component configuration / Конфигурация компонента FormattedDate */
  formattedDate?: object
}

/** Props used to configure an embedded FormattedDate / Свойства для настройки встроенного FormattedDate */
export type FormattedDatePropsInclude<
  FormattedDate extends FormattedDatePropsBasic = FormattedDatePropsBasic
> = {
  /** Additional attributes for FormattedDate / Дополнительные атрибуты для FormattedDate */
  formattedDateAttrs?: ConstrBind<FormattedDate>
}
