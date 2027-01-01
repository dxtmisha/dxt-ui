import {
  isFilled,
  removeTag
} from '@dxtmisha/functional'

import type { BulletItemInclude } from '../BulletItem'
import type { BulletProps } from './props'

/** Forbidden executable or embedding HTML tags stripped with content / Запрещённые исполняемые и встраиваемые HTML-теги, удаляемые вместе с содержимым */
const FORBIDDEN_HTML_TAGS: string[] = [
  'script',
  'iframe',
  'object',
  'embed',
  'applet',
  'meta',
  'link',
  'base',
  'form',
  'style',
  'noscript',
  'svg',
  'math',
  'template',
  'textarea',
  'title',
  'xmp',
  'noembed'
]

/** Sticky pattern of a complete HTML comment / Закреплённый шаблон завершённого HTML-комментария */
const HTML_COMMENT_EXPRESSION = /<!--(?:-?>|[\s\S]*?--!?>)/y

/** Sticky pattern of a tag start with its name / Закреплённый шаблон начала тега с его именем */
const HTML_TAG_NAME_EXPRESSION = /<(\/?)([a-z][^\s/>]*)/iy

/** Sticky pattern of one attribute, read the way a browser does; an unclosed quote takes the rest / Закреплённый шаблон одного атрибута по правилам браузера; незакрытая кавычка забирает остаток */
const HTML_ATTRIBUTE_TOKEN_EXPRESSION = /[\s/]*[^\s/>][^\s/>=]*(?:\s*=\s*(?:"[^"]*(?:"|$)|'[^']*(?:'|$)|[^\s>]*))?/y

/** Sticky pattern of the end of a tag / Закреплённый шаблон конца тега */
const HTML_TAG_END_EXPRESSION = /[\s/]*>/y

/** Pattern splitting an attribute list into delimiter, name and value / Шаблон разбора списка атрибутов на разделитель, имя и значение */
const HTML_ATTRIBUTE_EXPRESSION = /([\s/]*)([^\s/>][^\s/>=]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]*)))?|[\s/]+/g

/** Names of the attributes holding an address / Имена атрибутов, содержащих адрес */
const URI_ATTRIBUTE_NAMES: string[] = [
  'href',
  'src',
  'xlink:href',
  'action',
  'formaction',
  'data',
  'poster',
  'background'
]

/** Pattern matching dangerous executable URI schemes after entity decoding and whitespace removal / Шаблон опасных исполняемых URI-схем после декодирования сущностей и удаления пробелов */
const UNSAFE_URI_SCHEME_EXPRESSION = /^(?:javascript|vbscript|data\s*:\s*(?:text\/html|image\/svg\+xml))/i

/** Pattern matching HTML character references used to obfuscate URI schemes / Шаблон HTML-сущностей, используемых для обфускации URI-схем */
const HTML_ENTITY_EXPRESSION = /&#x([0-9a-f]+);?|&#([0-9]+);?|&(colon|tab|newline|amp);?/gi

/** Pattern matching a standalone `class` attribute on an `<li>` tag without matching `data-class` / Шаблон отдельного атрибута `class` на теге `<li>` без совпадения с `data-class` */
const CLASS_ATTRIBUTE_EXPRESSION = /(^|[\s/])class\s*=\s*(?:"([^"]*)"|'([^']*)')/i

/** Maximum valid Unicode scalar code point accepted by `String.fromCodePoint` / Максимальный допустимый код символа Unicode для `String.fromCodePoint` */
const MAX_UNICODE_CODE_POINT = 0x10ffff

/**
 * Removes ASCII control characters and whitespace from a decoded URI before scheme checking.
 *
 * Удаляет управляющие ASCII-символы и пробелы из декодированного URI перед проверкой схемы.
 * @param value decoded URI string / декодированная строка URI
 * @returns normalized URI string / нормализованная строка URI
 */
