import type { VNode } from 'vue'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'

import type { SchemaList } from '../../types/schemaTypes'
import type { BreadcrumbItemProps } from './props'

/**
 * Schema.org microdata for a BreadcrumbItem element (`ListItem`).
 *
 * Микроразметка schema.org для элемента BreadcrumbItem (`ListItem`).
 */
export class BreadcrumbItemSchema {
  /**
   * Checks whether `ListItem` microdata should be emitted.
   *
   * Проверяет, нужно ли выводить микроразметку `ListItem`.
   * @param props component properties / свойства компонента
   * @returns true when enabled without skeleton / true, если включена и скелетон не активен
   */
  static is(props: Readonly<BreadcrumbItemProps>): boolean {
    return Boolean(props.schema && !props.isSkeleton)
  }

  /**
   * Constructor for BreadcrumbItemSchema.
   *
   * Конструктор для BreadcrumbItemSchema.
   * @param props component properties / свойства компонента
   * @param getHref getter returning resolved item address / геттер, возвращающий разрешённый адрес элемента
   */
  constructor(
    protected readonly props: Readonly<BreadcrumbItemProps>,
    protected readonly getHref: () => string | undefined
  ) {
  }

  /**
   * Microdata attributes for the root breadcrumb element.
   *
   * Атрибуты микроразметки для корневого элемента хлебной крошки.
   * @returns microdata attributes / атрибуты микроразметки
   */
  get binds(): SchemaList {
    return this.is() ? SchemaStaticInclude.item('itemListElement', 'ListItem') : {}
  }

  /**
   * Microdata attributes for the item label element.
   *
   * Атрибуты микроразметки для элемента метки.
   * @returns microdata attributes / атрибуты микроразметки
   */
  get labelBinds(): SchemaList {
    return this.is() ? SchemaStaticInclude.property('name') : {}
  }

  /**
   * Whether the microdata is enabled. Placeholder data of the skeleton is not marked up.
   *
   * Выводится ли микроразметка. Временные данные скелетона не размечаются.
   * @returns true when enabled / true, если включена
   */
  is(): boolean {
    return BreadcrumbItemSchema.is(this.props)
  }

  /**
   * Renders hidden phrasing microdata tags for `item` and 1-based `position`.
   *
   * Отрисовывает скрытые встроенные теги микроразметки для `item` и `position` (с 1).
   * @returns array of microdata VNodes / массив VNode микроразметки
   */
  render(): VNode[] {
    if (!this.is()) {
      return []
    }

    const href = this.props.disabled ? undefined : this.getHref()

    return [
      ...SchemaStaticInclude.renderLink('item', href),
      ...SchemaStaticInclude.renderMeta('position', this.getPosition())
    ]
  }

  /**
   * Converts the zero-based item index to a 1-based schema.org `position`.
   *
   * Преобразует индекс элемента с нуля в `position` schema.org, начинающийся с 1.
   * @returns 1-based position or undefined / позиция с 1 или undefined
   */
  protected getPosition(): number | undefined {
    const index = toNumberOrUndefined(this.props.index)

    return index !== undefined && index >= 0 ? Math.floor(index) + 1 : undefined
  }
}
