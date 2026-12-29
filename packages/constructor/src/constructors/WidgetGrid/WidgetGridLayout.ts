import { isFilledOrNumber } from '@dxtmisha/functional-basic'

import type {
  WidgetGridBox,
  WidgetGridCell,
  WidgetGridItem,
  WidgetGridMode,
  WidgetGridRules
} from './basicTypes'

/** Item with a box, but without a defined place / Элемент с прямоугольником, но без заданного места */
type WidgetGridWaiting = {
  box: WidgetGridBox
  x?: number
  y?: number
}

/**
 * Pure calculations of the widget layouts in cells: placement, collisions and compaction.
 *
 * Чистые расчёты раскладок виджетов в ячейках: размещение, столкновения и уплотнение.
 */
export class WidgetGridLayout {
  /**
   * Checks whether two boxes of different widgets overlap.
   *
   * Проверяет, накладываются ли прямоугольники разных виджетов.
   * @param first first box / первый прямоугольник
   * @param second second box / второй прямоугольник
   * @returns true if they overlap / true, если накладываются
   */
  static isCollide(first: WidgetGridBox, second: WidgetGridBox): boolean {
    return first.value !== second.value
      && first.x < second.x + second.width
      && second.x < first.x + first.width
      && first.y < second.y + second.height
      && second.y < first.y + first.height
  }

  /**
   * Returns all boxes overlapping the given one.
   *
   * Возвращает все прямоугольники, накладывающиеся на указанный.
   * @param boxes checked boxes / проверяемые прямоугольники
   * @param box given box / указанный прямоугольник
   * @returns overlapping boxes / накладывающиеся прямоугольники
   */
  static getColliders(boxes: WidgetGridBox[], box: WidgetGridBox): WidgetGridBox[] {
    return boxes.filter(item => this.isCollide(item, box))
  }

  /**
   * Returns the first box overlapping the given one.
   *
   * Возвращает первый прямоугольник, накладывающийся на указанный.
   * @param boxes checked boxes / проверяемые прямоугольники
   * @param box given box / указанный прямоугольник
   * @returns overlapping box / накладывающийся прямоугольник
   */
  static getCollision(boxes: WidgetGridBox[], box: WidgetGridBox): WidgetGridBox | undefined {
    return boxes.find(item => this.isCollide(item, box))
  }

  /**
   * Returns the number of occupied rows.
   *
   * Возвращает количество занятых строк.
   * @param boxes boxes of the layout / прямоугольники раскладки
   * @returns number of rows / количество строк
   */
  static getRows(boxes: WidgetGridBox[]): number {
    return boxes.reduce((rows, box) => Math.max(rows, box.y + box.height), 0)
  }

  /**
   * Builds a layout from the widgets of one level. Widgets without a place take the first free cells,
   * overlapping widgets are pushed down and the result is compacted according to the mode.
   *
   * Строит раскладку из виджетов одного уровня. Виджеты без места занимают первые свободные ячейки,
   * накладывающиеся виджеты сдвигаются вниз, результат уплотняется согласно режиму.
   * @param items widgets with values of one level / виджеты со значениями одного уровня
   * @param rules rules of the arrangement / правила расположения
   * @returns boxes in the order of the widgets / прямоугольники в порядке виджетов
   */
  static arrange(items: WidgetGridItem[], rules: WidgetGridRules): WidgetGridBox[] {
    const positioned: WidgetGridBox[] = []
    const waiting: WidgetGridWaiting[] = []

    for (const item of items) {
      const width = this.limit(this.toNumber(item.width) ?? 1, item.minWidth, item.maxWidth, rules.columns)
      const height = this.limit(this.toNumber(item.height) ?? 1, item.minHeight, item.maxHeight, rules.rows)
      const x = this.toNumber(item.x)
      const y = this.toNumber(item.y)
      const box: WidgetGridBox = {
        value: item.value,
        x: Math.min(x ?? 0, rules.columns - width),
        y: y ?? 0,
        width,
        height,
        static: Boolean(item.static)
      }

      if (x !== undefined && y !== undefined) {
        positioned.push(box)
      } else {
        waiting.push({ box, x: x === undefined ? undefined : box.x, y })
      }
    }

    const boxes = this.separate(positioned)

    for (const { box, x, y } of waiting) {
      boxes.push(this.findPlace(boxes, box, rules.columns, x, y))
    }

    return this.order(this.compact(boxes, rules.mode), items)
  }

