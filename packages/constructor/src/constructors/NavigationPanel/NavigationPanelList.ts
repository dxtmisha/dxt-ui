import { computed } from 'vue'
import { isArray, isFilledOrNumber, isObject } from '@dxtmisha/functional'

import { IconInclude } from '../Icon'

import type { NavigationPanelItem, NavigationPanelListRecord } from './basicTypes'
import type { NavigationPanelProps } from './props'

/**
 * Prepares the menu lists of the panel for the full and compact views.
 *
 * Подготавливает списки меню панели для полного и компактного видов.
 */
export class NavigationPanelList {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   */
  constructor(
    protected readonly props: Readonly<NavigationPanelProps>
  ) {
  }

  /** Top list of the full view / Верхний список полного вида */
  readonly top = computed(() => this.toList(this.props.listTop, item => this.toItem(item)))

  /** Bottom list of the full view / Нижний список полного вида */
  readonly bottom = computed(() => this.toList(this.props.listBottom, item => this.toItem(item)))

  /** Top list of the compact view / Верхний список компактного вида */
  readonly topShort = computed(() => this.toList(this.getTopCompact(), item => this.toItemShort(item)))

  /** Bottom list of the compact view / Нижний список компактного вида */
  readonly bottomShort = computed(() => this.toList(this.getBottomCompact(), item => this.toItemShort(item)))

  /**
   * Returns the source of the top list of the compact view.
   *
   * Возвращает источник верхнего списка компактного вида.
   * @returns own compact list or the shared one / свой компактный список или общий
   */
  getTopCompact(): NavigationPanelListRecord | undefined {
    return this.props.listTopCompact ?? this.props.listTop
  }

  /**
   * Returns the source of the bottom list of the compact view.
   *
   * Возвращает источник нижнего списка компактного вида.
   * @returns own compact list or the shared one / свой компактный список или общий
   */
  getBottomCompact(): NavigationPanelListRecord | undefined {
    return this.props.listBottomCompact ?? this.props.listBottom
  }

  /**
   * Builds the initials from the first letters of the first two words.
   *
   * Составляет инициалы из первых букв двух первых слов.
   * @param label full label / полный текст
   * @returns initials in upper case / инициалы в верхнем регистре
   */
  protected getInitials(label: unknown): string {
    if (!isFilledOrNumber(label)) {
      return ''
    }

    return String(label)
      .trim()
      .split(/\s+/, 2)
      .map(word => Array.from(word)[0]?.toUpperCase() ?? '')
      .join('')
  }

  /**
   * Returns the text of the compact view: the own short label, otherwise no text for an item with an icon,
   * otherwise the initials. A subtitle is shortened only by its own `labelShort`: initials would make a heading unreadable.
   *
   * Возвращает текст компактного вида: свой укороченный, иначе пустой для пункта с иконкой, иначе инициалы.
   * Подзаголовок укорачивается только своим `labelShort`: инициалы сделали бы заголовок нечитаемым.
   * @param item list item / пункт списка
   * @param label full label / полный текст
   * @returns text of the compact view or undefined to keep the item as is /
   * текст компактного вида или undefined, чтобы оставить пункт как есть
   */
  protected getLabelShort(item: NavigationPanelItem, label: unknown): string | undefined {
    if (item.labelShort) {
      return item.labelShort
    }

    if (
      item.type === 'subtitle'
      || !isFilledOrNumber(label)
    ) {
      return undefined
    }

    // An empty string, not undefined: the list would show the value of the item instead of a missing label
    if (IconInclude.is(item)) {
      return ''
    }

    return this.getInitials(label) || undefined
  }

  /**
   * Returns the accessible name of an item of the compact view. It has to contain the visible text (WCAG 2.5.3),
   * so an own short label which the full one does not contain goes first.
   *
   * Возвращает доступное имя пункта компактного вида. Оно должно содержать видимый текст (WCAG 2.5.3),
   * поэтому свой укороченный текст, которого нет в полном, идёт первым.
   * @param item list item / пункт списка
   * @param label full label / полный текст
   * @returns accessible name / доступное имя
   */
  protected getName(item: NavigationPanelItem, label: unknown): string {
    const name = String(label)

    if (
      !item.labelShort
      || name.toLowerCase().includes(String(item.labelShort).toLowerCase())
    ) {
      return name
    }

    return `${item.labelShort}, ${name}`
  }

  /**
   * Removes the service field of the panel from the item and its nested items.
   *
   * Убирает служебное поле панели из пункта и его вложенных пунктов.
   * @param item list item / пункт списка
   * @returns item for the full view / пункт для полного вида
   */
  protected toItem(item: NavigationPanelItem): NavigationPanelItem {
    const data: NavigationPanelItem = { ...item }

    delete data.labelShort

    if (
      (data.type === 'menu' || data.type === 'group' || data.type === 'menu-group')
      && isObject(data.value)
    ) {
      data.value = this.toList(data.value as NavigationPanelListRecord, child => this.toItem(child))
    }

    return data
  }

  /**
   * Replaces the label with the one of the compact view. The full label stays available as a hint and for screen readers.
   *
   * Заменяет текст на текст компактного вида. Полный текст остаётся доступен в подсказке и для программ чтения с экрана.
   * @param item list item / пункт списка
   * @returns item for the compact view / пункт для компактного вида
   */
  protected toItemShort(item: NavigationPanelItem): NavigationPanelItem {
    const data = this.toItem(item)

    if (
      item.type === 'space'
      || item.type === 'line'
      || item.type === 'html'
    ) {
      return data
    }

    const keyLabel = this.props.keyLabel ?? 'label'
    const label = (data as Record<string, unknown>)[keyLabel]
    const labelShort = this.getLabelShort(item, label)

    if (labelShort === undefined) {
      return data
    }

    const badge = (data as Record<string, unknown>).badge
    // The badge is its text or the properties of Badge, which keep the text in `label`
    const badgeText = isObject(badge) ? (badge as Record<string, unknown>).label : badge
    const text = this.getName(item, label)
    // `aria-label` replaces the content for screen readers, so the text of the badge has to be a part of it
    const name = isFilledOrNumber(badgeText) ? `${text}, ${badgeText}` : text

    return {
      ...(isFilledOrNumber(label) ? { 'aria-label': name, 'title': String(label) } : {}),
      ...data,
      [keyLabel]: labelShort
    }
  }

  /**
   * Applies the converter to every item, keeping the list format.
   *
   * Применяет преобразование к каждому пункту, сохраняя формат списка.
   * @param list source list / исходный список
   * @param callback item converter / преобразование пункта
   * @returns converted list / преобразованный список
   */
  protected toList(
    list: NavigationPanelListRecord | undefined,
    callback: (item: NavigationPanelItem) => NavigationPanelItem
  ): NavigationPanelListRecord | undefined {
    if (isArray(list)) {
      return list.map(item => callback(item))
    }

    if (list) {
      return Object.fromEntries(
        Object.entries(list).map(([key, item]) => [key, callback(item)])
      )
    }

    return undefined
  }
}
