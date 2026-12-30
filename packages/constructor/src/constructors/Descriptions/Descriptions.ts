import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  type ConstrStyles,
  DesignLogicAbstract,
  isFunction,
  isNull
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { TextInclude } from '../../classes/TextInclude'
import { type SkeletonClassesList, SkeletonInclude } from '../Skeleton'

import { DescriptionsCopy } from './DescriptionsCopy'
import { DescriptionsSchema } from './DescriptionsSchema'

import type { AriaList } from '../../types/ariaTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'
import type { DescriptionsItem, DescriptionsSlotData } from './basicTypes'
import type { DescriptionsProps } from './props'
import type {
  DescriptionsComponents,
  DescriptionsEmits,
  DescriptionsSlots
} from './types'

/** Minimum supported grid columns / Минимальное поддерживаемое количество колонок сетки */
const MIN_COLUMNS = 1

/** Maximum supported grid columns / Максимальное поддерживаемое количество колонок сетки */
const MAX_COLUMNS = 6

/** Descriptions dependency constructors type / Тип конструкторов зависимостей Descriptions */
export type DescriptionsConstructors = {
  /** Clipboard copy manager constructor / Конструктор менеджера копирования */
  copy: typeof DescriptionsCopy
  /** Description manager constructor / Конструктор менеджера описания */
  description: typeof DescriptionInclude
  /** Label manager constructor / Конструктор менеджера заголовка */
  label: typeof LabelInclude
  /** Microdata constructor / Конструктор микроразметки */
  schema: typeof DescriptionsSchema
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Descriptions orchestrator class displaying key-value specifications and order details.
 *
 * Класс-оркестратор Descriptions для отображения характеристик товара и деталей заказа.
 */
export class Descriptions extends DesignLogicAbstract<
  HTMLDivElement,
  DescriptionsComponents,
  DescriptionsEmits,
  DescriptionsSlots,
  DescriptionsProps,
  DescriptionsConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<DescriptionsConstructors> = {
    copy: {
      item: DescriptionsCopy,
      parameters: () => [this.emits]
    },
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.getLabelSlots()),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        true,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    schema: {
      item: DescriptionsSchema,
      canCreate: () => DescriptionsSchema.is(this.props),
      parameters: () => [
        this.props,
        this.slots
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classText']
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * ARIA attributes for the root container.
   *
   * ARIA-атрибуты для корневого контейнера.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    if (this.props.ariaLabel) {
      return {
        ...AriaStaticInclude.role('region'),
        ...AriaStaticInclude.label(this.props.ariaLabel)
      }
    }

    const labelId = this.callInstance('label', item => (item.is ? item.id : undefined))

    return labelId
      ? {
          ...AriaStaticInclude.role('region'),
          ...AriaStaticInclude.labelledby(labelId)
        }
      : {}
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Dynamic styles specifying the grid column count.
   *
   * Динамические стили, задающие количество колонок сетки.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    const columns = this.getColumns()

    return {
      [this.naming.getStyle('columns')]: String(columns)
    }
  }

  /**
   * Checks whether the given item is currently marked as copied.
   *
   * Проверяет, отмечена ли запись как скопированная.
   * @param item entry data / данные записи
   * @param index entry index / индекс записи
   * @returns true if copied / true, если скопирована
   */
  isItemCopied(item: DescriptionsItem, index: number): boolean {
    if (!item.copyable) {
      return false
    }

    return this.callInstanceBoolean('copy', copy => copy.isCopied(this.getItemKey(item, index)))
  }

  /**
   * Returns the clamped grid column count (1..6).
   *
   * Возвращает ограниченное количество колонок сетки (1..6).
   * @returns column count / количество колонок
   */
  getColumns(): number {
    const columnsValue = Number(this.props.columns ?? MIN_COLUMNS)

    if (!Number.isFinite(columnsValue)) {
      return MIN_COLUMNS
    }

    return Math.min(MAX_COLUMNS, Math.max(MIN_COLUMNS, Math.floor(columnsValue)))
  }

  /**
   * Returns bindings for an item's copy button.
   *
   * Возвращает привязки для кнопки копирования записи.
   * @param item entry data / данные записи
   * @param index entry index / индекс записи
   * @returns button bindings / привязки кнопки
   */
  getCopyBinds(item: DescriptionsItem, index: number): ConstrBind {
    const copied = this.isItemCopied(item, index)
    const text = this.i('text')
    const baseLabel = copied ? text.copiedClipboard : text.copy
    const itemLabel = item.label?.trim()
    const ariaLabel = baseLabel && itemLabel
      ? `${baseLabel}: ${itemLabel}`
      : baseLabel

    return {
      type: 'button',
      ...AriaStaticInclude.label(ariaLabel),
      onClick: () => {
        void this.i('copy').copy(this.getItemKey(item, index), item)
      }
    }
  }

  /**
   * Returns a stable key for a Descriptions entry.
   *
   * Возвращает стабильный ключ для записи Descriptions.
   * @param item entry data / данные записи
   * @param index entry index / индекс записи
   * @returns stable item key / стабильный ключ записи
   */
  getItemKey(item: DescriptionsItem, index: number): string | number {
    return item.key ?? `${index}-${item.label}`
  }

  /**
   * Computes the zero-based visual grid row index for each visible entry, accounting for column spans.
   *
   * Вычисляет визуальный индекс строки сетки (с 0) для каждой видимой записи с учётом объединения колонок.
   * @param items visible items array / массив видимых записей
   * @returns array of row indices / массив индексов строк
   */
  getItemRowIndices(items: readonly DescriptionsItem[]): number[] {
    const columns = this.getColumns()
    const rows: number[] = []
    let currentRow = 0
    let currentColumn = 0

    for (const entry of items) {
      const effectiveSpan = this.getItemSpan(entry, columns)

      if (currentColumn > 0 && currentColumn + effectiveSpan > columns) {
        currentRow += 1
        currentColumn = 0
      }

      rows.push(currentRow)
      currentColumn += effectiveSpan

      if (currentColumn >= columns) {
        currentRow += 1
        currentColumn = 0
      }
    }

    return rows
  }

  /**
   * Returns visible entries excluding items with `hide: true`.
   *
   * Возвращает видимые записи без элементов с `hide: true`.
   * @returns visible items array / массив видимых записей
   */
  getItems(): DescriptionsItem[] {
    return (this.props.items ?? []).filter(item => !item.hide)
  }

  /**
   * Returns CSS custom property span style for an item when `span > 1`.
   *
   * Возвращает CSS-переменную объединения колонок для записи при `span > 1`.
   * @param item entry data / данные записи
   * @returns styles object / объект стилей
   */
  getItemStyles(item: DescriptionsItem): ConstrStyles {
    const columns = this.getColumns()
    const spanValue = this.getItemSpan(item, columns)

    if (spanValue <= 1 || columns <= 1) {
      return {}
    }

    return {
      [this.naming.getStyle('span')]: String(spanValue)
    }
  }

  /**
   * Returns a specific skeleton utility class when skeleton mode is enabled.
   *
   * Возвращает указанный служебный класс скелетона при активном режиме скелетона.
   * @param type skeleton class key / ключ класса скелетона
   * @returns classes object / объект классов
   */
  getSkeletonClass(type: keyof SkeletonClassesList): ConstrClassObject {
    return this.callInstance(
      'skeleton',
      item => (this.props.isSkeleton ? { [item.classesSkeleton[type]]: true } : {}),
      {}
    )
  }

  /**
   * Builds slot context data for an entry.
   *
   * Формирует контекст слота для записи.
   * @param item entry data / данные записи
   * @param index entry index / индекс записи
   * @returns slot data object / объект данных слота
   */
  getSlotData(item: DescriptionsItem, index: number): DescriptionsSlotData {
    return {
      item,
      index,
      copied: this.isItemCopied(item, index),
      copy: () => this.i('copy').copy(this.getItemKey(item, index), item)
    }
  }

  /**
   * Normalizes and clamps an item's column span to the available grid columns.
   *
   * Нормализует и ограничивает объединение колонок записи доступным количеством колонок сетки.
   * @param item entry data / данные записи
   * @param columns total grid columns / общее количество колонок сетки
   * @returns effective span in range 1..columns / эффективное объединение в диапазоне 1..columns
   */
  protected getItemSpan(item: DescriptionsItem, columns: number): number {
    const spanValue = isNull(item.span) ? 1 : Math.floor(Number(item.span))

    if (!Number.isFinite(spanValue) || spanValue <= 1) {
      return 1
    }

    return Math.min(spanValue, columns)
  }

  /**
   * Extracts the alternative label slot map so the root default slot does not trigger label instantiation.
   *
   * Извлекает карту альтернативного слота label, чтобы корневой слот default не запускал инициализацию метки.
   * @returns label slots map or undefined / карта слота label или undefined
   */
  protected getLabelSlots(): LabelAlternativeSlots | undefined {
    return isFunction(this.slots?.label)
      ? { label: this.slots.label }
      : undefined
  }
}
