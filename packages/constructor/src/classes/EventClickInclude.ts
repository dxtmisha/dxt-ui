import {
  type ConstrEmit,
  isEnter,
  isObjectNotArray,
  isString,
  RouterItemRef
} from '@dxtmisha/functional'

import type { EnabledInclude } from './EnabledInclude'

import type {
  EventClickEmits,
  EventClickExpose,
  EventClickHrefProps,
  EventClickProps,
  EventClickValue
} from '../types/eventClickTypes'

/** Selector of elements that handle activation keys themselves / Селектор элементов, которые сами обрабатывают клавиши активации */
// An element with data-event-type passes its activation to the parent, so it is not a separate control
const CONTROL_SELECTOR = [
  'input',
  'textarea',
  'select',
  'button',
  'a[href]',
  '[contenteditable]:not([contenteditable="false"])',
  '[role="button"]:not([data-event-type])',
  '[role="link"]:not([data-event-type])',
  '[role="checkbox"]:not([data-event-type])',
  '[role="radio"]:not([data-event-type])',
  '[role="switch"]:not([data-event-type])'
].join(', ')

/**
 * Base class for managing button events and click logic.
 * It handles standard browser clicks, keyboard interactions, router navigation, and emits click events.
 *
 * Базовый класс для управления событиями кнопки и логикой клика.
 * Обрабатывает стандартные клики браузера, клавиатурные взаимодействия, навигацию роутера и вызывает события клика.
 */
export class EventClickInclude {
  /**
   * Constructor for initializing EventClickInclude.
   *
   * Конструктор для инициализации EventClickInclude.
   * @param props input properties / входные свойства
   * @param enabled callback returning object for activity status management / функция обратного вызова, возвращающая объект для управления статусом активности
   * @param emits callback function for triggering events / функция обратного вызова для вызова событий
   */
  constructor(
    protected readonly props?: EventClickProps,
    protected readonly enabled?: () => EnabledInclude | undefined,
    protected readonly emits?: ConstrEmit<EventClickEmits>
  ) {
  }

  /**
   * Returns binding properties for the HTML element.
   *
   * Возвращает свойства привязки для HTML-элемента.
   * @returns object containing event and link bindings / объект, содержащий привязки событий и ссылок
   */
  get binds(): EventClickHrefProps & {
    onClick: (event: MouseEvent, options?: EventClickValue) => void
    onKeydown: (event: KeyboardEvent, options?: EventClickValue) => void
  } {
    return {
      ...this.href,
      onClick: this.onClick,
      onKeydown: this.onKeydown
    }
  }

  /**
   * Returns the handlers to bind to a child component so that its click and route navigation are re-emitted.
   *
   * Возвращает обработчики для дочернего компонента, чтобы его клик и переход по маршруту пробрасывались дальше.
   * @param event event include of the parent; a replaced class may provide only `onClick` / подключение событий родителя; заменённый класс может содержать только `onClick`
   * @returns handlers for a child component / обработчики для дочернего компонента
   */
  static getForwardBinds(
    event: Pick<EventClickInclude, 'onClick'> & Partial<Pick<EventClickInclude, 'onClickTo'>>
  ): Partial<Pick<EventClickInclude, 'onClick' | 'onClickTo'>> {
    return {
      onClick: event.onClick,
      onClickTo: event.onClickTo
    }
  }

  /**
   * Re-emits a child click under the given name, as `<name>` and `<name>Lite`.
   *
   * Пробрасывает клик дочернего компонента под заданным именем: `<name>` и `<name>Lite`.
   * @param emits parent emitter / эмиттер родителя
   * @param name base name of the parent event / базовое имя события родителя
   * @param event native mouse event / нативное событие мыши
   * @param options click payload / данные события клика
   */
  static forward(
    emits: ((...args: any[]) => void) | undefined,
    name: string,
    event: MouseEvent,
    options: EventClickValue
  ): void {
    emits?.(name, event, options)
    emits?.(`${name}Lite`, options)
  }

  /**
   * Re-emits child route navigation under the given name, as `<name>To`.
   *
   * Пробрасывает переход дочернего компонента под заданным именем: `<name>To`.
   * @param emits parent emitter / эмиттер родителя
   * @param name base name of the parent event / базовое имя события родителя
   * @param options click payload / данные события клика
   */
  static forwardTo(
    emits: ((...args: any[]) => void) | undefined,
    name: string,
    options: EventClickValue
  ): void {
    emits?.(`${name}To`, options)
  }

  /**
   * Exported component values.
   *
   * Экспонируемые значения компонента.
   * @returns object with exported values and details / объект с экспонируемыми значениями и деталями
   */
  get expose(): EventClickExpose {
    return {
      getValue: () => this.getValue(),
      getDetail: () => this.props?.detail
    }
  }

