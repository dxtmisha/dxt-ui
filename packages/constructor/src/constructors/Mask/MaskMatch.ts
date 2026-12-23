// ai-none

import { isRegExp, isString } from '@dxtmisha/functional'

import type { MaskSpecial } from './MaskSpecial'

import type { MaskMatchItem } from './basicTypes'
import type { MaskProps } from './props'

/** Default character matching regular expression / Регулярное выражение сопоставления символов по умолчанию */
const MATCH_DEFAULT = /[0-9]/

/**
 * Class for checking an incoming character.
 *
 * Класс для проверки входящего символа.
 */
export class MaskMatch {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param special special symbols helper / объект помощник специальных символов
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    protected readonly special: () => MaskSpecial
  ) {
  }

  /**
   * Checks whether the character matches allowed pattern(s).
   *
   * Проверяет, соответствует ли символ разрешённому шаблону.
   * @param char character to check / символ для проверки
   * @param groupName optional group name / необязательное имя группы
   * @returns true if character matches / true, если символ соответствует шаблону
   */
  is(
    char: string,
    groupName?: string
  ): boolean {
    const match = this.get(groupName)

    if (isRegExp(match)) {
      return Boolean(char.match(match))
    }

    if (isString(match)) {
      const regExp = this.toRegExp(match)
      return regExp ? Boolean(char.match(regExp)) : false
    }

    return Boolean(char.match(MATCH_DEFAULT))
  }

  /**
   * Returns match definition (regexp or string) for group or global.
   *
   * Возвращает правило проверки (regexp или строка) для группы или глобально.
   * @param groupName group name / имя группы
   * @returns matching pattern or regular expression / шаблон или регулярное выражение сопоставления
   */
  get(groupName?: string): MaskMatchItem {
    return (groupName ? this.special().getMatch(groupName) : undefined)
      || this.props.match
      || MATCH_DEFAULT
  }

  /**
   * Filters text returning only allowed characters (any group).
   *
   * Фильтрует текст, возвращая только допустимые символы (любая группа).
   * @param text source text / исходный текст
   * @returns list of allowed characters / список допустимых символов
   */
  filter(text: string): string[] {
    if (text === '') {
      return []
    }

    const special = this.special().item.value
    const matchers = special.map((groupName) => {
      const match = this.get(groupName)

      if (isRegExp(match)) {
        return match
      }

      if (isString(match)) {
        return this.toRegExp(match)
      }

      return MATCH_DEFAULT
    }).filter((matcher): matcher is RegExp => matcher !== undefined)

    if (matchers.length === 0) {
      return []
    }

    return Array.from(text)
      .filter(char => matchers.some(matcher => Boolean(char.match(matcher))))
  }

  /**
   * Safely compiles a string match pattern into a RegExp.
   *
   * Безопасно компилирует строковый шаблон проверки в RegExp.
   * @param pattern string regex pattern / строковый шаблон регулярного выражения
   * @returns compiled RegExp or undefined if invalid / скомпилированный RegExp или undefined при ошибке
   */
  protected toRegExp(pattern: string): RegExp | undefined {
    try {
      return new RegExp(pattern)
    } catch {
      return undefined
    }
  }
}
