import { ref } from 'vue'
import type { ConstrBind } from '@dxtmisha/functional'

import type { CardMediaProps } from './props'

/** Default interval between slides in milliseconds / Интервал между слайдами по умолчанию в миллисекундах */
const AUTOPLAY_ON_HOVER_DELAY = 1500

/**
 * Plays the carousel only while the mouse pointer is over the element.
 * Touch devices have no hover, there the slides are switched by a swipe.
 *
 * Проигрывает карусель, только пока указатель мыши находится над элементом.
 * На сенсорных устройствах наведения нет, там слайды переключаются свайпом.
 */
export class CardMediaAutoplayOnHover {
  /**
   * Checks whether autoplay on hover is enabled.
   *
   * Проверяет, включено ли автовоспроизведение по наведению.
   * @param props component properties / свойства компонента
   * @returns true if enabled / true, если включено
   */
  static is(props?: Readonly<Pick<CardMediaProps, 'autoplayOnHover'>>): boolean {
    return Boolean(props?.autoplayOnHover)
  }

  /** Whether the mouse pointer is over the element / Находится ли указатель мыши над элементом */
  protected readonly isHover = ref(false)

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<Pick<CardMediaProps, 'autoplayOnHover' | 'carouselAttrs'>>
  ) {
  }

  /** Pointer handlers of the hovered element / Обработчики указателя наводимого элемента */
  get binds(): ConstrBind {
    if (!CardMediaAutoplayOnHover.is(this.props)) {
      return {}
    }

    return {
      onPointerenter: this.onPointerenter,
      onPointerleave: this.onPointerleave
    }
  }

  /** Carousel properties with the autoplay state, own values of the carousel have priority / Свойства карусели с состоянием автовоспроизведения, собственные значения карусели в приоритете */
  get carouselAttrs(): CardMediaProps['carouselAttrs'] {
    const carouselAttrs = this.props.carouselAttrs

    if (
      !carouselAttrs
      || !CardMediaAutoplayOnHover.is(this.props)
    ) {
      return carouselAttrs
    }

    return {
      autoplay: this.isHover.value ? this.getDelay() : false,
      loop: true,
      pauseOnFocus: false,
      pauseOnHover: false,
      showAutoplayControl: false,
      ...carouselAttrs
    }
  }

  /**
   * Interval between slides.
   *
   * Интервал между слайдами.
   * @returns delay in milliseconds / задержка в миллисекундах
   */
  protected getDelay(): number {
    const delay = this.props.autoplayOnHover

    return typeof delay === 'number' && delay > 0 ? delay : AUTOPLAY_ON_HOVER_DELAY
  }

  /**
   * Starts playing for the mouse, a touch would leave the carousel playing.
   *
   * Запускает проигрывание для мыши, от касания карусель осталась бы включённой.
   * @param event pointer event / событие указателя
   */
  protected readonly onPointerenter = (event: PointerEvent): void => {
    if (event.pointerType !== 'touch') {
      this.isHover.value = true
    }
  }

  /** Stops playing / Останавливает проигрывание */
  protected readonly onPointerleave = (): void => {
    this.isHover.value = false
  }
}
