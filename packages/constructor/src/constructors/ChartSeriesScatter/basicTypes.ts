import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartSeriesScatterPropsBasic } from './props'

/** Rendered scatter or bubble point descriptor / Описание отображаемой точки или пузырька */
export type ChartSeriesScatterPointItem = {
  /** Unique point key / Уникальный ключ точки */
  key: string
  /** CSS percentage X coordinate / Процентная координата X */
  percentX: `${number}%`
  /** CSS percentage Y coordinate / Процентная координата Y */
  percentY: `${number}%`
  /** Computed marker diameter in pixels / Вычисленный диаметр маркера в пикселях */
  sizePx: `${number}px`
  /** Whether the point is currently focused / Находится ли точка в фокусе */
  isFocus: boolean
  /** Optional individual marker palette override / Необязательная индивидуальная палитра маркера */
  palette?: string
}

/** Linear regression trend line endpoints in percentage coordinates / Конечные точки линии тренда в процентах */
export type ChartSeriesScatterTrendLine = {
  /** Start X percentage / Начальная координата X в процентах */
  x1: `${number}%`
  /** Start Y percentage / Начальная координата Y в процентах */
  y1: `${number}%`
  /** End X percentage / Конечная координата X в процентах */
  x2: `${number}%`
  /** End Y percentage / Конечная координата Y в процентах */
  y2: `${number}%`
}

/** Positioned scatter point label descriptor / Описание позиционированной подписи точки */
export type ChartSeriesScatterLabelItem = {
  /** Unique label key / Уникальный ключ подписи */
  key: string
  /** Formatted label text / Отформатированный текст подписи */
  label: string
  /** CSS percentage X coordinate / Процентная координата X */
  percentX: `${number}%`
  /** CSS percentage Y coordinate / Процентная координата Y */
  percentY: `${number}%`
  /** Marker diameter in pixels for label clearance offset / Диаметр маркера в пикселях для отступа подписи */
  sizePx: `${number}px`
  /** Whether this label stays visible under dense overlap checks / Сохранять ли подпись видимой при плотном наложении */
  priority: boolean
  /** Optional individual label palette override / Необязательная индивидуальная палитра подписи */
  palette?: string
}

/** Component registration map for embedding ChartSeriesScatter / Карта регистрации для встраивания ChartSeriesScatter */
export type ChartSeriesScatterComponentInclude = {
  /** ChartSeriesScatter component reference / Ссылка на компонент ChartSeriesScatter */
  chartSeriesScatter?: object
}

/** Props inclusion contract for parents forwarding ChartSeriesScatter attributes / Контракт свойств для родителей, передающих атрибуты ChartSeriesScatter */
export type ChartSeriesScatterPropsInclude<
  ChartSeriesScatter extends ChartSeriesScatterPropsBasic = ChartSeriesScatterPropsBasic
> = {
  /** Additional attributes forwarded to ChartSeriesScatter / Дополнительные атрибуты, передаваемые в ChartSeriesScatter */
  chartSeriesScatterAttrs?: ConstrBind<ChartSeriesScatter>
}
