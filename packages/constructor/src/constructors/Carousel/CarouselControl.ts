// ai-none

import { type Ref, unref } from 'vue'
import { type ConstrBind, isMetaKey, isRtl } from '@dxtmisha/functional'

import type { CarouselAutoplay } from './CarouselAutoplay'
import type { CarouselSelected } from './CarouselSelected'
import type { CarouselProps } from './props'

/** Editable elements selector ignored by carousel keyboard navigation / Селектор редактируемых элементов, игнорируемых клавиатурной навигацией */
const EDITABLE_SELECTOR = /* #__PURE__ */ [
  'input',
  'textarea',
  'select',
  '[contenteditable]:not([contenteditable="false"])'
].join(', ')

/**
 * Handles keyboard navigation (Arrow keys respecting RTL/vertical orientation, Home, and End)
 * for Carousel containers.
 *
 * Обрабатывает клавиатурную навигацию (стрелки с учётом RTL и вертикальной ориентации, Home и End)
 * для контейнеров Carousel.
 */
export class CarouselControl {
  /**
   * Checks whether keyboard navigation is enabled for the given properties.
   *
   * Проверяет, включена ли клавиатурная навигация для переданных свойств.
   * @param props component properties / свойства компонента
   * @returns true if enabled / true, если включена
   */
  static is(props?: Readonly<CarouselProps>): boolean {
    return props?.control !== false
  }

  /**
   * Constructor for CarouselControl.
   *
   * Конструктор для CarouselControl.
   * @param props component properties / свойства компонента
   * @param trackElement ref to the track element used for RTL detection / ссылка на элемент дорожки для определения RTL
   * @param autoplay lazy getter for autoplay controller / ленивый геттер контроллера автовоспроизведения
   * @param selected lazy getter for slide selection controller / ленивый геттер контроллера выбора слайдов
   */
  constructor(
    protected readonly props: Readonly<CarouselProps>,
    protected readonly trackElement: Ref<HTMLDivElement | undefined>,
    protected readonly autoplay: () => CarouselAutoplay | undefined,
    protected readonly selected: () => CarouselSelected
  ) {}

  /**
   * Returns keyboard event listener bindings for the root carousel element.
   *
   * Возвращает привязки обработчиков клавиатуры для корневого элемента карусели.
   * @returns event bindings dictionary / словарь привязок событий
   */
  get binds(): ConstrBind {
    if (!CarouselControl.is(this.props)) {
      return {}
    }

    return {
      onKeydown: this.onKeydown
    }
  }

  /**
   * Handles keydown events for arrow, Home, and End navigation.
   *
   * Обрабатывает события нажатия клавиш для навигации стрелками, Home и End.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  protected readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || isMetaKey(event)
      || !CarouselControl.is(this.props)
      || this.isEditableTarget(event.target)
    ) {
      return
    }

    const vertical = Boolean(this.props.vertical)
    const rtl = !vertical && isRtl(unref(this.trackElement))

    if (vertical) {
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        this.selected().next()
        this.autoplay()?.onInteraction()
        return
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        this.selected().previous()
        this.autoplay()?.onInteraction()
        return
      }
    } else {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        if (rtl) {
          this.selected().previous()
        } else {
          this.selected().next()
        }
        this.autoplay()?.onInteraction()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        if (rtl) {
          this.selected().next()
        } else {
          this.selected().previous()
        }
        this.autoplay()?.onInteraction()
        return
      }
    }

    if (event.key === 'Home') {
      event.preventDefault()
      this.selected().first()
      this.autoplay()?.onInteraction()
    } else if (event.key === 'End') {
      event.preventDefault()
      this.selected().last()
      this.autoplay()?.onInteraction()
    }
  }

  /**
   * Checks whether the event target is an editable form control.
   *
   * Проверяет, является ли цель события редактируемым элементом формы.
   * @param target event target / цель события
   * @returns true if editable / true, если элемент редактируемый
   */
  protected isEditableTarget(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) {
      return false
    }

    return Boolean(target.closest(EDITABLE_SELECTOR))
  }
}
