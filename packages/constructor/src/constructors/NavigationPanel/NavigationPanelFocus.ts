import { nextTick, type Ref, watch } from 'vue'
import type { DesignName } from '@dxtmisha/functional'

import { TabIndexInclude } from '../../classes/TabIndexInclude'

import type { NavigationPanelState } from './NavigationPanelState'

/** Selector of a menu item inside a list / Селектор пункта меню внутри списка */
const NAVIGATION_PANEL_ITEM_SELECTOR = '[data-value]'

/** Selector of the selected menu item / Селектор выбранного пункта меню */
const NAVIGATION_PANEL_SELECTED_SELECTOR = '[data-value][aria-selected="true"], [data-value][aria-current="page"], [data-value][class*="--selected"]'

/** Positions of the menu lists in the panel / Положения списков меню в панели */
const NAVIGATION_PANEL_POSITIONS = ['top', 'bottom']

/**
 * Saves the focus when the additional menu opens and returns it when the menu closes.
 * A menu which replaces the lists takes the focus of them, otherwise Escape would not reach the panel.
 * On closing the focus goes to the last focused element, then to the selected item, then to the first item.
 *
 * Запоминает фокус при открытии дополнительного меню и возвращает его при закрытии.
 * Меню, заменяющее списки, забирает их фокус, иначе Escape не дошёл бы до панели.
 * При закрытии фокус получает последний сфокусированный элемент, затем выбранный пункт, затем первый пункт.
 */
export class NavigationPanelFocus extends TabIndexInclude<HTMLDivElement> {
  /**
   * Constructor
   *
   * Конструктор
   * @param element root element of the panel / корневой элемент панели
   * @param naming component naming helper / помощник именования компонента
   * @param state panel state getter / геттер состояния панели
   */
  constructor(
    element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly state: () => NavigationPanelState
  ) {
    super(element)
  }

  /**
   * Watches the opening and closing of the additional menu.
   *
   * Следит за открытием и закрытием дополнительного меню.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.state().getMenu(),
        this.update
      )
    )
  }

  /**
   * Stops watching and forgets the saved element.
   *
   * Останавливает наблюдение и забывает сохранённый элемент.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.destroy()
  }

  /**
   * Checks whether the focus may be moved: it is lost or it stays inside the closing menu.
   * A focus moved by the user to another element is not taken away.
   *
   * Проверяет, можно ли переместить фокус: он потерян или остался внутри закрывающегося меню.
   * Фокус, перенесённый пользователем на другой элемент, не отбирается.
   * @returns true if the focus may be moved / true, если фокус можно переместить
   */
  protected isFocusFree(): boolean {
    const element = document.activeElement

    return !element
      || element === document.body
      || Boolean(this.getElement()?.contains(element.closest(this.getSubClassSelector('menuBody'))))
  }

  /**
   * Checks whether the focused element disappears with the lists which the menu of the full view replaces.
   *
   * Проверяет, исчезнет ли сфокусированный элемент вместе со списками, которые заменяет меню полного вида.
   * @returns true if the focus is about to be lost / true, если фокус вот-вот потеряется
   */
  protected isFocusLeaving(): boolean {
    const element = document.activeElement

    return !this.state().isCompact()
      && Boolean(this.getElement()?.contains(element?.closest(this.getListSelector()) ?? null))
  }

  /**
   * Checks whether the element can get the focus back. The opacity is not checked,
   * because the returning lists are still fading in.
   *
   * Проверяет, может ли элемент получить фокус обратно. Прозрачность не проверяется,
   * потому что возвращающиеся списки ещё проявляются.
   * @param element element to check / проверяемый элемент
   * @returns true if the element can be focused / true, если элемент может получить фокус
   */
  protected isReturnElement(element: HTMLElement): boolean {
    return element !== document.body
      && element.isConnected
      && !element.closest(`${this.getSubClassSelector('menuBody')}, [inert]`)
      && element.checkVisibility?.({ checkVisibilityCSS: true }) !== false
  }

  /**
   * Returns the menu item of the panel lists.
   *
   * Возвращает пункт меню из списков панели.
   * @param selector item selector / селектор пункта
   * @returns item element / элемент пункта
   */
  protected getItem(selector: string): HTMLElement | undefined {
    return this.getLists()
      .flatMap(list => Array.from(list.querySelectorAll<HTMLElement>(selector)))
      .find(element => this.isReturnElement(element))
  }

