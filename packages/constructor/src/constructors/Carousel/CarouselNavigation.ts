// ai-none

import { mergeProps } from 'vue'
import { type ConstrBind } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { TextInclude } from '../../classes/TextInclude'
import type { ButtonPropsBasic } from '../Button'

import { CarouselAutoplay } from './CarouselAutoplay'
import type { CarouselSelected } from './CarouselSelected'
import type { CarouselTrack } from './CarouselTrack'
import type { CarouselProps } from './props'

/**
 * Builds visibility rules, disabled states, ARIA attributes, and Button bindings
 * for the previous, next, and autoplay controls of Carousel.
 *
 * Формирует правила видимости, состояния отключения, ARIA-атрибуты и привязки Button
 * для кнопок «Назад», «Вперёд» и переключения автовоспроизведения Carousel.
 */
export class CarouselNavigation {
  /**
   * Constructor for CarouselNavigation.
   *
   * Конструктор для CarouselNavigation.
   * @param props component properties / свойства компонента
   * @param trackId deterministic ID of the track element for `aria-controls` / детерминированный ID дорожки
   * @param getMaxIndex callback returning maximum reachable slide index / колбэк максимального достижимого индекса
   * @param autoplay lazy getter for autoplay controller / ленивый геттер контроллера автовоспроизведения
   * @param selected lazy getter for slide selection controller / ленивый геттер контроллера выбора слайдов
   * @param text lazy getter for localized text helper / ленивый геттер помощника локализации текстов
   * @param track lazy getter for track controller / ленивый геттер контроллера дорожки
   */
  constructor(
    protected readonly props: Readonly<CarouselProps>,
    protected readonly trackId: string,
    protected readonly getMaxIndex: () => number,
    protected readonly autoplay: () => CarouselAutoplay | undefined,
    protected readonly selected: () => CarouselSelected,
    protected readonly text: () => TextInclude,
    protected readonly track: () => CarouselTrack
  ) {}

  /**
   * Checks whether arrow navigation controls are allowed to render.
   *
   * Проверяет, разрешён ли показ кнопок навигации.
   * @returns true if arrows can be shown / true, если стрелки могут отображаться
   */
  isShowArrows(): boolean {
    if (this.props.showArrows === false) {
      return false
    }

    if (this.props.hideArrowsIfFit !== false) {
      return this.getMaxIndex() > 1
    }

    return true
  }

  /**
   * Checks whether the previous button is disabled.
   *
   * Проверяет, отключена ли кнопка «Назад».
   * @returns true if disabled / true, если отключена
   */
  isDisabledPrevious(): boolean {
    const maxIndex = this.getMaxIndex()

    if (maxIndex <= 1) {
      return true
    }

    if (this.props.loop) {
      return false
    }

    return this.selected().get() <= 1
  }

  /**
   * Checks whether the next button is disabled.
   *
   * Проверяет, отключена ли кнопка «Вперёд».
   * @returns true if disabled / true, если отключена
   */
  isDisabledNext(): boolean {
    const maxIndex = this.getMaxIndex()

    if (maxIndex <= 1) {
      return true
    }

    if (this.props.loop) {
      return false
    }

    return this.selected().get() >= maxIndex
  }

  /**
   * Checks whether the previous arrow button should be rendered.
   *
   * Проверяет, должна ли отображаться кнопка «Назад».
   * @returns true if visible / true, если видима
   */
  isShowPrevious(): boolean {
    return this.isShowArrows()
      && (!this.props.hideDisabledArrows || !this.isDisabledPrevious())
  }

  /**
   * Checks whether the next arrow button should be rendered.
   *
   * Проверяет, должна ли отображаться кнопка «Вперёд».
   * @returns true if visible / true, если видима
   */
  isShowNext(): boolean {
    return this.isShowArrows()
      && (!this.props.hideDisabledArrows || !this.isDisabledNext())
  }

  /**
   * Checks whether the autoplay toggle control should be rendered.
   *
   * Проверяет, должна ли отображаться кнопка переключения автовоспроизведения.
   * @returns true if visible / true, если видима
   */
  isShowAutoplay(): boolean {
    return CarouselAutoplay.is(this.props)
      && this.props.showAutoplayControl !== false
  }

  /**
   * Returns binding properties for the previous arrow button.
   *
   * Возвращает привязки свойств для кнопки «Назад».
   * @returns button bindings / привязки кнопки
   */
  getPreviousBinds(): ConstrBind<ButtonPropsBasic> {
    const label = this.text().previous
    const vertical = Boolean(this.props.vertical)

    return mergeProps(
      {
        icon: vertical ? this.props.iconArrowUp : this.props.iconArrowLeft,
        iconDir: !vertical,
        disabled: this.isDisabledPrevious(),
        hasLabelMinWidth: false,
        title: label,
        ...AriaStaticInclude.label(label),
        ...AriaStaticInclude.controls(this.trackId),
        onClick: () => {
          this.selected().previous()
          this.autoplay()?.onInteraction()
        }
      },
      (this.props.buttonPreviousAttrs ?? {}) as Record<string, unknown>
    ) as ConstrBind<ButtonPropsBasic>
  }

  /**
   * Returns binding properties for the next arrow button.
   *
   * Возвращает привязки свойств для кнопки «Вперёд».
   * @returns button bindings / привязки кнопки
   */
  getNextBinds(): ConstrBind<ButtonPropsBasic> {
    const label = this.text().next
    const vertical = Boolean(this.props.vertical)

    return mergeProps(
      {
        icon: vertical ? this.props.iconArrowDown : this.props.iconArrowRight,
        iconDir: !vertical,
        disabled: this.isDisabledNext(),
        hasLabelMinWidth: false,
        title: label,
        ...AriaStaticInclude.label(label),
        ...AriaStaticInclude.controls(this.trackId),
        onClick: () => {
          this.selected().next()
          this.autoplay()?.onInteraction()
        }
      },
      (this.props.buttonNextAttrs ?? {}) as Record<string, unknown>
    ) as ConstrBind<ButtonPropsBasic>
  }

  /**
   * Returns binding properties for the autoplay toggle button.
   *
   * Возвращает привязки свойств для кнопки управления автовоспроизведением.
   * @returns button bindings / привязки кнопки
   */
  getAutoplayBinds(): ConstrBind<ButtonPropsBasic> {
    const playing = Boolean(this.autoplay()?.isPlaying.value)
    const label = playing ? this.text().pause : this.text().play

    return mergeProps(
      {
        icon: playing ? this.props.iconPause : this.props.iconPlay,
        hasLabelMinWidth: false,
        title: label,
        ...AriaStaticInclude.label(label),
        ...AriaStaticInclude.pressed(playing),
        ...AriaStaticInclude.controls(this.trackId),
        onClick: () => {
          this.autoplay()?.toggle()
        }
      },
      (this.props.buttonAutoplayAttrs ?? {}) as Record<string, unknown>
    ) as ConstrBind<ButtonPropsBasic>
  }
}
