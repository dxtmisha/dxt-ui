import { isPrototypeKey } from '@dxtmisha/functional'

import { cmsIconList } from '../media/icons/cmsIconList'

import type { CmsIconList } from '../types/cmsIconTypes'

/**
 * Global registry for CMS logical icon names.
 * Allows reading, overriding, and resetting icon mappings used across `@dxtmisha/cms` components.
 *
 * Глобальный реестр логических имён иконок CMS.
 * Позволяет получать, переопределять и сбрасывать соответствия иконок, используемые в компонентах `@dxtmisha/cms`.
 */
export class CmsIcon {
  /** Map of logical icon names to concrete icon values / Карта логических имён иконок к конкретным значениям */
  protected static list: CmsIconList = { ...cmsIconList }

  /**
   * Returns the concrete icon value for the given logical name, falling back to the input name.
   *
   * Возвращает значение иконки по логическому имени или исходное имя, если запись не найдена.
   * @param name Logical icon name / Логическое имя иконки
   * @returns Concrete icon name or key / Конкретное имя или ключ иконки
   */
  static get(name: string): string {
    return Object.hasOwn(this.list, name) ? this.list[name] : name
  }

  /**
   * Returns a shallow copy of the current icon map.
   *
   * Возвращает поверхностную копию текущей карты иконок.
   * @returns Current icon map / Текущая карта иконок
   */
  static getList(): Readonly<CmsIconList> {
    return { ...this.list }
  }

  /**
   * Overrides or adds a single logical icon mapping.
   *
   * Переопределяет или добавляет соответствие одной логической иконки.
   * @param name Logical icon name / Логическое имя иконки
   * @param icon Concrete icon name or key / Конкретное имя или ключ иконки
   * @returns `CmsIcon` class for chaining / Класс `CmsIcon` для цепочки вызовов
   */
  static set(name: string, icon: string): typeof CmsIcon {
    if (!isPrototypeKey(name)) {
      this.list[name] = icon
    }

    return this
  }

  /**
   * Merges multiple logical icon overrides into the current map.
   *
   * Объединяет несколько переопределений логических иконок с текущей картой.
   * @param list Record of logical icon names to icon values / Объект соответствий логических имён и значений иконок
   * @returns `CmsIcon` class for chaining / Класс `CmsIcon` для цепочки вызовов
   */
  static setList(list: Readonly<CmsIconList>): typeof CmsIcon {
    const nextList: CmsIconList = { ...this.list }

    for (const [name, icon] of Object.entries(list)) {
      if (!isPrototypeKey(name)) {
        nextList[name] = icon
      }
    }

    this.list = nextList

    return this
  }

  /**
   * Resets all icon mappings to their defaults from `cmsIconList`.
   *
   * Сбрасывает все соответствия иконок к значениям по умолчанию из `cmsIconList`.
   * @returns `CmsIcon` class for chaining / Класс `CmsIcon` для цепочки вызовов
   */
  static reset(): typeof CmsIcon {
    this.list = { ...cmsIconList }

    return this
  }
}