  /**
   * Compacts the layout according to the mode.
   *
   * Уплотняет раскладку согласно режиму.
   * @param boxes boxes without overlaps / прямоугольники без наложений
   * @param mode arrangement mode / режим расположения
   * @returns compacted boxes / уплотнённые прямоугольники
   */
  static compact(boxes: WidgetGridBox[], mode: WidgetGridMode): WidgetGridBox[] {
    switch (mode) {
      case 'compact':
        return this.compactUp(boxes)
      case 'rows':
        return this.compactRows(boxes)
      default:
        return boxes
    }
  }

  /**
   * Looks for the first free place, row by row.
   *
   * Ищет первое свободное место, строка за строкой.
   * @param boxes occupied boxes / занятые прямоугольники
   * @param box placed box / размещаемый прямоугольник
   * @param columns number of columns / количество колонок
   * @param x fixed column / фиксированная колонка
   * @param y first checked row / первая проверяемая строка
   * @returns placed box / размещённый прямоугольник
   */
  static findPlace(
    boxes: WidgetGridBox[],
    box: WidgetGridBox,
    columns: number,
    x?: number,
    y?: number
  ): WidgetGridBox {
    const columnFrom = x ?? 0
    const columnTo = Math.max(columnFrom, x ?? columns - box.width)

    for (let row = y ?? 0; ; row++) {
      for (let column = columnFrom; column <= columnTo; column++) {
        const place = { ...box, x: column, y: row }

        if (!this.getCollision(boxes, place)) {
          return place
        }
      }
    }
  }

  /**
   * Keeps a size within the limits of the widget and of the grid. The grid limit has priority.
   *
   * Удерживает размер в пределах ограничений виджета и сетки. Ограничение сетки приоритетнее.
   * @param size requested size / запрошенный размер
   * @param min minimum size of the widget / минимальный размер виджета
   * @param max maximum size of the widget / максимальный размер виджета
   * @param limit available cells of the grid / доступные ячейки сетки
   * @returns allowed size / допустимый размер
   */
  static limit(size: number, min?: number, max?: number, limit?: number): number {
    let result = Math.max(size, min ?? 1, 1)

    if (max !== undefined) {
      result = Math.min(result, max)
    }

    if (limit !== undefined) {
      result = Math.min(result, limit)
    }

    return Math.max(result, 1)
  }

  /**
   * Moves a widget to another cell.
   *
   * Перемещает виджет в другую ячейку.
   * @param boxes boxes of the layout before the change / прямоугольники раскладки до изменения
   * @param value identifier of the widget / идентификатор виджета
   * @param cell requested cell / запрошенная ячейка
   * @param rules rules of the arrangement / правила расположения
   * @returns new layout, or undefined if the move is impossible / новая раскладка или undefined, если перемещение невозможно
   */
  static move(
    boxes: WidgetGridBox[],
    value: string,
    cell: WidgetGridCell,
    rules: WidgetGridRules
  ): WidgetGridBox[] | undefined {
    const box = boxes.find(item => item.value === value)

    if (!box || box.static) {
      return undefined
    }

    const lastRow = rules.rows === undefined ? Number.MAX_SAFE_INTEGER : Math.max(0, rules.rows - box.height)

    return this.apply(
      boxes,
      {
        ...box,
        x: Math.max(0, Math.min(cell.x, rules.columns - box.width)),
        y: Math.max(0, Math.min(cell.y, lastRow))
      },
      box,
      rules
    )
  }

  /**
   * Changes the size of a widget.
   *
   * Изменяет размер виджета.
   * @param boxes boxes of the layout before the change / прямоугольники раскладки до изменения
   * @param item widget with its size limits / виджет с его ограничениями размера
   * @param width requested width / запрошенная ширина
   * @param height requested height / запрошенная высота
   * @param rules rules of the arrangement / правила расположения
   * @returns new layout, or undefined if the change is impossible / новая раскладка или undefined, если изменение невозможно
   */
  static resize(
    boxes: WidgetGridBox[],
    item: WidgetGridItem,
    width: number,
    height: number,
    rules: WidgetGridRules
  ): WidgetGridBox[] | undefined {
    const box = boxes.find(element => element.value === item.value)

    if (!box || box.static) {
      return undefined
    }

    return this.apply(
      boxes,
      {
        ...box,
        width: this.limit(width, item.minWidth, item.maxWidth, rules.columns - box.x),
        height: this.limit(
          height,
          item.minHeight,
          item.maxHeight,
          rules.rows === undefined ? undefined : rules.rows - box.y
        )
      },
      box,
      rules
    )
  }

