import { isDomRuntime } from '@dxtmisha/functional'
import type { MotionTransformElement } from './MotionTransformElement'

/**
 * Class for managing size calculation.
 *
 * Класс для управления вычислением размера.
 */
export class MotionTransformSize {
  /** Top offset for transform / Верхнее смещение для трансформации */
  top: string | null = null
  /** Left offset for transform / Левое смещение для трансформации */
  left: string | null = null
  /** Head width value / Ширина шапки */
  headWidth: string | null = null
  /** Total height value / Общая высота */
  height: string | null = null
  /** Scale factor / Коэффициент масштаба */
  scale: string | null = null

  /** Context width / Ширина контекста */
  contextWidth: string | null = null
  /** Context height / Высота контекста */
  contextHeight: string | null = null

  /** Head height value / Высота шапки */
  headHeight: string | null = null
  /** Head scale factor / Коэффициент масштаба шапки */
  headScale: string | null = null

  /** Body height value / Высота тела */
  bodyHeight: string | null = null

  /**
   * Constructor.
   *
   * Конструктор.
   * @param element helper object getter for element operations / геттер вспомогательного объекта для работы с элементами
   */
  constructor(
    protected readonly element: () => MotionTransformElement
  ) {}

  /**
   * Update all sizes.
   *
   * Обновить все размеры.
   */
  update(): void {
    const element = this.element()
    const rect = element.rect

    if (
      rect
      && rect.width
      && isDomRuntime()
      && window.innerWidth > 0
      && window.innerHeight > 0
    ) {
      const elementHead = element.elementHead
      const elementBody = element.elementBody

      const scale = 1 / window.innerWidth * rect.width
      const headScale = 1 / rect.width * window.innerWidth

      this.top = scale === 1 ? '0px' : `${rect.top - (scale * rect.top / (scale - 1))}px`
      this.left = scale === 1 ? '0px' : `${rect.left - (scale * rect.left / (scale - 1))}px`
      this.height = `${100 / window.innerHeight * rect.height * headScale}%`
      this.scale = scale.toString()

      this.contextWidth = `${rect.width}px`
      this.contextHeight = `${rect.height}px`

      if (elementHead) {
        const targetElement = element.getElement()
        let borderHeight = 0

        if (targetElement) {
          const computedStyle = window.getComputedStyle(targetElement)

          if (computedStyle.boxSizing === 'border-box') {
            borderHeight = (parseFloat(computedStyle.borderTopWidth) || 0)
              + (parseFloat(computedStyle.borderBottomWidth) || 0)
          }
        }

        const headHeight = elementHead.offsetHeight ?? 0

        this.headWidth = `${rect.width}px`
        this.headHeight = `${headHeight + borderHeight}px`
        this.headScale = headScale.toString()

        if (elementBody) {
          this.bodyHeight = `${elementBody.offsetHeight + (element.isSection() ? headHeight : 0) + borderHeight}px`
        }
      }
    }
  }

  /**
   * Restores all data to original.
   *
   * Восстанавливает все данные на изначальные.
   */
  reset(): void {
    this.top = null
    this.left = null
    this.height = null
    this.scale = null

    this.contextWidth = null
    this.contextHeight = null

    this.headWidth = null
    this.headHeight = null
    this.headScale = null

    this.bodyHeight = null
  }
}
