import { nextTick, type Ref } from 'vue'
import type { DesignName } from '@dxtmisha/functional'

import type { MotionFadeSizeValue } from './basicTypes'
import type { MotionFadeProps } from './props'

/**
 * Class for animating the size of MotionFade when the slide changes, so that neighboring elements move smoothly.
 * Duration and easing are taken from the CSS transition values of the root element.
 *
 * Класс для анимации размера MotionFade при смене слайда, чтобы соседние элементы смещались плавно.
 * Длительность и функция плавности берутся из значений CSS-перехода корневого элемента.
 */
export class MotionFadeSize {
  /** Running size animations / Выполняющиеся анимации размера */
  protected animations: Animation[] = []

  /**
   * Checks whether the size animation is enabled.
   *
   * Проверяет, включена ли анимация размера.
   * @param props input data / входные данные
   * @returns true if enabled / true, если включена
   */
  static is(props: Readonly<MotionFadeProps>): boolean {
    return Boolean(props.animationSize)
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param element root element / корневой элемент
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly props: Readonly<MotionFadeProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName
  ) {}

  /**
   * Remembers the current size. Must be called before the slide is changed,
   * and the returned function after it, so that the new size is measured after the DOM update.
   *
   * Запоминает текущий размер. Вызывать нужно до смены слайда,
   * а возвращённую функцию — после неё, чтобы новый размер измерялся после обновления DOM.
   * @returns function that plays the animation or undefined when disabled / функция запуска анимации или undefined, если отключена
   */
  start(): (() => void) | undefined {
    const element = this.element.value

    if (
      element
      && MotionFadeSize.is(this.props)
    ) {
      const from = this.getSize(element)
      const outgoing = this.getSlide(element)
      const outgoingWidth = outgoing ? this.getSize(outgoing).width : undefined

      return () => {
        nextTick(() => this.play(element, from, outgoing, outgoingWidth))
      }
    }

    return undefined
  }

  /**
   * Cancels the running animations.
   *
   * Отменяет выполняющиеся анимации.
   */
  stop(): void {
    this.animations.forEach(animation => animation.cancel())
    this.animations = []
  }

  /**
   * Returns the active slide element.
   *
   * Возвращает элемент активного слайда.
   * @param element root element / корневой элемент
   * @returns slide element or null / элемент слайда или null
   */
  protected getSlide(element: HTMLElement): HTMLElement | null {
    return element.querySelector<HTMLElement>(`:scope > .${this.naming.getSubClass('slide--active')}`)
  }

  /**
   * Returns the current size of the element, including a running animation.
   *
   * Возвращает текущий размер элемента с учётом выполняющейся анимации.
   * @param element measured element / измеряемый элемент
   * @returns element size / размер элемента
   */
  protected getSize(element: HTMLElement): MotionFadeSizeValue {
    const { width, height } = getComputedStyle(element)

    return { width, height }
  }

  /**
   * Returns the animation timing defined by the styles of the root element.
   *
   * Возвращает параметры анимации, заданные стилями корневого элемента.
   * @param element root element / корневой элемент
   * @returns animation options / параметры анимации
   */
  protected getOptions(element: HTMLElement): KeyframeAnimationOptions {
    const { transitionDuration, transitionTimingFunction } = getComputedStyle(element)

    return {
      duration: (Number.parseFloat(transitionDuration) || 0) * 1000,
      easing: transitionTimingFunction || 'ease'
    }
  }

  /**
   * Starts an animation and remembers it.
   *
   * Запускает анимацию и запоминает её.
   * @param element animated element / анимируемый элемент
   * @param from initial frame / начальный кадр
   * @param to final frame / конечный кадр
   * @param options animation options / параметры анимации
   */
  protected add(
    element: HTMLElement,
    from: Keyframe,
    to: Keyframe,
    options: KeyframeAnimationOptions
  ): void {
    this.animations.push(element.animate([from, to], options))
  }

  /**
   * Animates from the remembered size to the current one.
   *
   * Анимирует переход от запомненного размера к текущему.
   * @param element root element / корневой элемент
   * @param from remembered size / запомненный размер
   * @param outgoing outgoing slide element / элемент уходящего слайда
   * @param outgoingWidth width of the outgoing slide / ширина уходящего слайда
   */
  protected play(
    element: HTMLElement,
    from: MotionFadeSizeValue,
    outgoing: HTMLElement | null,
    outgoingWidth: string | undefined
  ): void {
    this.stop()

    const to = this.getSize(element)

    if (
      from.width === to.width
      && from.height === to.height
    ) {
      return
    }

    const incoming = this.getSlide(element)
    const incomingWidth = incoming ? this.getSize(incoming).width : undefined
    const options = this.getOptions(element)
    const clip = { overflow: 'clip', minWidth: '0', minHeight: '0' }

    this.add(element, { ...from, ...clip }, { ...to, ...clip }, options)

    // The slides keep their own width, otherwise the text would rewrap on every frame
    // Слайды сохраняют свою ширину, иначе текст переносился бы на каждом кадре
    if (from.width !== to.width) {
      this.freeze(outgoing, outgoingWidth, options)
      this.freeze(incoming, incomingWidth, options)
    }
  }

  /**
   * Holds the width of a slide for the duration of the animation.
   *
   * Удерживает ширину слайда на время анимации.
   * @param slide slide element / элемент слайда
   * @param width held width / удерживаемая ширина
   * @param options animation options / параметры анимации
   */
  protected freeze(
    slide: HTMLElement | null,
    width: string | undefined,
    options: KeyframeAnimationOptions
  ): void {
    if (
      slide
      && width
    ) {
      const frame = { width, maxWidth: 'none' }

      this.add(slide, frame, frame, options)
    }
  }
}
