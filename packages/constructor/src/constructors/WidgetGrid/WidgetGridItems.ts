import { computed, shallowRef, watch } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { WIDGET_BREAKPOINTS, WidgetCascade } from '../Widget'
import { WidgetGridLayout } from './WidgetGridLayout'
import type { WidgetGridSettings } from './WidgetGridSettings'

import type { WidgetBreakpoint, WidgetLevel, WidgetPlacement } from '../Widget'
import type {
  WidgetGridItem,
  WidgetGridMode,
  WidgetGridPreview,
  WidgetGridRenderItem,
  WidgetGridRules
} from './basicTypes'
import type { WidgetGridProps } from './props'
import type { WidgetGridEmits } from './types'

/** Names of the placement values / Названия значений положения */
const FIELDS = ['x', 'y', 'width', 'height'] as const

/** Names of the size values / Названия значений размера */
const SIZES = ['width', 'height'] as const

/** Values of a widget which are not set / Значения виджета, которые не заданы */
const DEFAULTS: WidgetPlacement = { width: 1, height: 1 }

/**
 * The list of the widgets: placement of every breakpoint and writing of the changes.
 * Works both with `v-model:list` and without it.
 *
 * Список виджетов: положение для каждой точки перелома и запись изменений.
 * Работает как с `v-model:list`, так и без него.
 */
export class WidgetGridItems {
  /** List changed by the user, shown until the parent passes other widgets / Список, изменённый пользователем, отображается, пока родитель не передаст другие виджеты */
  protected readonly changed = shallowRef<WidgetGridItem[]>()

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param settings getter returning the grid settings / функция, возвращающая настройки сетки
   * @param emits component event emitter / функция событий компонента
   */
  constructor(
    protected readonly props: Readonly<WidgetGridProps>,
    protected readonly settings: () => WidgetGridSettings,
    protected readonly emits?: ConstrEmit<WidgetGridEmits>
  ) {
    // A new array with the same widgets is not a change, so the edit survives a re-render of the parent
    // Новый массив с теми же виджетами не является изменением, поэтому правка переживает перерисовку родителя
    watch(
      () => [...(this.props.list ?? [])],
      (list, former) => {
        if (list.length !== former.length || list.some((item, index) => item !== former[index])) {
          this.changed.value = undefined
        }
      },
      { flush: 'sync' }
    )
  }

  /** Widgets prepared for rendering from the saved list / Виджеты, подготовленные к рендерингу из сохранённого списка */
  readonly rendered = computed<WidgetGridRenderItem[]>(() => {
    const [, ...higher] = this.getLevels()
    const base = this.getPlacements('base')
    const placements = higher.map(level => [level, this.getPlacements(level)] as const)

    return this.list.map((item, index) => ({
      item,
      index,
      placement: base.get(item.value) ?? {},
      adaptive: placements.length > 0
        ? Object.fromEntries(placements.map(([level, map]) => [level, map.get(item.value)]))
        : undefined
    }))
  })

  /**
   * Current list of the widgets.
   *
   * Текущий список виджетов.
   * @returns list of widgets / список виджетов
   */
  get list(): WidgetGridItem[] {
    return this.changed.value ?? this.props.list ?? []
  }

  /**
   * Checks whether the widgets are placed by their coordinates.
   *
   * Проверяет, размещаются ли виджеты по своим координатам.
   * @returns true for the manual modes / true для ручных режимов
   */
  isManual(): boolean {
    const mode = this.getMode()

    return mode === 'free' || mode === 'rows' || mode === 'compact'
  }

  /**
   * Returns a widget by its identifier.
   *
   * Возвращает виджет по идентификатору.
   * @param value identifier of the widget / идентификатор виджета
   * @returns widget / виджет
   */
  getItem(value: string): WidgetGridItem | undefined {
    return this.list.find(item => item.value === value)
  }

  /**
   * Returns the level of the layout which is shown on the active breakpoint.
   *
   * Возвращает уровень раскладки, отображаемой на активной точке перелома.
   * @param active active breakpoint / активная точка перелома
   * @returns declared level / объявленный уровень
   */
  getLevel(active: WidgetLevel): WidgetLevel {
    const order: WidgetLevel[] = ['base', ...WIDGET_BREAKPOINTS]
    const end = order.indexOf(active)

    return this.getLevels()
      .filter(level => order.indexOf(level) <= end)
      .pop() ?? 'base'
  }

  /**
   * Returns the levels which have their own settings or placement.
   *
   * Возвращает уровни, у которых есть собственные настройки или положение.
   * @returns declared levels from the narrowest / объявленные уровни от самого узкого
   */
  getLevels(): WidgetLevel[] {
    const list = this.list

    return [
      'base',
      ...WIDGET_BREAKPOINTS.filter(level => this.props.adaptive?.[level] || list.some(item => item.adaptive?.[level]))
    ]
  }

  /**
   * Returns the arrangement mode.
   *
   * Возвращает режим расположения.
   * @returns mode / режим
   */
  getMode(): WidgetGridMode {
    return this.props.mode ?? 'auto'
  }

  /**
   * Returns the placement of every widget on a level.
   *
   * Возвращает положение каждого виджета на уровне.
   * @param level adaptive level / адаптивный уровень
   * @returns placements by the identifier / положения по идентификатору
   */
  getPlacements(level: WidgetLevel): Map<string, WidgetPlacement> {
    const items = this.list.map(item => this.getResolved(item, level))

    if (!this.isManual()) {
      return new Map(items.map(item => [item.value, this.pick(item, SIZES)]))
    }

    const rules = this.getRules(level)

    if (!rules) {
      return new Map(items.map(item => [item.value, this.pick(item, FIELDS)]))
    }

    return new Map(
      WidgetGridLayout.arrange(items, rules)
        .map(box => [box.value, this.pick(box, FIELDS)])
    )
  }

