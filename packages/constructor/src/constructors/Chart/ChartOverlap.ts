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
   * Measures visible label bounding boxes and toggles the hidden modifier on colliding non-priority labels.
   *
   * Измеряет ограничивающие прямоугольники подписей и скрывает пересекающиеся неприоритетные подписи.
   */
  readonly checkCollisions = (): void => {
    if (!isDomRuntime() || !this.element.value) {
      return
    }

    const labels = Array.from(this.element.value.querySelectorAll<HTMLElement>('[data-chart-label="true"]'))

    if (labels.length === 0) {
      return
    }

    const hideClass = `${this.naming.getSubClass('label')}--hide`
    const gap = this.props.labelCollisionGap ?? 2
    const rectangles = labels.map(label => label.getBoundingClientRect())

    labels.forEach((label) => {
      label.classList.remove(hideClass)
      label.removeAttribute('data-chart-label-hidden')
    })

    const isColliding = (first: DOMRect, second: DOMRect): boolean => !(
      first.right + gap <= second.left
      || first.left - gap >= second.right
      || first.bottom + gap <= second.top
      || first.top - gap >= second.bottom
    )

    // Pass 1: resolve collisions among priority labels (keep earlier priority label)
    labels.forEach((candidate, candidateIndex) => {
      if (candidate.dataset.chartLabelPriority !== 'true') {
        return
      }

      const candidateRect = rectangles[candidateIndex]

      if (candidateRect.width === 0 && candidateRect.height === 0) {
        return
      }

      for (let otherIndex = 0; otherIndex < candidateIndex; otherIndex++) {
        const other = labels[otherIndex]

        if (other.dataset.chartLabelPriority !== 'true' || other.classList.contains(hideClass)) {
          continue
        }

        const otherRect = rectangles[otherIndex]

        if (otherRect.width === 0 && otherRect.height === 0) {
          continue
        }

        if (isColliding(candidateRect, otherRect)) {
          candidate.classList.add(hideClass)
          candidate.setAttribute('data-chart-label-hidden', 'true')
          break
        }
      }
    })

    // Pass 2: resolve non-priority labels against visible priority labels and earlier visible non-priority labels
    labels.forEach((candidate, candidateIndex) => {
      if (candidate.dataset.chartLabelPriority === 'true') {
        return
      }

      const candidateRect = rectangles[candidateIndex]

      if (candidateRect.width === 0 && candidateRect.height === 0) {
        return
      }

      for (let otherIndex = 0; otherIndex < labels.length; otherIndex++) {
        if (candidateIndex === otherIndex) {
          continue
        }

        const other = labels[otherIndex]
        const isOtherPriority = other.dataset.chartLabelPriority === 'true'

        if (!isOtherPriority && otherIndex <= candidateIndex) {
          continue
        }

        if (other.classList.contains(hideClass)) {
          continue
        }

        const otherRect = rectangles[otherIndex]

        if (otherRect.width === 0 && otherRect.height === 0) {
          continue
        }

        if (isColliding(candidateRect, otherRect)) {
          candidate.classList.add(hideClass)
          candidate.setAttribute('data-chart-label-hidden', 'true')
          break
        }
      }
    })
  }
}
