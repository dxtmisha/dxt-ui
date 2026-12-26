// ai-none

import { computed, type ComputedRef, mergeProps, type VNode } from 'vue'
import {
  type ConstrComponent,
  type ConstrItem,
  type DesignComponents,
  type DesignName,
  executeFunctionRef,
  getObjectNoUndefined,
  isArray,
  isObjectNotArray,
  isString,
  ListSelectedRef
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { TableRecordPropsInclude } from './basicTypes'
import type { TableRecordPropsBasic } from './props'
import type { TableRecordExpose, TableRecordSlots } from './types'

/**
 * TableRecordInclude class provides functionality for rendering table record items
 * within other components. It manages row-level configuration and component rendering.
 *
 * // @note
 * When extending this class:
 * - Place properties and event listeners that are static or change RARELY during the component's
 *   lifetime (such as style configurations, constant bindings, or callbacks) inside `toBinds()`.
 * - Merge properties that change FREQUENTLY/CONSTANTLY during runtime (such as active state,
 *   values, or open states) inside `getAttrs()` to ensure correct and optimal reactive updates.
 *
 * Класс TableRecordInclude предоставляет функциональность для рендеринга элементов записей таблицы
 * внутри других компонентов. Управляет конфигурацией на уровне строк и рендерингом компонентов.
 */
export class TableRecordInclude extends ComponentIncludeAbstract<
  TableRecordPropsInclude,
  TableRecordPropsBasic,
  TableRecordExpose,
  TableRecordSlots
> {
  /** Determines whether to initialize the element reference during binding / Определяет, нужно ли инициализировать ссылку на элемент при привязке */
  protected override readonly hasInitElement: boolean = false

  /** Component sub-name / Дополнительное имя компонента */
  protected readonly name: string = 'tableRecord'

  /** Property name for attributes / Имя свойства для атрибутов */
  protected readonly propsAttrsName = 'tableRecordAttrs'

  /** Lazy row selection index / Ленивый индекс выбранных строк */
  private selectionInstance?: ListSelectedRef

  /** Lazy reactive set of stickyTop row identifiers / Ленивый реактивный набор идентификаторов закреплённых сверху строк */
  private stickyTopInstance?: ComputedRef<Set<string> | undefined>

  /**
   * Constructor for TableRecordInclude.
   *
   * Конструктор для TableRecordInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra additional properties or attributes / дополнительные свойства или атрибуты
   * @param slots parent slots / родительские слоты
   * @param index unique index key for rendering / уникальный ключ индекса для рендеринга
   */
  constructor(
    props: ComponentIncludeProps<TableRecordPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, TableRecordPropsInclude>,
    extra?: ComponentIncludeExtra<TableRecordPropsBasic>,
    protected readonly slots?: ConstrItem,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Returns the unique key identifier for the table record item.
   * Resolves own scalar fields (`props.keyValue`, `item.index`, `item.value`) before falling back to `key`.
   *
   * Возвращает уникальный строковый ключ-идентификатор для элемента записи таблицы.
   * Разрешает собственные скалярные поля (`props.keyValue`, `item.index`, `item.value`) перед откатом к `key`.
   * @param key fallback index in the array / резервный индекс в массиве
   * @param item record item data / данные элемента записи
   * @returns unique key string / уникальная строка ключа
   */
  getKey(
    key: number | string,
    item?: unknown
  ): string {
    const props = this.getProps()

    if (isObjectNotArray(item)) {
      if (
        props.keyValue
        && Object.hasOwn(item, props.keyValue)
      ) {
        const customKey = this.resolveKeyValue(item[props.keyValue])

        if (customKey !== undefined) {
          return customKey
        }
      }

      if (Object.hasOwn(item, 'index')) {
        const indexKey = this.resolveKeyValue(item.index)

        if (indexKey !== undefined) {
          return indexKey
        }
      }

      if (Object.hasOwn(item, 'value')) {
        const valueKey = this.resolveKeyValue(item.value)

        if (valueKey !== undefined) {
          return valueKey
        }
      }
    }

    return String(key)
  }

  /**
   * Renders the table record.
   *
   * Рендерит запись таблицы.
   * @param key unique rendering key / уникальный ключ рендеринга
   * @param columns column list / список колонок
   * @param item row data object / объект данных строки
   * @param isHeader whether it is a header / является ли шапкой
   * @param attrs additional properties/attributes for this row / дополнительные свойства/атрибуты для этой строки
   * @returns rendered virtual node or undefined / отрендеренная виртуальная нода или undefined
   */
  readonly renderRecord = (
    key: string,
    columns: readonly string[],
    item?: unknown,
    isHeader?: boolean,
    attrs?: ComponentIncludeExtra<TableRecordPropsBasic>
  ): VNode | undefined => {
    if (this.components) {
      const props = this.getProps()
      const index = this.getKey(key, item)
      const rowAttrs = props.tableRowAttrs && Object.hasOwn(props.tableRowAttrs, index)
        ? props.tableRowAttrs[index]
        : undefined
      const extraAttrs = executeFunctionRef(attrs)
      const disabled = isObjectNotArray(item)
        && Object.hasOwn(item, 'disabled')
        && item.disabled !== undefined
        ? Boolean(item.disabled)
        : undefined

      return this.components.renderOne(
        this.name,
        mergeProps(
          getObjectNoUndefined({
            tableItemAttrs: props.tableItemAttrs,
            tableItemColumnAttrs: props.tableItemColumnAttrs,
            isSkeleton: props.isSkeleton,
            lazy: props.lazy,
            defaultHeight: props.defaultHeight
          }),
          this.getAttrs(),
          rowAttrs ?? {},
          getObjectNoUndefined({
            selected: props.selected !== undefined ? this.selection.has(index) : undefined,
            disabled,
            item,
            columns,
            isHeader,
            stickyTop: isArray(props.stickyTop) ? Boolean(this.stickyTop?.has(index)) : undefined,
            stickyLeft: props.stickyLeft,
            index
          }),
          extraAttrs ?? {}
        ),
        this.slots,
        index
      )
    }

    return undefined
  }

  /**
   * Creates the shared row selection index on first access.
   *
   * Создаёт общий индекс выбранных строк при первом обращении.
   * @returns row selection index / индекс выбранных строк
   */
  protected get selection(): ListSelectedRef {
    return this.selectionInstance ??= new ListSelectedRef(() => this.getProps().selected)
  }

  /**
   * Creates the shared `stickyTop` lookup set on first access for `O(1)` membership checks.
   *
   * Создаёт общий набор ключей `stickyTop` при первом обращении для проверок за `O(1)`.
   * @returns set of stickyTop keys or undefined / набор ключей stickyTop или undefined
   */
  protected get stickyTop(): Set<string> | undefined {
    this.stickyTopInstance ??= computed(() => {
      const stickyList = this.getProps().stickyTop

      return isArray(stickyList) && stickyList.length > 0
        ? new Set(stickyList)
        : undefined
    })

    return this.stickyTopInstance.value
  }

  /**
   * Resolves a scalar key candidate (non-empty string or finite number) to a string identifier.
   *
   * Преобразует скалярный кандидат ключа (непустую строку или конечное число) в строковый идентификатор.
   * @param value candidate key value / проверяемое значение ключа
   * @returns normalized string key or undefined / нормализованный строковый ключ или undefined
   */
  protected resolveKeyValue(value: unknown): string | undefined {
    if (isString(value) && value !== '') {
      return value
    }

    if (typeof value === 'number' && Number.isFinite(value)) {
      return String(value)
    }

    return undefined
  }
}