  /**
   * Returns a widget with the values of a level.
   *
   * Возвращает виджет со значениями уровня.
   * @param item widget / виджет
   * @param level adaptive level / адаптивный уровень
   * @returns widget with resolved values / виджет с вычисленными значениями
   */
  getResolved(item: WidgetGridItem, level: WidgetLevel): WidgetGridItem {
    return WidgetCascade.resolve<WidgetGridItem>(item, item.adaptive, level)
  }

  /**
   * Returns the rules of the arrangement of a level.
   *
   * Возвращает правила расположения уровня.
   * @param level adaptive level / адаптивный уровень
   * @returns rules, or undefined while the columns are not measured / правила или undefined, пока колонки не измерены
   */
  getRules(level: WidgetLevel): WidgetGridRules | undefined {
    const columns = this.settings().getColumns(level)

    if (columns === undefined) {
      return undefined
    }

    return {
      mode: this.getMode(),
      columns,
      rows: this.settings().getRows(level),
      collision: this.props.collision ?? 'push'
    }
  }

  /**
   * Writes the result of editing into the list and informs the parent.
   *
   * Записывает результат редактирования в список и сообщает родителю.
   * @param preview result of editing / результат редактирования
   */
  save(preview: WidgetGridPreview): void {
    const list = this.toList(preview)
    const item = list.find(element => element.value === preview.value)

    this.changed.value = list
    this.emits?.('update:list', list)

    if (item) {
      this.emits?.('change', { type: preview.type, value: preview.value, item })
    }
  }

  /**
   * Builds the new list. Values are written into the edited level, and the wider breakpoints keep their former layout.
   *
   * Строит новый список. Значения записываются в редактируемый уровень, а более широкие точки перелома сохраняют прежнюю раскладку.
   * @param preview result of editing / результат редактирования
   * @returns new list / новый список
   */
  protected toList(preview: WidgetGridPreview): WidgetGridItem[] {
    const levels = this.getLevels()
    const higher = levels.slice(levels.indexOf(preview.level) + 1) as WidgetBreakpoint[]
    const former = higher.map(level => [level, this.getPlacements(level)] as const)

    return preview.list.map((item) => {
      const changes = this.getChanges(
        this.getResolved(item, preview.level),
        preview.placements.get(item.value)
      )

      if (!changes) {
        return item
      }

      let result = this.setPlacement(item, preview.level, changes)

      for (const [level, placements] of former) {
        const kept = this.getKept(item, level, changes, placements.get(item.value))

        if (kept) {
          result = this.setPlacement(result, level, kept)
        }
      }

      return result
    })
  }

  /**
   * Returns the values which differ from the saved ones.
   *
   * Возвращает значения, отличающиеся от сохранённых.
   * @param saved widget with the values of the level / виджет со значениями уровня
   * @param next new placement / новое положение
   * @returns changed values / изменённые значения
   */
  private getChanges(saved: WidgetGridItem, next: WidgetPlacement | undefined): WidgetPlacement | undefined {
    const changes: WidgetPlacement = {}

    for (const name of FIELDS) {
      const value = next?.[name]

      if (
        value !== undefined
        && WidgetGridLayout.toNumber(saved[name] ?? DEFAULTS[name]) !== WidgetGridLayout.toNumber(value)
      ) {
        changes[name] = value
      }
    }

    return Object.keys(changes).length > 0 ? changes : undefined
  }

  /**
   * Returns the former values of a wider breakpoint which would be replaced by the changes.
   *
   * Возвращает прежние значения более широкой точки перелома, которые были бы заменены изменениями.
   * @param item widget before the change / виджет до изменения
   * @param level wider breakpoint / более широкая точка перелома
   * @param changes changed values / изменённые значения
   * @param former placement of the breakpoint before the change / положение точки перелома до изменения
   * @returns values to keep / сохраняемые значения
   */
  private getKept(
    item: WidgetGridItem,
    level: WidgetBreakpoint,
    changes: WidgetPlacement,
    former: WidgetPlacement | undefined
  ): WidgetPlacement | undefined {
    const kept: WidgetPlacement = {}

    for (const name of FIELDS) {
      const value = former?.[name] ?? DEFAULTS[name]

      if (
        changes[name] !== undefined
        && item.adaptive?.[level]?.[name] === undefined
        && value !== undefined
      ) {
        kept[name] = value
      }
    }

    return Object.keys(kept).length > 0 ? kept : undefined
  }

  /**
   * Writes the values into the level of a widget.
   *
   * Записывает значения в уровень виджета.
   * @param item widget / виджет
   * @param level adaptive level / адаптивный уровень
   * @param placement written values / записываемые значения
   * @returns new widget / новый виджет
   */
  private setPlacement(item: WidgetGridItem, level: WidgetLevel, placement: WidgetPlacement): WidgetGridItem {
    if (level === 'base') {
      return { ...item, ...placement }
    }

    return {
      ...item,
      adaptive: {
        ...item.adaptive,
        [level]: { ...item.adaptive?.[level], ...placement }
      }
    }
  }

  /**
   * Leaves only the defined values of the placement.
   *
   * Оставляет только заданные значения положения.
   * @param source object with the values / объект со значениями
   * @param names names of the values / названия значений
   * @returns placement / положение
   */
  private pick(source: WidgetPlacement, names: readonly (keyof WidgetPlacement)[]): WidgetPlacement {
    const placement: WidgetPlacement = {}

    for (const name of names) {
      if (source[name] !== undefined) {
        placement[name] = source[name]
      }
    }

    return placement
  }
}
