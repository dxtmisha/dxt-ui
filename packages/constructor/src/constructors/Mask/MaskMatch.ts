// ai-none

import { isRegExp, isString } from '@dxtmisha/functional'

import type { MaskSpecial } from './MaskSpecial'

import type { MaskMatchItem } from './basicTypes'
import type { MaskProps } from './props'

/** Default character matching regular expression / Регулярное выражение сопоставления символов по умолчанию */
const MATCH_DEFAULT = /[0-9]/
/** Maximum cached compiled regex patterns / Максимальное количество кэшированных скомпилированных RegExp */
const REGEXP_CACHE_LIMIT = 64

/**
 * Class for checking an incoming character.
 *
 * Класс для проверки входящего символа.
 */
export class MaskMatch {
  /** Cache of compiled string regex patterns / Кэш скомпилированных строковых шаблонов RegExp */
  protected readonly regExpCache = new Map<string, RegExp | undefined>()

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
    const matcher = this.resolveMatcher(groupName)
    return matcher ? matcher.test(char) : false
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
    const matchers = special
      .map(groupName => this.resolveMatcher(groupName))
      .filter((matcher): matcher is RegExp => matcher !== undefined)

    if (matchers.length === 0) {
      return []
    }

    return Array.from(text)
      .filter(char => matchers.some(matcher => matcher.test(char)))
  }

  /**
   * Strips stateful global/sticky flags so single-character matching never depends on lastIndex.
   *
   * Удаляет флаги g/y с состоянием, чтобы проверка одного символа не зависела от lastIndex.
   * @param regExp source regular expression / исходное регулярное выражение
   * @returns stateless regular expression / регулярное выражение без состояния
   */
  protected normalizeRegExp(regExp: RegExp): RegExp {
    if (!regExp.global && !regExp.sticky) {
      return regExp
    }

    return new RegExp(regExp.source, regExp.flags.replace(/[gy]/g, ''))
  }

  /**
   * Resolves a stateless RegExp matcher for the given group name or global settings.
   *
   * Разрешает регулярное выражение без состояния для указанной группы или глобальных настроек.
   * @param groupName optional group name / необязательное имя группы
   * @returns compiled stateless RegExp or undefined / скомпилированный RegExp без состояния или undefined
   */
  protected resolveMatcher(groupName?: string): RegExp | undefined {
    const match = this.get(groupName)

    if (isRegExp(match)) {
      return this.normalizeRegExp(match)
    }

    if (isString(match)) {
      return this.toRegExp(match)
    }

    return MATCH_DEFAULT
  }

  /**
   * Safely compiles and caches a string match pattern into a stateless RegExp.
   *
   * Безопасно компилирует и кэширует строковый шаблон проверки в RegExp без состояния.
   * @param pattern string regex pattern / строковый шаблон регулярного выражения
   * @returns compiled RegExp or undefined if invalid / скомпилированный RegExp или undefined при ошибке
   */
  protected toRegExp(pattern: string): RegExp | undefined {
    if (this.regExpCache.has(pattern)) {
      return this.regExpCache.get(pattern)
    }

    let compiled: RegExp | undefined

    try {
      compiled = new RegExp(pattern)
    } catch {
      compiled = undefined
    }

    if (this.regExpCache.size >= REGEXP_CACHE_LIMIT) {
      this.regExpCache.clear()
    }

    this.regExpCache.set(pattern, compiled)
    return compiled
  }
}
