import { computed, type VNode } from 'vue'
import {
  type ConstrClass,
  type DesignName,
  getExp,
  isFilled,
  isFilledOrNumber,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

import { LabelInclude } from './LabelInclude'
import type { SkeletonInclude, SkeletonPropsInclude } from '../constructors/Skeleton'

import type { LabelHighlightProps, LabelHighlightSlots } from '../types/labelTypes'

/** Default minimum highlight query length / Минимальная длина строки поиска для подсветки по умолчанию */
const DEFAULT_HIGHLIGHT_LENGTH_START = 2

/**
 * The LabelHighlightInclude class extends LabelInclude to add support for highlighting parts of text.
 * Used to display a label with the ability to highlight specific parts.
 *
 * Класс LabelHighlightInclude расширяет LabelInclude и добавляет поддержку выделения частей текста.
 * Используется для отображения метки с возможностью выделения определённых частей.
 */
export class LabelHighlightInclude extends LabelInclude<LabelHighlightProps & SkeletonPropsInclude> {
  /**
   * Constructor for the LabelHighlightInclude class.
   *
   * Конструктор для класса LabelHighlightInclude.
   * @param props input property / входное свойство
   * @param naming component naming helper / помощник именования компонента
   * @param classesExtra additional classes / дополнительные классы
   * @param slots object for working with slots / объект для работы со слотами
   * @param elementsExtra additional elements / дополнительные элементы
   * @param skeleton optional skeleton for loading state / необязательный скелетон для состояния загрузки
   */
  constructor(
    props: RefOrNormalOrFunction<LabelHighlightProps & SkeletonPropsInclude>,
    naming: DesignName,
    classesExtra?: ConstrClass,
    slots?: LabelHighlightSlots,
    elementsExtra?: () => VNode[],
    skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>
  ) {
    super(
      props,
      naming,
      classesExtra,
      slots,
      elementsExtra,
      computed(() => this.getLabel()),
      undefined,
      skeleton
    )
  }

  /**
   * Determines if highlighting is required.
   *
   * Определяет, требуется ли выделение.
   * @returns true if item matches highlight or highlighting is inactive / true, если элемент совпадает или подсветка неактивна
   */
  isHighlight(): boolean {
    const props = this.getProps()
    const highlight = this.getHighlight(props)

    if (!highlight) {
      return true
    }

    if (!isFilledOrNumber(props.label)) {
      return false
    }

    const label = String(props.label)
    const expression = getExp(highlight, 'i')

    return expression.test(label) || this.isSearchMatch(expression)
  }

  /**
   * Checks whether the value or search metadata matches the highlight expression.
   *
   * Проверяет, соответствует ли значение или строка поиска выражению подсветки.
   * @param expression regular expression for highlight matching / регулярное выражение для проверки подсветки
   * @returns true if value or search matches / true, если значение или поиск совпадает
   */
  protected isSearchMatch(expression: RegExp): boolean {
    const props = this.getProps()

    return Boolean(
      (
        isFilledOrNumber(props.value)
        && expression.test(String(props.value))
      )
      || (
        isFilled(props.search)
        && expression.test(props.search)
      )
    )
  }

  /**
   * Returns the trimmed highlight query if it meets the minimum length requirement.
   *
   * Возвращает очищенный от пробелов запрос подсветки, если он достигает минимальной длины.
   * @param props resolved highlight label properties / разрешённые свойства метки с подсветкой
   * @returns normalized highlight string or undefined / нормализованная строка подсветки или undefined
   */
  protected getHighlight(props: LabelHighlightProps): string | undefined {
    const highlight = props.highlight?.trim()

    if (
      highlight
      && highlight.length >= this.getLengthStart()
    ) {
      return highlight
    }

    return undefined
  }

  /**
   * Returns a string with HTML-escaped label text and highlighted parts.
   * If highlighting is not required, returns undefined.
   *
   * Возвращает строку с HTML-экранированным текстом метки и выделенными частями.
   * Если выделение не требуется, возвращает undefined.
   * @returns highlighted HTML string or undefined / подсвеченная HTML-строка или undefined
   */
  protected getLabel(): string | undefined {
    const props = this.getProps()
    const highlight = this.getHighlight(props)

    if (
      highlight
      && isFilledOrNumber(props.label)
    ) {
      const className = this.escapeHtml(this.naming.getSubClass('highlight'))
      const label = String(props.label)
      const expression = getExp(highlight, 'i')

      const match = expression.exec(label)

      if (match) {
        const matchIndex = match.index
        const matchText = match[0]

        return (
          this.escapeHtml(label.slice(0, matchIndex))
          + `<span class="${className}">${this.escapeHtml(matchText)}</span>`
          + this.escapeHtml(label.slice(matchIndex + matchText.length))
        )
      }

      if (this.isSearchMatch(expression)) {
        return `<span class="${className}">${this.escapeHtml(label)}</span>`
      }
    }

    return undefined
  }

  /**
   * Escapes special HTML characters to prevent XSS injection when rendering highlighted labels.
   *
   * Экранирует специальные HTML-символы для предотвращения XSS при рендеринге подсвеченных меток.
   * @param text raw text string / исходная текстовая строка
   * @returns HTML-escaped text / HTML-экранированный текст
   */
  protected escapeHtml(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  /**
   * Returns the minimum length of the string to start highlighting.
   *
   * Возвращает минимальную длину строки для начала выделения.
   * @returns minimum highlight length / минимальная длина для подсветки
   */
  protected getLengthStart(): number {
    return this.getProps().highlightLengthStart ?? DEFAULT_HIGHLIGHT_LENGTH_START
  }
}