function stripUriControlCharacters(value: string): string {
  let result = ''
  const length = value.length

  for (let index = 0; index < length; index++) {
    const code = value.charCodeAt(index)

    if (code > 32 && code !== 127) {
      result += value[index]
    }
  }

  return result
}

/**
 * Decodes numeric and common named HTML character references for URI scheme checks.
 *
 * Декодирует числовые и распространённые именованные HTML-сущности для проверки URI-схем.
 * @param value raw attribute value / исходное значение атрибута
 * @returns decoded value / декодированное значение
 */
function decodeHtmlEntities(value: string): string {
  return value.replace(
    HTML_ENTITY_EXPRESSION,
    (_match, hex?: string, decimal?: string, named?: string) => {
      if (hex || decimal) {
        const codePoint = hex
          ? Number.parseInt(hex, 16)
          : Number.parseInt(decimal ?? '', 10)

        return Number.isInteger(codePoint) && codePoint >= 0 && codePoint <= MAX_UNICODE_CODE_POINT
          ? String.fromCodePoint(codePoint)
          : ''
      }

      switch (named?.toLowerCase()) {
        case 'colon':
          return ':'
        case 'tab':
          return '\t'
        case 'newline':
          return '\n'
        case 'amp':
          return '&'
        default:
          return ''
      }
    }
  )
}

/**
 * Class for transforming raw HTML list markup by injecting `BulletItem` BEM classes into `<li>` elements,
 * with optional XSS sanitization enabled via `sanitizeHtml`.
 *
 * Класс для трансформации HTML-разметки списка с внедрением BEM-классов `BulletItem` в элементы `<li>`
 * и опциональной XSS-санитизацией, включаемой через `sanitizeHtml`.
 */
export class BulletHtml {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param list BulletItem list include getter / геттер подключения списка BulletItem
   */
  constructor(
    protected readonly props: Readonly<BulletProps>,
    protected readonly list: () => BulletItemInclude | undefined
  ) {
  }

  /**
   * Checks whether raw HTML markup is provided in component properties.
   *
   * Проверяет, передана ли HTML-разметка в свойствах компонента.
   * @param props component properties / свойства компонента
   * @returns true if HTML markup is filled / true, если HTML-разметка заполнена
   */
  static is(props: Readonly<BulletProps>): boolean {
    return isFilled(props.html)
  }

  /**
   * Returns HTML markup with `BulletItem` BEM classes injected into `<li>` elements
   * (and sanitized when `sanitizeHtml` is enabled).
   *
   * Возвращает HTML-разметку с внедрением BEM-классов `BulletItem` в элементы `<li>`
   * (и с санитизацией, если включён `sanitizeHtml`).
   * @returns processed HTML string or undefined / обработанная HTML-строка или undefined
   */
  get(): string | undefined {
    if (!isFilled(this.props.html)) {
      return undefined
    }

    const classes = this.list()?.getClasses() ?? ''
    const shouldSanitize = Boolean(this.props.sanitizeHtml)
    const source = shouldSanitize
      ? this.stripForbiddenTags(this.transformOpenTags(this.props.html, '', true))
      : this.props.html

    return this.transformOpenTags(source, classes, shouldSanitize)
  }

  /**
   * Removes inline event handlers, `srcdoc`, and unsafe URI schemes (including entity-encoded ones).
   *
   * Удаляет inline-обработчики событий, `srcdoc` и небезопасные URI-схемы (включая кодированные сущностями).
   * @param rawAttributes raw attribute substring / исходная подстрока атрибутов
   * @returns sanitized attribute substring / очищенная подстрока атрибутов
   */
  protected getCleanAttributes(rawAttributes: string): string {
    return rawAttributes.replace(
      HTML_ATTRIBUTE_EXPRESSION,
      (
        fullMatch,
        delimiter: string,
        name: string | undefined,
        doubleQuoted?: string,
        singleQuoted?: string,
        unquoted?: string
      ) => {
        // Separators not followed by an attribute are consumed as a whole to keep the time linear
        if (name === undefined) {
          return fullMatch
        }

        const attributeName = name.toLowerCase()

        if (
          attributeName.startsWith('on')
          || attributeName === 'srcdoc'
        ) {
          return ''
        }

        if (URI_ATTRIBUTE_NAMES.includes(attributeName)) {
          const value = doubleQuoted ?? singleQuoted ?? unquoted ?? ''

          if (UNSAFE_URI_SCHEME_EXPRESSION.test(stripUriControlCharacters(decodeHtmlEntities(value)))) {
            return ''
          }
        }

        // The delimiter keeps the neighbours apart after a removal
        return delimiter ? fullMatch : ` ${fullMatch}`
      }
    )
  }

