import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'
import { BreadcrumbItemInclude } from '../BreadcrumbItem'

import type { SchemaList } from '../../types/schemaTypes'
import type { BreadcrumbsProps } from './props'

/**
 * Schema.org microdata for the Breadcrumbs component (`BreadcrumbList`).
 *
 * Микроразметка schema.org для компонента Breadcrumbs (`BreadcrumbList`).
 */
export class BreadcrumbsSchema {
  /**
   * Checks whether `BreadcrumbList` microdata should be emitted.
   *
   * Проверяет, нужно ли выводить микроразметку `BreadcrumbList`.
   * @param props component properties / свойства компонента
   * @returns true when enabled and list is non-empty without skeleton / true, если включена, список не пуст и скелетон не активен
   */
  static is(props: Readonly<BreadcrumbsProps>): boolean {
    return Boolean(props.schema && !props.isSkeleton && BreadcrumbItemInclude.is(props))
  }

  /**
   * Constructor for BreadcrumbsSchema.
   *
   * Конструктор для BreadcrumbsSchema.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<BreadcrumbsProps>
  ) {
  }

  /**
   * Microdata attributes for the root `<nav>` container.
   *
   * Атрибуты микроразметки для корневого контейнера `<nav>`.
   * @returns microdata attributes / атрибуты микроразметки
   */
  get binds(): SchemaList {
    return this.is() ? SchemaStaticInclude.scope('BreadcrumbList') : {}
  }

  /**
   * Whether the microdata is enabled. Placeholder data of the skeleton is not marked up.
   *
   * Выводится ли микроразметка. Временные данные скелетона не размечаются.
   * @returns true when enabled / true, если включена
   */
  is(): boolean {
    return BreadcrumbsSchema.is(this.props)
  }
}
