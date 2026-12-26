import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartAxisDirection } from '../../types/chartTypes'
import type { ChartAxisPropsBasic } from './props'

/** Single formatted axis tick/label item ready for rendering / Один отформатированный элемент деления/подписи оси для рендеринга */
export type ChartAxisDisplayItem = {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** Formatted primary label / Отформатированная основная подпись */
  label: string
  /** Compact label for narrow viewports / Сокращённая подпись для узких экранов */
  labelShort: string
  /** Optional secondary label / Необязательная вторичная подпись */
  labelSecondary?: string
  /** CSS percentage position along the axis / Процентная позиция вдоль оси */
  position: `${number}%`
  /** High-priority label preserved during overlap collision detection / Приоритетная подпись, сохраняемая при устранении пересечений */
  priority: boolean
}

/** Explicit axis item override supplied directly via props / Явный элемент оси, передаваемый напрямую через props */
export type ChartAxisInputItem = {
  /** Unique identifier / Уникальный идентификатор */
  key?: string
  /** Display label (null hides item) / Отображаемая подпись (null скрывает элемент) */
  label?: string | number | null
  /** Compact label for narrow viewports / Сокращённая подпись для узких экранов */
  labelShort?: string
  /** Secondary label / Вторичная подпись */
  labelSecondary?: string
  /** CSS percentage position along axis / Процентная позиция вдоль оси */
  position: `${number}%`
  /** Whether to keep item visible during overlap checks / Сохранять ли элемент видимым при проверке пересечений */
  priority?: boolean
}

/** Component registry inclusion contract for ChartAxis / Контракт подключения компонента ChartAxis */
export type ChartAxisComponentInclude = {
  /** ChartAxis component / Компонент оси графика ChartAxis */
  chartAxis?: object
}

/** Properties inclusion contract for ChartAxis / Контракт свойств для включения ChartAxis */
export type ChartAxisPropsInclude<
  ChartAxis extends ChartAxisPropsBasic = ChartAxisPropsBasic
> = {
  /** Additional attributes passed to ChartAxis / Дополнительные атрибуты для ChartAxis */
  chartAxisAttrs?: ConstrBind<ChartAxis>
  /** Explicit axis direction override / Явное переопределение оси */
  axis?: ChartAxisDirection
}
