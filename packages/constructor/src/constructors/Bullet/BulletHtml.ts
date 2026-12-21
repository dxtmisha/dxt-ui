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

/** Linear pattern matching HTML opening tags while respecting `/` separators and quoted attributes / Линейный шаблон открывающих HTML-тегов с учётом разделителей `/` и атрибутов в кавычках */
const HTML_OPEN_TAG_EXPRESSION = /<([a-z][a-z0-9-]*)((?:[\s/](?:[^>"']|"[^"]*"|'[^']*')*)?)(\/?)>/gi

/** Pattern matching inline DOM event handler attributes (including `/` separators) / Шаблон для удаления inline-обработчиков событий (включая разделители `/`) */
const INLINE_EVENT_ATTRIBUTE_EXPRESSION = /[\s/]+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi

/** Pattern matching `srcdoc` attribute unconditionally / Шаблон для безусловного удаления атрибута `srcdoc` */
const SRCDOC_ATTRIBUTE_EXPRESSION = /[\s/]+srcdoc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi

/** Pattern matching URL-bearing HTML attributes for entity-aware scheme validation / Шаблон URL-атрибутов для проверки схемы с декодированием HTML-сущностей */
const URI_ATTRIBUTE_EXPRESSION = /([\s/]+)(href|src|xlink:href|action|formaction|data|poster|background)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi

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
    return rawAttributes
      .replace(INLINE_EVENT_ATTRIBUTE_EXPRESSION, '')
      .replace(SRCDOC_ATTRIBUTE_EXPRESSION, '')
      .replace(
        URI_ATTRIBUTE_EXPRESSION,
        (
          fullMatch,
          _delimiter: string,
          _attributeName: string,
          doubleQuoted?: string,
          singleQuoted?: string,
          unquoted?: string
        ) => {
          const rawValue = doubleQuoted ?? singleQuoted ?? unquoted ?? ''
          const normalized = stripUriControlCharacters(decodeHtmlEntities(rawValue))

          return UNSAFE_URI_SCHEME_EXPRESSION.test(normalized) ? '' : fullMatch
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
   * Transforms all opening HTML tags in a markup string.
   *
   * Преобразует все открывающие HTML-теги в строке разметки.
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
    return html.replace(
      HTML_OPEN_TAG_EXPRESSION,
      (_match, tagName: string, rawAttributes: string, selfClosing: string) =>
        this.transformOpenTag(tagName, rawAttributes, selfClosing, classes, shouldSanitize)
    )
  }
}
