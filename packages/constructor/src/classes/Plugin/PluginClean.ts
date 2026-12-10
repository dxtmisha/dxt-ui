import type { Rolldown } from 'vite'

import type { PluginCleanMatch, PluginCleanStyle } from '../../types/pluginTypes'

/**
 * Class for removing unused CSS custom properties (`--name: value`) from the built CSS assets.
 * A property is considered used if its name is mentioned anywhere except its own declaration
 * (`var()`, `@container style()`, `transition-property`, `@property`, JS chunks, HTML assets).
 *
 * Класс для удаления неиспользуемых пользовательских CSS-свойств (`--name: value`) из собранных CSS-файлов.
 * Свойство считается используемым, если его имя упоминается где-либо, кроме собственного объявления
 * (`var()`, `@container style()`, `transition-property`, `@property`, JS-чанки, HTML-ассеты).
 */
export class PluginClean {
  /** Declaration of a custom property / Объявление пользовательского свойства */
  protected static readonly declaration = /(?<=^|[;{}\s])(--[\w-]+)\s*:((?:[^;{}()"']|\((?:[^()]|\([^()]*\))*\)|"[^"]*"|'[^']*')*)(;|(?=\})|$)/g
  /** Any mention of a custom property name / Любое упоминание имени пользовательского свойства */
  protected static readonly mention = /--[\w-]+/g

  /** Cache of removal decisions by name / Кеш решений об удалении по имени */
  protected readonly cache = new Map<string, boolean>()
  /** Prepared keep matchers (RegExp copies without state flags) / Подготовленные сопоставления «не удалять» (копии RegExp без флагов состояния) */
  protected readonly keepMatchers: readonly PluginCleanMatch[]
  /** Prepared remove matchers (RegExp copies without state flags) / Подготовленные сопоставления «удалять» (копии RegExp без флагов состояния) */
  protected readonly removeMatchers: readonly PluginCleanMatch[]

  /**
   * Constructor.
   *
   * Конструктор.
   * @param bundle output bundle / выходной бандл
   * @param keep names that must never be removed (prefix or RegExp) / имена, которые нельзя удалять (префикс или RegExp)
   * @param remove names that may be removed (prefix or RegExp), if empty all unused are removed / имена, которые можно удалять (префикс или RegExp), если пусто — удаляются все неиспользуемые
   */
  constructor(
    protected readonly bundle: Rolldown.OutputBundle,
    keep: readonly PluginCleanMatch[] = [],
    remove: readonly PluginCleanMatch[] = []
  ) {
    this.keepMatchers = this.prepare(keep)
    this.removeMatchers = this.prepare(remove)
  }

  /**
   * Removes unused custom properties from all CSS assets of the bundle.
   *
   * Удаляет неиспользуемые пользовательские свойства из всех CSS-ассетов бандла.
   * @returns current instance / текущий экземпляр
   */
  make(): this {
    const styles = this.getStyles()

    if (styles.length === 0) {
      return this
    }

    const external = this.getExternal()
    let isChanged = true

    while (isChanged) {
      const used = this.getUsed(styles, external)

      isChanged = false

      styles.forEach((item) => {
        const text = this.clean(item.text, used)

        if (text !== item.text) {
          item.text = text
          isChanged = true
        }
      })
    }

    styles.forEach((item) => {
      if (item.text !== item.source) {
        item.asset.source = item.text
      }
    })

    return this
  }

  /**
   * Checks if the name matches at least one matcher.
   *
   * Проверяет, подходит ли имя хотя бы под одно сопоставление.
   * @param name custom property name / имя пользовательского свойства
   * @param list list of matchers / список сопоставлений
   * @returns true if matched / true, если имя подошло
   */
  protected isMatch(name: string, list: readonly PluginCleanMatch[]): boolean {
    return list.some(item => typeof item === 'string'
      ? name.startsWith(item)
      : item.test(name))
  }

  /**
   * Checks if the unused custom property can be removed.
   *
   * Проверяет, можно ли удалить неиспользуемое пользовательское свойство.
   * @param name custom property name / имя пользовательского свойства
   * @returns true if removal is allowed / true, если удаление разрешено
   */
  protected isRemovable(name: string): boolean {
    const cached = this.cache.get(name)

    if (cached !== undefined) {
      return cached
    }

    const result = !this.isMatch(name, this.keepMatchers)
      && (
        this.removeMatchers.length === 0
        || this.isMatch(name, this.removeMatchers)
      )

    this.cache.set(name, result)

    return result
  }

  /**
   * Returns names mentioned in JS chunks and HTML assets (considered used).
   *
   * Возвращает имена, упомянутые в JS-чанках и HTML-ассетах (считаются используемыми).
   * @returns set of custom property names / набор имён пользовательских свойств
   */
  protected getExternal(): Set<string> {
    const external = new Set<string>()

    Object.values(this.bundle).forEach((item) => {
      const text = item.type === 'chunk'
        ? item.code
        : /\.html?$/i.test(item.fileName)
          ? this.getText(item.source)
          : ''

      for (const match of text.matchAll(PluginClean.mention)) {
        external.add(match[0])
      }
    })

    return external
  }

  /**
   * Returns CSS assets of the bundle.
   *
   * Возвращает CSS-ассеты бандла.
   * @returns list of CSS assets with their text / список CSS-ассетов с их текстом
   */
  protected getStyles(): PluginCleanStyle[] {
    const styles: PluginCleanStyle[] = []

    Object.values(this.bundle).forEach((item) => {
      if (
        item.type === 'asset'
        && /\.css$/i.test(item.fileName)
      ) {
        const source = this.getText(item.source)

        styles.push({ asset: item, source, text: source })
      }
    })

    return styles
  }

  /**
   * Converts the asset source to text.
   *
   * Преобразует содержимое ассета в текст.
   * @param source asset source / содержимое ассета
   * @returns text / текст
   */
  protected getText(source: string | Uint8Array): string {
    return typeof source === 'string'
      ? source
      : new TextDecoder().decode(source)
  }

  /**
   * Returns all used custom property names: those mentioned outside CSS or
   * mentioned in CSS more times than they are declared.
   *
   * Возвращает все используемые имена пользовательских свойств: упомянутые вне CSS
   * или упомянутые в CSS чаще, чем объявленные.
   * @param styles CSS assets / CSS-ассеты
   * @param external names used outside of CSS / имена, используемые вне CSS
   * @returns set of used names / набор используемых имён
   */
  protected getUsed(
    styles: readonly PluginCleanStyle[],
    external: ReadonlySet<string>
  ): Set<string> {
    const used = new Set<string>(external)
    const mentions = new Map<string, number>()
    const declarations = new Map<string, number>()

    styles.forEach((item) => {
      for (const match of item.text.matchAll(PluginClean.mention)) {
        mentions.set(match[0], (mentions.get(match[0]) ?? 0) + 1)
      }

      for (const match of item.text.matchAll(PluginClean.declaration)) {
        declarations.set(match[1], (declarations.get(match[1]) ?? 0) + 1)
      }
    })

    mentions.forEach((count, name) => {
      if (count > (declarations.get(name) ?? 0)) {
        used.add(name)
      }
    })

    return used
  }

  /**
   * Removes declarations of unused custom properties from CSS text.
   *
   * Удаляет объявления неиспользуемых пользовательских свойств из текста CSS.
   * @param text CSS text / текст CSS
   * @param used set of used names / набор используемых имён
   * @returns cleaned CSS text / очищенный текст CSS
   */
  protected clean(text: string, used: ReadonlySet<string>): string {
    return text.replace(
      PluginClean.declaration,
      (match: string, name: string): string => !used.has(name) && this.isRemovable(name) ? '' : match
    )
  }

  /**
   * Copies RegExp matchers without the `g` and `y` flags, so that `test()` is stateless
   * and the caller's objects are never modified.
   *
   * Копирует RegExp без флагов `g` и `y`, чтобы `test()` не имел состояния,
   * а объекты вызывающего кода не изменялись.
   * @param list list of matchers / список сопоставлений
   * @returns prepared matchers / подготовленные сопоставления
   */
  protected prepare(list: readonly PluginCleanMatch[]): readonly PluginCleanMatch[] {
    return list.map(item => typeof item === 'string'
      ? item
      : new RegExp(item.source, item.flags.replace(/[gy]/g, '')))
  }
}