  /**
   * Injects or merges `BulletItem` BEM classes into an `<li>` tag attribute string.
   *
   * Внедряет или объединяет BEM-классы `BulletItem` в строку атрибутов тега `<li>`.
   * @param attributes attribute substring / подстрока атрибутов
   * @param classes BEM classes to inject / внедряемые BEM-классы
   * @returns updated attribute substring / обновлённая подстрока атрибутов
   */
  protected mergeClassAttribute(attributes: string, classes: string): string {
    if (CLASS_ATTRIBUTE_EXPRESSION.test(attributes)) {
      return attributes.replace(
        CLASS_ATTRIBUTE_EXPRESSION,
        (_classMatch, prefix: string, doubleQuoted?: string, singleQuoted?: string) => {
          const existing = (doubleQuoted ?? singleQuoted ?? '').trim()
          return existing
            ? `${prefix}class="${classes} ${existing}"`
            : `${prefix}class="${classes}"`
        }
      )
    }

    return ` class="${classes}"${attributes}`
  }

  /**
   * Strips forbidden executable or embedding HTML tags iteratively until no nested tags remain.
   *
   * Итеративно удаляет запрещённые исполняемые и встраиваемые HTML-теги вместе с содержимым.
   * @param html raw HTML markup / исходная HTML-разметка
   * @returns HTML without forbidden tags / HTML без запрещённых тегов
   */
  protected stripForbiddenTags(html: string): string {
    let current = html
    let previous: string

    do {
      previous = current
      current = removeTag(current, {
        tag: [],
        removeContent: FORBIDDEN_HTML_TAGS
      })
    } while (current !== previous)

    return removeTag(current, {
      tag: FORBIDDEN_HTML_TAGS,
      removeContent: false
    })
  }

  /**
   * Transforms an opening HTML tag, optionally sanitizing attributes and injecting `BulletItem` classes for `<li>`.
   *
   * Преобразует открывающий HTML-тег, опционально санитизируя атрибуты и внедряя классы `BulletItem` для `<li>`.
   * @param tagName HTML tag name / имя HTML-тега
   * @param rawAttributes raw attribute substring / исходная подстрока атрибутов
   * @param selfClosing self-closing slash marker / маркер самозакрывающегося тега
   * @param classes BEM classes to inject into `<li>` / BEM-классы для внедрения в `<li>`
   * @param shouldSanitize whether to strip dangerous attributes / выполнять ли очистку опасных атрибутов
   * @returns transformed opening tag / преобразованный открывающий тег
   */
  protected transformOpenTag(
    tagName: string,
    rawAttributes: string,
    selfClosing: string,
    classes: string,
    shouldSanitize: boolean
  ): string {
    const cleanAttributes = shouldSanitize
      ? this.getCleanAttributes(rawAttributes)
      : rawAttributes
    const attributes = tagName.toLowerCase() === 'li' && classes
      ? this.mergeClassAttribute(cleanAttributes, classes)
      : cleanAttributes

    return `<${tagName}${attributes}${selfClosing}>`
  }

