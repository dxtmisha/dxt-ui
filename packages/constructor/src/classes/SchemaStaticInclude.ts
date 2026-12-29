import { isFilled, isFilledOrNumber, type NumberOrString } from '@dxtmisha/functional'

import type { SchemaList, SchemaType } from '../types/schemaTypes'

const SCHEMA_URL = 'https://schema.org/'

/**
 * Utility class for generating static schema.org microdata attributes.
 * Provides stateless, SSR-safe static builders returning partial SchemaList records.
 *
 * Утилитарный класс для формирования статических атрибутов микроразметки schema.org.
 * Предоставляет чистые, SSR-безопасные статические генераторы, возвращающие объекты SchemaList.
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
