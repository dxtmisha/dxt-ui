import type { Ref } from 'vue'
import { DesignLifecycleAbstract, type DesignName, isDomRuntime } from '@dxtmisha/functional'

import type { ChartProps } from './props'

/**
 * Batches DOM bounding-box overlap detection to hide colliding chart labels cleanly.
 * Uses `requestAnimationFrame` in DOM runtimes and safely no-ops in SSR.
 *
 * Пакетно выполняет проверку пересечений подписей графика в DOM для скрытия накладывающихся текстов.
 * Использует `requestAnimationFrame` в браузере и безопасно пропускается в SSR.
 */
export class ChartOverlap extends DesignLifecycleAbstract {
  /** Pending animation frame handle / Идентификатор запланированного кадра анимации */
  protected frameId?: number

  /**
   * Constructor for ChartOverlap.
   *
   * Конструктор для ChartOverlap.
   * @param props component properties / свойства компонента
   * @param element root chart element reference / ссылка на корневой элемент графика
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly props: Readonly<ChartProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName
  ) {
    super()
  }

  /**
   * Runs an initial overlap check after mounting.
   *
   * Запускает первичную проверку пересечений после монтирования.
   */
  override readonly onMounted = (): void => {
    this.schedule()
  }

  /**
   * Cancels pending animation frames on unmount.
   *
   * Отменяет ожидающий кадр анимации при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.cancel()
  }

  /**
   * Schedules a batched overlap collision check on the next animation frame.
   *
   * Планирует пакетную проверку пересечений подписей на следующем кадре анимации.
   */
  readonly schedule = (): void => {
    if (!isDomRuntime() || this.frameId !== undefined) {
      return
    }

    if (typeof requestAnimationFrame === 'function') {
      this.frameId = requestAnimationFrame(() => {
        this.frameId = undefined
        this.checkCollisions()
      })
    } else {
      this.checkCollisions()
    }
  }

  /**
   * Cancels any queued overlap frame callback.
   *
   * Отменяет запланированный кадр проверки пересечений.
   */
  readonly cancel = (): void => {
    if (this.frameId !== undefined && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.frameId)
    }

    this.frameId = undefined
  }

  /**
   * Measures labels before applying visibility changes. Earlier priority labels and later regular labels win ties.
   *
   * Измеряет подписи до изменения видимости. При пересечении побеждает первая приоритетная или последняя обычная подпись.
   */
  readonly checkCollisions = (): void => {
    if (!isDomRuntime() || !this.element.value) {
      return
    }

    const labels = Array.from(
      this.element.value.querySelectorAll<HTMLElement>('[data-chart-label="true"]'),
      label => ({
        label,
        rectangle: label.getBoundingClientRect(),
        priority: label.dataset.chartLabelPriority === 'true'
      })
    )

    if (!labels.length) {
      return
    }

    const hideClass = `${this.naming.getSubClass('label')}--hide`
    const requestedGap = Number(this.props.labelCollisionGap ?? 2)
    // With a non-finite gap every comparison fails and almost all labels would be hidden.
    const gap = Number.isFinite(requestedGap) ? requestedGap : 2
    const occupied: DOMRect[] = []

    const check = ({ label, rectangle, priority }: typeof labels[number]): void => {
      const measurable = rectangle.width !== 0 || rectangle.height !== 0
      const hidden = measurable && occupied.some(other => !(
        rectangle.right + gap <= other.left
        || rectangle.left - gap >= other.right
        || rectangle.bottom + gap <= other.top
        || rectangle.top - gap >= other.bottom
      ))

      // Later regular labels participate even if they are themselves hidden by another label.
      if (measurable && (!priority || !hidden)) {
        occupied.push(rectangle)
      }

      label.classList.toggle(hideClass, hidden)

      if (hidden) {
        label.setAttribute('data-chart-label-hidden', 'true')
      } else {
        label.removeAttribute('data-chart-label-hidden')
      }
    }

    for (const item of labels) {
      if (item.priority) {
        check(item)
      }
    }

    for (let index = labels.length - 1; index >= 0; index--) {
      if (!labels[index].priority) {
        check(labels[index])
      }
    }
  }
}
