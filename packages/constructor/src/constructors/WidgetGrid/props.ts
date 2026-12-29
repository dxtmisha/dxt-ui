import type {
  TextWidgetHintPropsInclude,
  TextWidgetPositionPropsInclude,
  TextWidgetResizeHintPropsInclude,
  TextWidgetResizePropsInclude
} from '../../types/textTypes'
import type { WidgetPropsBasic, WidgetPropsInclude } from '../Widget'
import type {
  WidgetGridAdaptive,
  WidgetGridCollision,
  WidgetGridItem,
  WidgetGridSize
} from './basicTypes'

/** WidgetGrid design token properties / Свойства дизайн-токенов WidgetGrid */
type WidgetGridPropsToken = {
  // :type [!] System label / Системная метка
  editable?: boolean
  mode?: 'auto' | 'dense' | 'free' | 'rows' | 'compact'
  // :type [!] System label / Системная метка
}

/** Basic properties of the WidgetGrid component / Базовые свойства компонента WidgetGrid */
export type WidgetGridPropsBasic<
  WidgetProps extends WidgetPropsBasic = WidgetPropsBasic
> = TextWidgetHintPropsInclude
  & TextWidgetPositionPropsInclude
  & TextWidgetResizePropsInclude
  & TextWidgetResizeHintPropsInclude
  & WidgetPropsInclude<WidgetProps>
  & {
    /** Widgets of the grid, supports `v-model:list` / Виджеты сетки, поддерживает `v-model:list` */
    list?: WidgetGridItem[]

    /** Number of columns, `auto` fills the width with columns of `cellWidth` / Количество колонок, `auto` заполняет ширину колонками размера `cellWidth` */
    columns?: WidgetGridSize

    /** Number of rows; in the manual modes widgets cannot leave it / Количество строк; в ручных режимах виджеты не могут выйти за него */
    rows?: WidgetGridSize

    /** Minimum width of an automatic column in pixels / Минимальная ширина автоматической колонки в пикселях */
    cellWidth?: number | string

    /** Height of a row: pixels, a CSS length or `square` / Высота строки: пиксели, CSS-длина или `square` */
    cellHeight?: number | string

    /** Gap between the cells: pixels or a CSS length / Промежуток между ячейками: пиксели или CSS-длина */
    gap?: number | string

    /** Columns, rows and row height for breakpoints / Колонки, строки и высота строки для точек перелома */
    adaptive?: WidgetGridAdaptive

    /** Behavior when the edited widget overlaps others, in the manual modes / Поведение при наложении редактируемого виджета на другие, в ручных режимах */
    collision?: WidgetGridCollision

    /** CSS selector of the element inside a widget which starts dragging / CSS-селектор элемента внутри виджета, начинающего перетаскивание */
    dragHandle?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type WidgetGridProps = WidgetGridPropsBasic & WidgetGridPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsWidgetGrid = {
  ...{
    // :default [!] System label / Системная метка
    mode: 'auto'
    // :default [!] System label / Системная метка
  }
}
