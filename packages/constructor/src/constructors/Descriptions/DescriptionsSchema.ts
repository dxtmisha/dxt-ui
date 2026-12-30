import type { VNode } from 'vue'
import { isFilled, isFilledOrNumber, isFunction } from '@dxtmisha/functional'

import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'

import type { SchemaList } from '../../types/schemaTypes'
import type { DescriptionsItem } from './basicTypes'
import type { DescriptionsProps } from './props'
import type { DescriptionsSlots } from './types'

/**
 * Schema.org microdata for Descriptions specification entries (`PropertyValue`).
 *
 * Микроразметка schema.org для записей характеристик Descriptions (`PropertyValue`).
 */
export class DescriptionsSchema {
  /**
   * Checks whether `PropertyValue` microdata is enabled.
   *
   * Проверяет, включена ли микроразметка `PropertyValue`.
   * @param props component properties / свойства компонента
   * @returns true when enabled without skeleton / true, если включена и скелетон не активен
   */
  static is(props: Readonly<DescriptionsProps>): boolean {
    return Boolean(props.schema && !props.isSkeleton)
  }

  /**
   * Constructor for DescriptionsSchema.
   *
   * Конструктор для DescriptionsSchema.
   * @param props component properties / свойства компонента
   * @param slots component slots / слоты компонента
   */
  constructor(
    protected readonly props: Readonly<DescriptionsProps>,
    protected readonly slots?: DescriptionsSlots
  ) {
  }

  /**
   * Whether the microdata is enabled. Placeholder data of the skeleton is not marked up.
   *
   * Выводится ли микроразметка. Временные данные скелетона не размечаются.
   * @returns true when enabled / true, если включена
   */
  is(): boolean {
    return DescriptionsSchema.is(this.props)
  }

  /**
   * Checks whether a specific entry has enough data to emit `PropertyValue` microdata.
   *
   * Проверяет, достаточно ли данных у записи для вывода микроразметки `PropertyValue`.
   * @param entry item data / данные записи
   * @returns true when the entry should be marked up / true, если запись нужно разметить
   */
  isItem(entry: DescriptionsItem): boolean {
    return Boolean(
      this.is()
      && !entry.hide
      && !isFunction(this.slots?.item)
      && (isFilled(entry.label) || isFunction(this.slots?.itemLabel))
      && (isFilledOrNumber(entry.value) || isFunction(this.slots?.itemValue))
    )
  }

  /**
   * Microdata attributes for the entry wrapper (`additionalProperty`).
   *
   * Атрибуты микроразметки для обёртки записи (`additionalProperty`).
   * @param entry item data / данные записи
   * @returns microdata attributes / атрибуты микроразметки
   */
  getItemBinds(entry: DescriptionsItem): SchemaList {
    return this.isItem(entry) ? SchemaStaticInclude.item('additionalProperty', 'PropertyValue') : {}
  }

  /**
   * Microdata attributes for the term element (`name`).
   *
   * Атрибуты микроразметки для элемента термина (`name`).
   * @param entry item data / данные записи
   * @returns microdata attributes / атрибуты микроразметки
   */
  getTermBinds(entry: DescriptionsItem): SchemaList {
    return this.isItem(entry) && !this.isColonMeta() ? SchemaStaticInclude.property('name') : {}
  }

  /**
   * Microdata attributes for the value element (`value`).
   *
   * Атрибуты микроразметки для элемента значения (`value`).
   * @param entry item data / данные записи
   * @returns microdata attributes / атрибуты микроразметки
   */
  getValueBinds(entry: DescriptionsItem): SchemaList {
    return this.isItem(entry) ? SchemaStaticInclude.property('value') : {}
  }

  /**
   * Renders a hidden `name` meta tag without the trailing colon when `colon` is enabled.
   *
   * Отрисовывает скрытый мета-тег `name` без двоеточия в конце при включённом `colon`.
   * @param entry item data / данные записи
   * @returns array of microdata VNodes / массив VNode микроразметки
   */
  renderItemMeta(entry: DescriptionsItem): VNode[] {
    return this.isItem(entry) && this.isColonMeta()
      ? SchemaStaticInclude.renderMeta('name', entry.label)
      : []
  }

  /**
   * Whether the clean term name should be emitted via a meta tag because a colon is appended visually.
   *
   * Нужно ли выводить чистое имя термина через мета-тег из-за визуального двоеточия.
   * @returns true when `colon` is enabled without a custom label slot / true при `colon` без слота `itemLabel`
   */
  protected isColonMeta(): boolean {
    return Boolean(this.props.colon && !isFunction(this.slots?.itemLabel))
  }
}
