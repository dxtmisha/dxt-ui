import { watch } from 'vue'
import { DesignLifecycleAbstract, isDomRuntime } from '@dxtmisha/functional'

import type { TableOfContentsProps } from './props'

/**
 * Follows the page scroll and finds the heading being read.
 *
 * Следит за прокруткой страницы и находит читаемый заголовок.
 */
export class TableOfContentsScroll extends DesignLifecycleAbstract {
  /** Scheduled animation frame / Запланированный кадр анимации */
  protected frame?: number

  /**
   * @param props component properties / свойства компонента
   * @param onChange receives the identifier of the current heading / получает идентификатор текущего заголовка
   */
  constructor(
    protected readonly props: Readonly<TableOfContentsProps>,
    protected readonly onChange: (id: string) => void
  ) {
    super()
  }

  /** Starts following the scroll / Начинает отслеживать прокрутку */
  override readonly onMounted = (): void => {
    if (!isDomRuntime()) {
      return
    }

    // Capture also catches the scroll of inner containers
    window.addEventListener('scroll', this.schedule, { capture: true, passive: true })
    window.addEventListener('resize', this.schedule, { passive: true })
    this.schedule()

    // Headings of an article loaded later are checked without waiting for a scroll
    this.registerWatch(watch(() => this.props.list, this.schedule, { flush: 'post' }))
  }

  /** Stops following the scroll / Прекращает отслеживать прокрутку */
  override readonly onUnmounted = (): void => {
    if (!isDomRuntime()) {
      return
    }

    window.removeEventListener('scroll', this.schedule, { capture: true })
    window.removeEventListener('resize', this.schedule)
    this.stopAll()

    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame)
      this.frame = undefined
    }
  }

  /** Checks the headings once per frame / Проверяет заголовки один раз за кадр */
  protected readonly schedule = (): void => {
    this.frame ??= requestAnimationFrame(() => {
      this.frame = undefined
      this.update()
    })
  }

  /**
   * Reports the last heading above the reading line. The line is counted from the top of the
   * scrolled container of the article, or of the window. At the very end of the scroll the last
   * heading is current, because it may never reach the line.
   *
   * Сообщает о последнем заголовке выше линии чтения. Линия отсчитывается от верха прокручиваемого
   * контейнера статьи или окна. В самом конце прокрутки текущим становится последний заголовок,
   * так как он может не доехать до линии.
   */
  protected update(): void {
    const offset = this.props.offset ?? 0
    const elements: HTMLElement[] = []

    for (const item of this.props.list ?? []) {
      const element = document.getElementById(item.id)

      if (element) {
        elements.push(element)
      }
    }

    const first = elements[0]

    if (!first) {
      return
    }

    const container = this.getScrollContainer(first)
    const scroller = container ?? document.documentElement
    const line = offset + (container ? Math.max(0, container.getBoundingClientRect().top) : 0)
    const isEnd = scroller.scrollTop > 0
      && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1

    // Before the first heading is reached, it is still the current one
    let current: HTMLElement = first

    for (const element of elements) {
      if (
        isEnd
        || element.getBoundingClientRect().top <= line
      ) {
        current = element
      }
    }

    this.onChange(current.id)
  }

  /**
   * Returns the closest scrolled container of the element inside the page.
   *
   * Возвращает ближайший прокручиваемый контейнер элемента внутри страницы.
   * @param element heading element / элемент заголовка
   * @returns container, or undefined when the page itself is scrolled / контейнер или undefined, если прокручивается сама страница
   */
  protected getScrollContainer(element: HTMLElement): HTMLElement | undefined {
    let parent = element.parentElement

    while (
      parent
      && parent !== document.body
      && parent !== document.documentElement
    ) {
      if (
        parent.scrollHeight > parent.clientHeight
        && /auto|scroll/.test(getComputedStyle(parent).overflowY)
      ) {
        return parent
      }

      parent = parent.parentElement
    }

    return undefined
  }
}
