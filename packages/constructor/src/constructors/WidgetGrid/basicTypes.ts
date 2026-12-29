import type {
  WidgetAdaptive,
  WidgetBreakpoint,
  WidgetLevel,
  WidgetPlacement
} from '../Widget'

/**
 * Arrangement mode of the widget grid:
 * `auto` - CSS places widgets one after another in the order of the list;
 * `dense` - as `auto`, but later widgets fill earlier holes;
 * `free` - every widget stands where it is put;
 * `rows` - as `free`, but completely empty rows are removed;
 * `compact` - as `free`, but widgets are pulled up to the free cells.
 *
 * Режим расположения сетки виджетов:
 * `auto` - CSS расставляет виджеты друг за другом в порядке списка;
 * `dense` - как `auto`, но следующие виджеты заполняют пропуски выше;
 * `free` - каждый виджет стоит там, куда его поставили;
 * `rows` - как `free`, но полностью пустые строки удаляются;
 * `compact` - как `free`, но виджеты подтягиваются вверх на свободные ячейки.
 */
export type WidgetGridMode = 'auto' | 'dense' | 'free' | 'rows' | 'compact'

/**
 * Behavior when an edited widget overlaps others.
 *
 * Поведение, когда редактируемый виджет накладывается на другие.
 */
export type WidgetGridCollision = 'push' | 'swap' | 'prevent'

/** Kind of the change of a widget / Вид изменения виджета */
export type WidgetGridAction = 'move' | 'resize'

/** Number of columns or rows / Количество колонок или строк */
export type WidgetGridSize = number | 'auto'

/** Widget of the grid / Виджет сетки */
export type WidgetGridItem = WidgetPlacement & {
  /** Unique identifier / Уникальный идентификатор */
  value: string
  /** Accessible name of the widget / Доступное название виджета */
  label?: string
  /** Place and size overrides for breakpoints / Переопределения места и размера для точек перелома */
  adaptive?: WidgetAdaptive
  /** Minimum width in columns / Минимальная ширина в колонках */
  minWidth?: number
  /** Maximum width in columns / Максимальная ширина в колонках */
  maxWidth?: number
  /** Minimum height in rows / Минимальная высота в строках */
  minHeight?: number
  /** Maximum height in rows / Максимальная высота в строках */
  maxHeight?: number
  /** The widget is pinned: it cannot be changed and is not pushed by others / Виджет закреплён: его нельзя изменить и другие его не сдвигают */
  static?: boolean
  /** Forbids moving by the user / Запрещает перемещение пользователем */
  noMove?: boolean
  /** Forbids resizing by the user / Запрещает изменение размера пользователем */
  noResize?: boolean
  /** Keeps the content available during editing, for example for a nested grid / Оставляет содержимое доступным при редактировании, например для вложенной сетки */
  contentActive?: boolean
}

/** Settings of the grid that can differ between breakpoints / Настройки сетки, которые могут различаться между точками перелома */
export type WidgetGridView = {
  /** Number of columns / Количество колонок */
  columns?: WidgetGridSize
  /** Number of rows / Количество строк */
  rows?: WidgetGridSize
  /** Height of a row: pixels, a CSS length or `square` / Высота строки: пиксели, CSS-длина или `square` */
  cellHeight?: number | string
}

/** Grid settings overrides for breakpoints / Переопределения настроек сетки для точек перелома */
export type WidgetGridAdaptive = Partial<Record<WidgetBreakpoint, WidgetGridView>>

/** Position of a cell or a size in cells / Позиция ячейки или размер в ячейках */
export type WidgetGridCell = {
  x: number
  y: number
}

/** Calculated rectangle of a widget in cells / Вычисленный прямоугольник виджета в ячейках */
export type WidgetGridBox = WidgetGridCell & {
  /** Identifier of the widget / Идентификатор виджета */
  value: string
  /** Number of occupied columns / Количество занимаемых колонок */
  width: number
  /** Number of occupied rows / Количество занимаемых строк */
  height: number
  /** The widget is pinned / Виджет закреплён */
  static?: boolean
}

/** Rules for arranging boxes / Правила расположения прямоугольников */
export type WidgetGridRules = {
  /** Arrangement mode / Режим расположения */
  mode: WidgetGridMode
  /** Number of columns / Количество колонок */
  columns: number
  /** Limit of rows, if set / Ограничение строк, если задано */
  rows?: number
  /** Collision behavior / Поведение при столкновении */
  collision?: WidgetGridCollision
}

/** Widget prepared for rendering / Виджет, подготовленный к рендерингу */
export type WidgetGridRenderItem = {
  /** Widget of the list / Виджет списка */
  item: WidgetGridItem
  /** Index in the rendering order / Индекс в порядке отрисовки */
  index: number
  /** Base placement / Базовое положение */
  placement: WidgetPlacement
  /** Placement overrides for breakpoints / Переопределения положения для точек перелома */
  adaptive?: WidgetAdaptive
}

/** Sizes of the grid cells measured in the DOM / Размеры ячеек сетки, измеренные в DOM */
export type WidgetGridMetrics = {
  /** Number of columns / Количество колонок */
  columns: number
  /** Width of a column in pixels / Ширина колонки в пикселях */
  columnWidth: number
  /** Height of a row in pixels / Высота строки в пикселях */
  rowHeight: number
  /** Gap between columns in pixels / Промежуток между колонками в пикселях */
  columnGap: number
  /** Gap between rows in pixels / Промежуток между строками в пикселях */
  rowGap: number
  /** Position of the grid body in the window / Положение тела сетки в окне */
  rect: DOMRect
  /** Direction of writing is right to left / Направление письма справа налево */
  isRtl: boolean
}

/** Data of an executed change / Данные выполненного изменения */
export type WidgetGridChange = {
  /** Kind of the change / Вид изменения */
  type: WidgetGridAction
  /** Identifier of the widget / Идентификатор виджета */
  value: string
  /** Widget after the change / Виджет после изменения */
  item: WidgetGridItem
}

/** Temporary state of the grid while a widget is edited / Временное состояние сетки во время редактирования виджета */
export type WidgetGridPreview = {
  /** Identifier of the edited widget / Идентификатор редактируемого виджета */
  value: string
  /** Kind of the change / Вид изменения */
  type: WidgetGridAction
  /** Level of the layout being edited / Уровень редактируемой раскладки */
  level: WidgetLevel
  /** List in the previewed order / Список в предпросматриваемом порядке */
  list: WidgetGridItem[]
  /** Previewed placement of the widgets by their identifier / Предпросматриваемое положение виджетов по идентификатору */
  placements: Map<string, WidgetPlacement>
}

/** Position of the dragged widget inside the grid body in pixels / Положение перетаскиваемого виджета внутри тела сетки в пикселях */
export type WidgetGridDragStyle = {
  left: number
  top: number
  width: number
  height: number
}

/** Data of the slot with the content of a widget / Данные слота с содержимым виджета */
export type WidgetGridSlotData = {
  /** Widget of the list / Виджет списка */
  item: WidgetGridItem
  /** Index in the rendering order / Индекс в порядке отрисовки */
  index: number
  /** The grid is being edited / Сетка редактируется */
  editable: boolean
}