  /**
   * Returns the selector of the menu lists.
   *
   * Возвращает селектор списков меню.
   * @returns selector / селектор
   */
  protected getListSelector(): string {
    return NAVIGATION_PANEL_POSITIONS
      .map(position => this.getSubClassSelector(position))
      .join(', ')
  }

  /**
   * Returns the menu lists of the current view, the top one first.
   *
   * Возвращает списки меню текущего вида, верхний — первым.
   * @returns list elements / элементы списков
   */
  protected getLists(): HTMLElement[] {
    return Array.from(this.getElement()?.querySelectorAll<HTMLElement>(this.getListSelector()) ?? [])
      .filter(list => this.isReturnElement(list))
  }

  /**
   * Returns the element of the menu of the full view which takes the focus: the first focusable one or the menu itself.
   * The opacity is not checked, because the menu is still fading in.
   *
   * Возвращает элемент меню полного вида, забирающий фокус: первый фокусируемый или само меню.
   * Прозрачность не проверяется, потому что меню ещё проявляется.
   * @returns element or undefined / элемент или undefined
   */
  protected getMenuElement(): HTMLElement | undefined {
    const menu = this.getElement()
      ?.querySelector<HTMLElement>(`${this.getSubClassSelector('view')} ${this.getSubClassSelector('menuBody')}`)

    if (!menu) {
      return undefined
    }

    return Array.from(this.getFocusableCandidates() ?? [])
      .find(element => menu.contains(element)
        && !element.closest('[inert]')
        && element.checkVisibility?.({ checkVisibilityCSS: true }) !== false)
      ?? menu
  }

  /**
   * Returns the element which gets the focus back.
   *
   * Возвращает элемент, которому возвращается фокус.
   * @returns element or undefined / элемент или undefined
   */
  protected getReturnElement(): HTMLElement | undefined {
    const element = this.oldElement as HTMLElement | undefined

    if (element && this.isReturnElement(element)) {
      return element
    }

    return (element && this.getSameElement(element))
      ?? this.getItem(NAVIGATION_PANEL_SELECTED_SELECTOR)
      ?? this.getItem(NAVIGATION_PANEL_ITEM_SELECTOR)
  }

  /**
   * Returns the new element of a list or of an item which was rendered again.
   *
   * Возвращает новый элемент списка или пункта, который был отрендерен заново.
   * @param element saved element / запомненный элемент
   * @returns element or undefined / элемент или undefined
   */
  protected getSameElement(element: HTMLElement): HTMLElement | undefined {
    const value = element.dataset.value

    if (value !== undefined) {
      return this.getLists()
        .flatMap(list => Array.from(list.querySelectorAll<HTMLElement>(NAVIGATION_PANEL_ITEM_SELECTOR)))
        .find(item => item.dataset.value === value && this.isReturnElement(item))
    }

    return this.getLists().find(list => NAVIGATION_PANEL_POSITIONS.some((position) => {
      const name = this.naming.getSubClass(position)

      return element.classList.contains(name) && list.classList.contains(name)
    }))
  }

  /**
   * Returns the selector of a panel subclass.
   *
   * Возвращает селектор подкласса панели.
   * @param name subclass name / название подкласса
   * @returns selector / селектор
   */
  protected getSubClassSelector(name: string): string {
    return `.${this.naming.getSubClass(name)}`
  }

  /**
   * Saves the focus on opening and returns it on closing. Switching between menus keeps the first saved element.
   *
   * Запоминает фокус при открытии и возвращает при закрытии.
   * Переключение между меню сохраняет первый запомненный элемент.
   * @param menu current menu / текущее меню
   * @param previous previous menu / предыдущее меню
   */
  protected readonly update = async (menu?: string, previous?: string): Promise<void> => {
    if (menu) {
      if (!previous) {
        this.updateOldElement()

        // It is checked before the DOM update, which removes the lists
        if (this.isFocusLeaving()) {
          await nextTick()
          this.getMenuElement()?.focus({ preventScroll: true })
        }
      }

      return
    }

    // The lists of the full view appear again only after the DOM update
    await nextTick()

    if (!this.state().getMenu() && this.isFocusFree()) {
      this.oldElement = this.getReturnElement()
      this.reset()
    }
  }
}
