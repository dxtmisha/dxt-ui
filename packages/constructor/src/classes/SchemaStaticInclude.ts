import { h, type VNode } from 'vue'
import { isFilled, isFilledOrNumber, type NumberOrString } from '@dxtmisha/functional'

import type { SchemaList, SchemaType } from '../types/schemaTypes'

const SCHEMA_URL = 'https://schema.org/'

/**
 * Utility class for generating static schema.org microdata attributes and hidden tag VNodes.
 * Provides stateless, SSR-safe static builders returning partial SchemaList records and
 * VNode render helpers (`renderMeta`, `renderLink`).
 *
 * Утилитарный класс для формирования статических атрибутов микроразметки schema.org и скрытых VNode-тегов.
 * Предоставляет чистые, SSR-безопасные статические генераторы объектов SchemaList и
 * помощники рендеринга VNode (`renderMeta`, `renderLink`).
 */
export class SchemaStaticInclude {
  /**
   * Returns the attributes starting an item of the given type.
   *
   * Возвращает атрибуты, начинающие объект указанного типа.
   * @param type type of the item / тип объекта
   * @returns microdata attributes / атрибуты микроразметки
   */
  static scope(type: SchemaType): SchemaList {
    return {
      itemscope: '',
      itemtype: this.url(type)
    }
  }

  /**
   * Returns the attribute marking an element as a property of the item.
   *
   * Возвращает атрибут, отмечающий элемент как свойство объекта.
   * @param name name of the property / название свойства
   * @returns microdata attributes / атрибуты микроразметки
   */
  static property(name: string): SchemaList {
    return {
      itemprop: name
    }
  }

  /**
   * Returns the attributes combining a property name with a new nested item scope.
   *
   * Возвращает атрибуты, объединяющие имя свойства с началом вложенного объекта.
   * @param name name of the property / название свойства
   * @param type type of the item / тип объекта
   * @returns microdata attributes / атрибуты микроразметки
   */
  static item(name: string, type: SchemaType): SchemaList {
    return {
      ...this.property(name),
      ...this.scope(type)
    }
  }

  /**
   * Returns the attributes of a meta tag with a value that is not shown on the page.
   *
   * Возвращает атрибуты мета-тега со значением, которое не выводится на странице.
   * @param name name of the property / название свойства
   * @param value value of the property / значение свойства
   * @returns microdata attributes, empty without a value / атрибуты микроразметки, пусто без значения
   */
  static meta(name: string, value?: NumberOrString): SchemaList {
    return isFilledOrNumber(value)
      ? {
          ...this.property(name),
          content: String(value)
        }
      : {}
  }

  /**
   * Returns the attributes of a link tag for a property holding an address.
   *
   * Возвращает атрибуты тега link для свойства с адресом.
   * @param name name of the property / название свойства
   * @param href address / адрес
   * @returns microdata attributes, empty without an address / атрибуты микроразметки, пусто без адреса
   */
  static link(name: string, href?: string): SchemaList {
    return isFilled(href)
      ? {
          ...this.property(name),
          href
        }
      : {}
  }

  /**
   * Renders a meta tag when the property holds a value.
   *
   * Отрисовывает тег meta, если у свойства есть значение.
   * @param name name of the property / название свойства
   * @param value value of the property / значение свойства
   * @returns array with meta VNode or empty / массив с VNode тега meta или пустой
   */
  static renderMeta(name: string, value?: NumberOrString): VNode[] {
    const attributes = this.meta(name, value)

    return attributes.itemprop
      ? [h('meta', { key: `schema-${name}`, ...attributes })]
      : []
  }

  /**
   * Renders a link tag when the property holds an address.
   *
   * Отрисовывает тег link, если у свойства есть адрес.
   * @param name name of the property / название свойства
   * @param href address / адрес
   * @returns array with link VNode or empty / массив с VNode тега link или пустой
   */
  static renderLink(name: string, href?: string): VNode[] {
    const attributes = this.link(name, href)

    return attributes.itemprop
      ? [h('link', { key: `schema-${name}`, ...attributes })]
      : []
  }

  /**
   * Returns the full address of a schema.org term.
   *
   * Возвращает полный адрес термина schema.org.
   * @param term name of the term / название термина
   * @returns address of the term / адрес термина
   */
  static url(term: string): string {
    return `${SCHEMA_URL}${term}`
  }
}
