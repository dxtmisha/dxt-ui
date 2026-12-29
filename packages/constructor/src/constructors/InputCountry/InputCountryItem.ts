import { computed } from 'vue'
import { isFilled, type ListSelectedList } from '@dxtmisha/functional'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { IconValue } from '../Icon'
import type { MenuCountryList, MenuCountryListItem } from '../MenuCountry'
import type { InputCountryPropsBasic } from './props'

/**
 * Helper class for resolving the selected country or language list item,
 * its flag icon, and its display label for the InputCountry field.
 *
 * Вспомогательный класс для определения выбранного элемента списка стран или языков,
 * его иконки флага и отображаемой метки для поля InputCountry.
 */
export class InputCountryItem {
  /**
   * Constructor for InputCountryItem.
   *
   * Конструктор для InputCountryItem.
   * @param props input properties / входные свойства
   * @param list function returning country/language list builder / функция, возвращающая формирователь списка стран/языков
   * @param value function returning field value controller / функция, возвращающая контроллер значения поля
   */
  constructor(
    protected readonly props: Readonly<InputCountryPropsBasic>,
    protected readonly list: () => MenuCountryList,
    protected readonly value: () => FieldValueInclude<ListSelectedList>
  ) {
  }

  /** Indexed lookup map of list items by value for O(1) resolution / Индексированная карта элементов списка по значению для поиска за O(1) */
  protected readonly itemMap = computed<Map<unknown, MenuCountryListItem>>(() => {
    const itemsMap = new Map<unknown, MenuCountryListItem>()
    this.collectItems(this.list().items.value, itemsMap)
    return itemsMap
  })

  /** Selected single list item matching current field value / Выбранный элемент списка, соответствующий текущему значению поля */
  readonly selectedItem = computed<MenuCountryListItem | undefined>(() => {
    if (this.props.multiple) {
      return undefined
    }

    const selectedValue = this.value().item.value

    if (
      !isFilled(selectedValue)
      || Array.isArray(selectedValue)
    ) {
      return undefined
    }

    return this.itemMap.value.get(selectedValue)
  })

  /**
   * Resolves the flag icon of the selected item for single-select field display.
   *
   * Возвращает иконку флага выбранного элемента для отображения в поле в режиме одиночного выбора.
   * @returns flag icon value or undefined / значение иконки флага или undefined
   */
  get icon(): IconValue | undefined {
    if (
      this.props.iconShow === false
      || this.props.multiple
    ) {
      return undefined
    }

    const item = this.selectedItem.value

    if (!item) {
      return undefined
    }

    return (item.icon ?? item.detail?.icon) as IconValue | undefined
  }

  /**
   * Resolves the display label of the selected item for SSR-safe scoreboard sizing.
   *
   * Возвращает отображаемую метку выбранного элемента для SSR-безопасного расчёта размера поля.
   * @returns display label string or undefined / строка отображаемой метки или undefined
   */
  get label(): string | undefined {
    const item = this.selectedItem.value

    if (!item) {
      return undefined
    }

    const label = item.label ?? item.detail?.label

    return label !== undefined ? String(label) : undefined
  }

  /**
   * Collects flat entries and nested phone-code group items into an indexed map by value.
   *
   * Собирает плоские записи и вложенные элементы групп телефонных кодов в индексированную карту по значению.
   * @param items list items to index / элементы списка для индексации
   * @param targetMap map receiving indexed items / целевая карта для индексированных элементов
   */
  protected collectItems(
    items: readonly MenuCountryListItem[],
    targetMap: Map<unknown, MenuCountryListItem>
  ): void {
    for (const item of items) {
      if (Array.isArray(item.value)) {
        this.collectItems(item.value, targetMap)
      } else if (item.value !== undefined && !targetMap.has(item.value)) {
        targetMap.set(item.value, item)
      }
    }
  }
}