  /**
   * Converts a value of a property into a whole non-negative number.
   *
   * Преобразует значение свойства в целое неотрицательное число.
   * @param value value of the property / значение свойства
   * @returns number, or undefined if not set / число или undefined, если не задано
   */
  static toNumber(value: number | string | undefined): number | undefined {
    const number = Number(value)

    return isFilledOrNumber(value) && Number.isFinite(number)
      ? Math.max(0, Math.round(number))
      : undefined
  }

  /**
   * Puts the edited box into the layout and resolves the collisions.
   *
   * Ставит редактируемый прямоугольник в раскладку и разрешает столкновения.
   * @param boxes boxes before the change / прямоугольники до изменения
   * @param target new box of the edited widget / новый прямоугольник редактируемого виджета
   * @param origin box of the edited widget before the change / прямоугольник редактируемого виджета до изменения
   * @param rules rules of the arrangement / правила расположения
   * @returns new layout, or undefined if the change is impossible / новая раскладка или undefined, если изменение невозможно
   */
  protected static apply(
    boxes: WidgetGridBox[],
    target: WidgetGridBox,
    origin: WidgetGridBox,
    rules: WidgetGridRules
  ): WidgetGridBox[] | undefined {
    const collision = rules.collision ?? 'push'
    let others = boxes.filter(box => box.value !== target.value)
    const colliders = this.getColliders(others, target)

    if (
      colliders.some(box => box.static)
      || (collision === 'prevent' && colliders.length > 0)
    ) {
      return undefined
    }

    if (colliders.length > 0) {
      const swapped = collision === 'swap'
        ? this.swap(others, colliders, target, origin, rules.columns)
        : undefined

      if (swapped) {
        others = swapped
      } else if (rules.mode === 'compact') {
        others = this.lift(others, colliders, target)
      }
    }

    const result = this.compact(this.separate([...others, target], target), rules.mode)

    if (
      rules.rows !== undefined
      && this.getRows(result) > Math.max(rules.rows, this.getRows(boxes))
    ) {
      return undefined
    }

    return this.order(result, boxes)
  }

  /**
   * Removes completely empty rows.
   *
   * Удаляет полностью пустые строки.
   * @param boxes boxes of the layout / прямоугольники раскладки
   * @returns compacted boxes / уплотнённые прямоугольники
   */
  protected static compactRows(boxes: WidgetGridBox[]): WidgetGridBox[] {
    const used = new Set<number>()

    for (const box of boxes) {
      for (let row = box.y; row < box.y + box.height; row++) {
        used.add(row)
      }
    }

    const placed = boxes.filter(box => box.static)

    for (const box of this.sort(boxes.filter(item => !item.static))) {
      let empty = 0

      for (let row = 0; row < box.y; row++) {
        if (!used.has(row)) {
          empty++
        }
      }

      placed.push(this.pushDown(placed, { ...box, y: box.y - empty }))
    }

    return placed
  }

  /**
   * Pulls every widget up while the cells above it are free.
   *
   * Подтягивает каждый виджет вверх, пока ячейки над ним свободны.
   * @param boxes boxes of the layout / прямоугольники раскладки
   * @returns compacted boxes / уплотнённые прямоугольники
   */
  protected static compactUp(boxes: WidgetGridBox[]): WidgetGridBox[] {
    const placed = boxes.filter(box => box.static)

    for (const box of this.sort(boxes.filter(item => !item.static))) {
      const place = { ...box }

      while (place.y > 0 && !this.getCollision(placed, { ...place, y: place.y - 1 })) {
        place.y--
      }

      placed.push(this.pushDown(placed, place))
    }

    return placed
  }

