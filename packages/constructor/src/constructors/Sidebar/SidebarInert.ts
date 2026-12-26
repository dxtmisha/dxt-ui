import { isDomRuntime } from '@dxtmisha/functional'

/** Elements which stay available: not content of the page and containers of the windows / Элементы, остающиеся доступными: не содержимое страницы и контейнеры окон */
const IGNORE_SELECTOR = 'script,style,[data-window-teleport]'

/**
 * Makes the page around the panel inert. Only the upper panel stays available,
 * the previous one returns after it is closed.
 *
 * Делает страницу вокруг панели инертной. Доступной остаётся только верхняя панель,
 * предыдущая возвращается после её закрытия.
 */
export class SidebarInert {
  /** Panels over the page in the order of opening / Панели поверх страницы в порядке открытия */
  protected static readonly panels: HTMLElement[] = []

  /** Elements made inert by the panels / Элементы, сделанные инертными панелями */
  protected static blocked: Element[] = []

  /**
   * Adds the panel which covers the page.
   *
   * Добавляет панель, перекрывающую страницу.
   * @param panel root element of the panel / корневой элемент панели
   */
  static add(panel: HTMLElement): void {
    this.panels.push(panel)
    this.apply()
  }

  /**
   * Removes the panel which no longer covers the page.
   *
   * Убирает панель, которая больше не перекрывает страницу.
   * @param panel root element of the panel / корневой элемент панели
   */
  static remove(panel: HTMLElement): void {
    const index = this.panels.indexOf(panel)

    if (index !== -1) {
      this.panels.splice(index, 1)
      this.apply()
    }
  }

  /** Blocks everything beside the upper panel and its ancestors / Блокирует всё, кроме верхней панели и её предков */
  protected static apply(): void {
    this.blocked.forEach(element => element.removeAttribute('inert'))
    this.blocked = []

    let node: Element | null | undefined = this.panels.at(-1)

    while (isDomRuntime() && node?.parentElement && node !== document.body) {
      for (const sibling of node.parentElement.children) {
        // An element which is already inert belongs to someone else
        if (
          sibling !== node
          && !sibling.hasAttribute('inert')
          && !sibling.matches(IGNORE_SELECTOR)
        ) {
          sibling.setAttribute('inert', '')
          this.blocked.push(sibling)
        }
      }

      node = node.parentElement
    }
  }
}