  /**
   * Resolves a router destination or the native link address.
   *
   * Разрешает маршрут роутера или адрес обычной ссылки.
   * @returns computed link properties / вычисленные свойства ссылки
   */
  get href(): EventClickHrefProps {
    const to = this.props?.to

    if (
      isObjectNotArray(to)
      && 'name' in to
    ) {
      const resolved = RouterItemRef.rawToHref(to)
      return {
        ...resolved,
        ...this.getTargetBinds(Boolean(resolved.href || to))
      }
    }

    if ((isString(to) && to) || (isObjectNotArray(to) && 'path' in to)) {
      const href = RouterItemRef.get()?.resolve(to).href ?? this.props?.href
      return {
        href,
        ...this.getTargetBinds(Boolean(href || to))
      }
    }

    return {
      href: this.props?.href,
      ...this.getTargetBinds(Boolean(this.props?.href))
    }
  }

  /**
   * Event trigger function for click events.
   *
   * Функция вызова события для событий клика.
   * @param event mouse event object / объект события мыши
   * @param options optional event value options / необязательные параметры значения события
   */
  readonly onClick = (
    event: MouseEvent,
    options?: EventClickValue
  ): void => {
    if (
      this.isDisabled()
      || (
        !options
        && this.isLinkBlocked()
        && this.getTargetType(event) !== 'icon-trailing'
      )
    ) {
      event.preventDefault()
      return
    }

    // A link that is not available at the moment (readonly, loading) must not open
    if (this.isLinkBlocked()) {
      event.preventDefault()
    }

    if (this.emits) {
      if (options) {
        if (this.isEnabled()) {
          this.emit(event, options)
        }
      } else if (this.isNativeNavigation(event)) {
        return
      } else if (this.toRouter()) {
        event.preventDefault()
        this.emits('clickTo', this.getOptions(event))
      } else if (this.isTargetHref(event)) {
        return
      } else {
        const optionsItem = this.getOptions(event)

        if (
          this.isEnabled()
          || optionsItem.type === 'icon-trailing'
        ) {
          this.emit(event, optionsItem)
        }
      }
    }
  }

  /**
   * Re-emits route navigation performed by a child component.
   *
   * Пробрасывает переход по маршруту, выполненный дочерним компонентом.
   * @param options click payload / данные события клика
   */
  readonly onClickTo = (options: EventClickValue): void => {
    this.emits?.('clickTo', options)
  }

  /**
   * Event trigger function when pressing the Space or Enter key.
   *
   * Функция вызова события при нажатии на клавишу Пробел или Enter.
   * @param event keyboard event object / объект события клавиатуры
   * @param options optional event value options / необязательные параметры значения события
   */
  readonly onKeydown = (
    event: KeyboardEvent,
    options?: EventClickValue
  ): void => {
    if (event.isComposing) {
      return
    }

    if (this.isDisabled()) {
      if (isEnter(event) && this.isTargetHref(event)) {
        event.preventDefault()
      }

      return
    }

    if (
      this.isTargetControl(event)
      || (this.isEnabled() && this.isTargetHref(event))
      || this.isNativeNavigation(event)
    ) {
      return
    }

    if (
      isEnter(event)
      || event.key === ' '
      || event.code === 'Space'
    ) {
      this.onClick(event as unknown as MouseEvent, options)
      event.preventDefault()
    }
  }

  /**
   * Checks if the component is disabled for click handling.
   *
   * Проверяет, отключён ли компонент для обработки клика.
   * @returns true if component is disabled / true, если компонент отключён
   */
  protected isDisabled(): boolean {
    return Boolean(this.enabled?.()?.isDisabled)
  }

  /**
   * Checks if the component is active for click handling and navigation.
   *
   * Проверяет, активен ли компонент для обработки клика и навигации.
   * @returns true if enabled manager is omitted or component is enabled / true, если менеджер активности отсутствует или компонент активен
   */
  protected isEnabled(): boolean {
    const enabled = this.enabled?.()

    return !enabled || enabled.isEnabled
  }

  /**
   * Checks whether the key was pressed in a control nested inside the element that listens to the event,
   * so that the control keeps its native behavior.
   *
   * Проверяет, нажата ли клавиша в элементе управления внутри элемента, слушающего событие,
   * чтобы этот элемент управления сохранил своё нативное поведение.
   * @param event keyboard event object / объект события клавиатуры
   * @returns true if a nested control must handle the key / true, если клавишу должен обработать вложенный элемент управления
   */
  protected isTargetControl(event: KeyboardEvent): boolean {
    const control = (event.target as HTMLElement | null)?.closest?.(CONTROL_SELECTOR)

    return Boolean(
      control
      && control !== event.currentTarget
      && (event.currentTarget as Node | null)?.contains(control)
    )
  }

