import { isFunction } from '@dxtmisha/functional'

import type { MotionFadeSelectedValue } from './basicTypes'
import type { MotionFadeSlots } from './types'

/**
 * Class for navigating the list of slides derived from component slots.
 *
 * Класс для навигации по списку слайдов, полученному из слотов компонента.
 */
export class MotionFadeSlides {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param slots component slots / слоты компонента
   */
  constructor(
    protected readonly slots?: MotionFadeSlots
  ) {}

  /**
   * Checks whether there is a slide with the given key.
   *
   * Проверяет, есть ли слайд с указанным ключом.
   * @param key slide key / ключ слайда
   * @returns true if the slide exists / true, если слайд существует
   */
  is(key: MotionFadeSelectedValue): boolean {
    return key !== undefined && this.get().includes(key)
  }

  /**
   * Returns the slide keys in the order of the slots.
   *
   * Возвращает ключи слайдов в порядке слотов.
   * @returns list of slide keys / список ключей слайдов
   */
  get(): string[] {
    return Object.keys(this.slots ?? {}).filter(key => isFunction(this.slots?.[key]))
  }

  /**
   * Returns the slide key shifted from the given one, looping at the edges.
   * An unknown current key resolves to the first slide.
   *
   * Возвращает ключ слайда, смещённый относительно переданного, с переходом по кругу.
   * Неизвестный текущий ключ даёт первый слайд.
   * @param current current slide key / ключ текущего слайда
   * @param step offset from the current slide / смещение от текущего слайда
   * @returns slide key or undefined when there are no slides / ключ слайда или undefined, если слайдов нет
   */
  getByStep(
    current: MotionFadeSelectedValue,
    step: number
  ): MotionFadeSelectedValue {
    const slides = this.get()
    const index = current === undefined ? -1 : slides.indexOf(current)

    if (index === -1) {
      return slides[0]
    }

    return slides[(index + step + slides.length) % slides.length]
  }
}
