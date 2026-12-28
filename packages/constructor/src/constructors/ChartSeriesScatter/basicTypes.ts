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
  /** Whether this label stays visible under dense overlap checks / Сохранять ли подпись видимой при плотном наложении */
  priority: boolean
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
