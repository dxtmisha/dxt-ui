import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartGaugeSimpleList } from './basicTypes'

/** ChartGaugeSimple design token properties / Свойства дизайн-токенов ChartGaugeSimple */
type ChartGaugeSimplePropsToken = {
  // :type [!] System label / Системная метка
  shape?: 'arch' | 'semicircle' | 'circle'
  legendPosition?: 'bottom' | 'right'
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartGaugeSimple component / Базовые свойства компонента ChartGaugeSimple */
export type ChartGaugeSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** Single-gauge numeric value (used when `data` is omitted) / Значение для одиночного спидометра (если `data` не передан) */
    value?: number
    /** Scale minimum bound / Минимальная граница шкалы */
    min?: number
    /** Scale maximum bound / Максимальная граница шкалы */
    max?: number
    /** Optional target marker value for single-gauge mode / Целевое значение маркера для одиночного режима */
    target?: number
    /** Primary label for single-gauge mode / Подпись для одиночного режима */
    label?: string
    /** Unit suffix appended to formatted value (e.g. '%', 'ms') / Единица измерения, добавляемая к значению */
    unit?: string
    /** Palette override for single-gauge mode / Палитра для одиночного режима */
    palette?: string
    /** Multi-ring radial bar items / Элементы многокольцевого радиального прогресса */
    data?: ChartGaugeSimpleList
    /** Palette sequence cycled for rings omitting `palette` / Последовательность палитр для колец без `palette` */
    palettes?: readonly string[]
    /** Arc stroke thickness in viewBox units / Толщина дуги в единицах viewBox */
    strokeWidth?: number
    /** Radial gap between concentric rings in viewBox units / Зазор между концентрическими кольцами */
    ringGap?: number
    /** Use rounded arc stroke caps / Использовать скруглённые окончания дуг */
    rounded?: boolean
    /** Display legend for multi-ring mode (defaults to true when multiple rings exist) / Отображать легенду для многокольцевого режима */
    showLegend?: boolean
    /** Display percentage instead of raw value in center when `centerValue` is omitted / Показывать процент в центре */
    showPercent?: boolean
    /** Explicit primary value override in gauge center / Явное переопределение основного значения в центре */
    centerValue?: string | number
    /** Secondary label override in gauge center / Переопределение вторичной подписи в центре */
    centerLabel?: string
    /** Controlled active ring index / Управляемый индекс активного кольца */
    activeIndex?: number
    /** Enable pointer and keyboard ring highlighting and selection / Включить интерактивность */
    interactive?: boolean
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartGaugeSimpleProps = ChartGaugeSimplePropsBasic & ChartGaugeSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartGaugeSimple = {
  min: 0,
  max: 100,
  strokeWidth: 14,
  ringGap: 6,
  rounded: true,
  showLegend: true,
  interactive: true,
  ...{
    // :default [!] System label / Системная метка
    shape: 'arch',
    legendPosition: 'right',
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