  /**
   * Transforms all opening HTML tags in a markup string. The markup is read token by token,
   * the way a browser does, so that quotes and comments cannot hide a tag.
   *
   * Преобразует все открывающие HTML-теги в строке разметки. Разметка читается по токенам,
   * как это делает браузер, чтобы кавычки и комментарии не могли спрятать тег.
   * @param html markup string / строка разметки
   * @param classes BEM classes to inject into `<li>` / BEM-классы для внедрения в `<li>`
   * @param shouldSanitize whether to strip dangerous attributes / выполнять ли очистку опасных атрибутов
   * @returns transformed markup / преобразованная разметка
   */
  protected transformOpenTags(
    html: string,
    classes: string,
    shouldSanitize: boolean
  ): string {
    let result = ''
    let position = 0

    while (position < html.length) {
      const start = html.indexOf('<', position)

      if (start === -1) {
        break
      }

      const end = this.getTokenEnd(html, start)
      result += html.slice(position, start)

      // An unfinished construction could absorb the markup that follows it on the server
      if (end === undefined) {
        return shouldSanitize ? result : result + html.slice(start)
      }

      result += this.transformToken(html.slice(start, end), classes, shouldSanitize)
      position = end
    }

    return result + html.slice(position)
  }

  /**
   * Returns the position after the construction starting with `<`.
   *
   * Возвращает позицию после конструкции, начинающейся с `<`.
   * @param html markup string / строка разметки
   * @param start position of `<` / позиция `<`
   * @returns end position, or undefined for an unfinished construction / позиция конца или undefined для незавершённой конструкции
   */
  protected getTokenEnd(
    html: string,
    start: number
  ): number | undefined {
    if (html.startsWith('<!--', start)) {
      return this.matchAt(HTML_COMMENT_EXPRESSION, html, start)
    }

    const nameEnd = this.matchAt(HTML_TAG_NAME_EXPRESSION, html, start)

    if (nameEnd === undefined) {
      const next = html[start + 1]

      if (next === '!' || next === '?' || next === '/') {
        const close = html.indexOf('>', start + 1)

        return close === -1 ? undefined : close + 1
      }

      return start + 1
    }

    let position = nameEnd
    let next = this.matchAt(HTML_ATTRIBUTE_TOKEN_EXPRESSION, html, position)

    while (next !== undefined) {
      position = next
      next = this.matchAt(HTML_ATTRIBUTE_TOKEN_EXPRESSION, html, position)
    }

    return this.matchAt(HTML_TAG_END_EXPRESSION, html, position)
  }

  /**
   * Applies a sticky pattern at the given position.
   *
   * Применяет закреплённый шаблон с указанной позиции.
   * @param expression sticky pattern / закреплённый шаблон
   * @param html markup string / строка разметки
   * @param position start position / начальная позиция
   * @returns end of the match or undefined / конец совпадения или undefined
   */
  protected matchAt(
    expression: RegExp,
    html: string,
    position: number
  ): number | undefined {
    expression.lastIndex = position

    return expression.test(html) ? expression.lastIndex : undefined
  }

  /**
   * Transforms one construction; only opening tags are changed.
   *
   * Преобразует одну конструкцию; изменяются только открывающие теги.
   * @param token construction starting with `<` / конструкция, начинающаяся с `<`
   * @param classes BEM classes to inject into `<li>` / BEM-классы для внедрения в `<li>`
   * @param shouldSanitize whether to strip dangerous attributes / выполнять ли очистку опасных атрибутов
   * @returns transformed construction / преобразованная конструкция
   */
  protected transformToken(
    token: string,
    classes: string,
    shouldSanitize: boolean
  ): string {
    HTML_TAG_NAME_EXPRESSION.lastIndex = 0
    const match = HTML_TAG_NAME_EXPRESSION.exec(token)

    if (!match || match[1]) {
      return token
    }

    const tagName = match[2] ?? ''
    const rest = token.slice(match[0].length, -1)
    const selfClosing = /(?:^|[\s"'])\/$/.test(rest) ? '/' : ''

    return this.transformOpenTag(
      tagName,
      selfClosing ? rest.slice(0, -1) : rest,
      selfClosing,
      classes,
      shouldSanitize
    )
  }
}