  /**
   * Moves overlapped widgets above the edited one if there is room there,
   * so that dragging down swaps widgets in the compact mode.
   *
   * Переносит перекрытые виджеты над редактируемым, если там есть место,
   * чтобы перетаскивание вниз меняло виджеты местами в уплотняющем режиме.
   * @param boxes other boxes / остальные прямоугольники
   * @param colliders overlapped boxes / перекрытые прямоугольники
   * @param target box of the edited widget / прямоугольник редактируемого виджета
   * @returns other boxes after the move / остальные прямоугольники после переноса
   */
  protected static lift(
    boxes: WidgetGridBox[],
    colliders: WidgetGridBox[],
    target: WidgetGridBox
  ): WidgetGridBox[] {
    let result = boxes

    for (const collider of this.sort(colliders)) {
      const place = { ...collider, y: target.y - collider.height }

      if (place.y >= 0 && !this.getCollision([...result, target], place)) {
        result = result.map(box => box.value === place.value ? place : box)
      }
    }

    return result
  }

  /**
   * Returns the boxes in the order of the source list.
   *
   * Возвращает прямоугольники в порядке исходного списка.
   * @param boxes boxes of the layout / прямоугольники раскладки
   * @param source list defining the order / список, задающий порядок
   * @returns ordered boxes / упорядоченные прямоугольники
   */
  protected static order(boxes: WidgetGridBox[], source: { value: string }[]): WidgetGridBox[] {
    const map = new Map(boxes.map(box => [box.value, box]))

    return source.flatMap(item => map.get(item.value) ?? [])
  }

  /**
   * Moves a box down until it stops overlapping the placed ones.
   *
   * Сдвигает прямоугольник вниз, пока он не перестанет накладываться на размещённые.
   * @param placed placed boxes / размещённые прямоугольники
   * @param box moved box / сдвигаемый прямоугольник
   * @returns box without overlaps / прямоугольник без наложений
   */
  protected static pushDown(placed: WidgetGridBox[], box: WidgetGridBox): WidgetGridBox {
    const place = { ...box }
    let collision = this.getCollision(placed, place)

    while (collision) {
      place.y = collision.y + collision.height
      collision = this.getCollision(placed, place)
    }

    return place
  }

  /**
   * Removes overlaps: pinned widgets and the main widget stay, the others are pushed down.
   *
   * Устраняет наложения: закреплённые и главный виджеты остаются на месте, остальные сдвигаются вниз.
   * @param boxes boxes of the layout / прямоугольники раскладки
   * @param main box that must not be moved / прямоугольник, который нельзя сдвигать
   * @returns boxes without overlaps / прямоугольники без наложений
   */
  protected static separate(boxes: WidgetGridBox[], main?: WidgetGridBox): WidgetGridBox[] {
    const placed = boxes.filter(box => box.static && box.value !== main?.value)

    if (main) {
      placed.push(main)
    }

    for (const box of this.sort(boxes.filter(item => !item.static && item.value !== main?.value))) {
      placed.push(this.pushDown(placed, box))
    }

    return placed
  }

  /**
   * Sorts boxes from top to bottom and from the start of the row.
   *
   * Сортирует прямоугольники сверху вниз и от начала строки.
   * @param boxes sorted boxes / сортируемые прямоугольники
   * @returns sorted copy / отсортированная копия
   */
  protected static sort(boxes: WidgetGridBox[]): WidgetGridBox[] {
    return [...boxes].sort((first, second) => first.y - second.y || first.x - second.x)
  }

  /**
   * Puts the only overlapped widget on the former place of the edited one.
   *
   * Ставит единственный перекрытый виджет на прежнее место редактируемого.
   * @param boxes other boxes / остальные прямоугольники
   * @param colliders overlapped boxes / перекрытые прямоугольники
   * @param target new box of the edited widget / новый прямоугольник редактируемого виджета
   * @param origin former box of the edited widget / прежний прямоугольник редактируемого виджета
   * @param columns number of columns / количество колонок
   * @returns other boxes after the swap, or undefined if impossible / остальные прямоугольники после обмена или undefined, если невозможно
   */
  protected static swap(
    boxes: WidgetGridBox[],
    colliders: WidgetGridBox[],
    target: WidgetGridBox,
    origin: WidgetGridBox,
    columns: number
  ): WidgetGridBox[] | undefined {
    const [collider] = colliders

    if (!collider || colliders.length > 1) {
      return undefined
    }

    const place = {
      ...collider,
      x: Math.max(0, Math.min(origin.x, columns - collider.width)),
      y: origin.y
    }
    const rest = boxes.filter(box => box.value !== collider.value)

    if (this.getCollision([...rest, target], place)) {
      return undefined
    }

    return [...rest, place]
  }
}