  /**
   * Checks if the clicked target belongs to an `<a>` element matching this component's `href`.
   *
   * Проверяет, относится ли целевой элемент клика к элементу `<a>`, ссылка которого совпадает с собственным `href` компонента.
   * @param event mouse or keyboard event object / объект события мыши или клавиатуры
   * @returns true if target is inside `<a href>` matching `props.href` / true, если цель находится внутри `<a href>`, совпадающего с `props.href`
   */
  protected isTargetHref(event: MouseEvent | KeyboardEvent): boolean {
    const href = this.props?.href

    if (
      href
      && !this.props?.to
    ) {
      return (event.target as HTMLElement | null)
        ?.closest?.('a[href]')
        ?.getAttribute('href') === href
    }

    return false
  }

  /**
   * Checks whether the element is a link that cannot be opened now.
   *
   * Проверяет, является ли элемент ссылкой, которую сейчас нельзя открыть.
   * @returns true if the link is blocked / true, если переход по ссылке заблокирован
   */
  protected isLinkBlocked(): boolean {
    return Boolean(this.props?.to || this.props?.href) && !this.isEnabled()
  }

  /**
   * Checks whether the configured `target` opens outside the current browsing context.
   *
   * Проверяет, открывается ли заданный `target` вне текущего контекста просмотра.
   * @returns true if target is set and differs from `_self` / true, если target задан и отличается от `_self`
   */
  protected isExternalTarget(): boolean {
    const target = this.props?.target
    return isString(target) && Boolean(target) && target !== '_self'
  }

  /**
   * Checks whether a modified or external-target activation of a `to` link must be left to the browser,
   * for example to open it in a new tab or window.
   *
   * Проверяет, нужно ли оставить браузеру активацию ссылки с `to` с клавишей-модификатором или внешним `target`,
   * например чтобы открыть её в новой вкладке или окне.
   * @param event mouse or keyboard event object / объект события мыши или клавиатуры
   * @returns true if the browser must handle the navigation / true, если переход должен выполнить браузер
   */
  protected isNativeNavigation(event: MouseEvent | KeyboardEvent): boolean {
    if (
      this.props?.to
      && this.isEnabled()
      && (
        event.ctrlKey
        || event.metaKey
        || event.shiftKey
        || event.altKey
        || this.isExternalTarget()
      )
    ) {
      return Boolean((event.target as HTMLElement | null)?.closest?.('a[href]'))
    }

    return false
  }

  /**
   * Resolves link `target` and security `rel` bindings when a link destination is present.
   *
   * Вычисляет привязки `target` и безопасный `rel` при наличии адреса ссылки.
   * @param hasLink whether the element has an active `href` or `to` destination / задан ли адрес `href` или `to`
   * @returns target and optional rel bindings / привязки target и необязательный rel
   */
  protected getTargetBinds(hasLink: boolean): Pick<EventClickHrefProps, 'target' | 'rel'> {
    const target = this.props?.target

    if (!hasLink || !isString(target) || !target) {
      return {}
    }

    return {
      target,
      ...(target === '_blank' ? { rel: 'noopener noreferrer' } : {})
    }
  }

  /**
   * Standardized click options and payload values for the event.
   *
   * Стандартизированные параметры клика и значения полезной нагрузки для события.
   * @param event mouse event object / объект события мыши
   * @returns processed click payload / обработанная полезная нагрузка клика
   */
  protected getOptions(event: MouseEvent): EventClickValue {
    return {
      type: this.getTargetType(event),
      value: this.getValue(),
      detail: this.props?.detail
    }
  }

  /**
   * Returns the type of the target element based on the `data-event-type` attribute.
   *
   * Возвращает тип целевого элемента на основе атрибута `data-event-type`.
   * @param event mouse event object / объект события мыши
   * @returns detected target type / определенный тип целевого элемента
   */
  protected getTargetType(event: MouseEvent): string {
    const type = (event.target as HTMLElement | null)
      ?.closest?.<HTMLElement>('[data-event-type]')
      ?.dataset
      ?.eventType

    return type ?? 'click'
  }

  /**
   * Returns the component value or falls back to the index.
   *
   * Возвращает значение компонента или индекс в качестве запасного значения.
   * @returns component value or index / значение компонента или индекс
   */
  protected getValue(): EventClickValue['value'] | undefined {
    return this.props?.value ?? this.props?.index
  }

  /**
   * Triggers the component click emits (click and clickLite).
   *
   * Вызывает события клика компонента (click и clickLite).
   * @param event mouse event object / объект события мыши
   * @param options processed click payload / обработанная полезная нагрузка клика
   */
  protected emit(
    event: MouseEvent,
    options: EventClickValue
  ): void {
    if (this.emits) {
      this.emits('click', event, options)
      this.emits('clickLite', options)
    }
  }

  /**
   * Performs client-side navigation using the router if `to` property is set.
   *
   * Выполняет клиентскую навигацию с использованием роутера, если установлено свойство `to`.
   * @returns true if navigation was handled by the router, false otherwise / true, если навигация была обработана роутером, иначе false
   */
  protected toRouter(): boolean {
    const to = this.props?.to

    if (
      to
      && this.isEnabled()
    ) {
      RouterItemRef.push(to)
      return true
    }

    return false
  }
}
