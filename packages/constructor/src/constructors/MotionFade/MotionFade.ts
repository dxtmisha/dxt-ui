import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { ModelInclude } from '../../classes/ModelInclude'
import { TabIndexInclude } from '../../classes/TabIndexInclude'

import { MotionFadeFocus } from './MotionFadeFocus'
import { MotionFadeSize } from './MotionFadeSize'
import { MotionFadeSlides } from './MotionFadeSlides'
import { MotionFadeStatus } from './MotionFadeStatus'

import type { MotionFadeSelectedValue } from './basicTypes'
import type { MotionFadeComponents, MotionFadeEmits, MotionFadeSlots } from './types'
import type { MotionFadeProps } from './props'

/** MotionFade dependency constructors type / Тип конструкторов зависимостей MotionFade */
export type MotionFadeConstructors = {
  /** Focus keeping constructor / Конструктор сохранения фокуса */
  focus: typeof MotionFadeFocus
  /** Model synchronization constructor / Конструктор синхронизации модели */
  model: typeof ModelInclude<MotionFadeSelectedValue>
  /** Size animation constructor / Конструктор анимации размера */
  size: typeof MotionFadeSize
  /** Slides list constructor / Конструктор списка слайдов */
  slides: typeof MotionFadeSlides
  /** Transition status constructor / Конструктор статуса перехода */
  status: typeof MotionFadeStatus
  /** Focus management constructor of the active slide / Конструктор управления фокусом активного слайда */
  tabIndex: typeof TabIndexInclude
}

/**
 * Controller class for switching slides with the Material "fade through" animation (MotionFade):
 * the outgoing slide fades out, then the incoming one fades in, without moving or scaling.
 *
 * Класс-контроллер переключения слайдов с анимацией Material "fade through" (MotionFade):
 * уходящий слайд гаснет, затем проявляется новый, без смещения и масштабирования.
 */
export class MotionFade extends DesignLogicAbstract<
  HTMLDivElement,
  MotionFadeComponents,
  MotionFadeEmits,
  MotionFadeSlots,
  MotionFadeProps,
  MotionFadeConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MotionFadeConstructors> = {
    focus: {
      item: MotionFadeFocus,
      parameters: () => [
        this.element,
        this.naming,
        () => this.i('tabIndex')
      ]
    },
    model: {
      item: ModelInclude<MotionFadeSelectedValue>,
      parameters: () => [
        'selected',
        this.emits
      ]
    },
    size: {
      item: MotionFadeSize,
      canCreate: () => MotionFadeSize.is(this.props),
      parameters: () => [
        this.props,
        this.element,
        this.naming
      ]
    },
    slides: {
      item: MotionFadeSlides,
      parameters: () => [
        this.slots
      ]
    },
    status: {
      item: MotionFadeStatus,
      parameters: () => [
        this.props,
        () => this.i('focus'),
        () => this.i('model'),
        () => this.callInstance('size', item => item),
        () => this.i('slides'),
        this.emits
      ]
    },
    tabIndex: {
      item: TabIndexInclude,
      parameters: () => [
        () => this.i('focus').getSlide()
      ]
    }
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MotionFadeProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<MotionFadeComponents, MotionFadeProps>,
    slots?: MotionFadeSlots,
    emits?: ConstrEmit<MotionFadeEmits>,
    constructors?: Partial<MotionFadeConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    this.i('status')
  }

  /**
   * Values for the class.
   *
   * Значения для класса.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('move')]: this.i('status').move.value,
      [this.naming.getStatusClass('size')]: MotionFadeSize.is(this.props)
    }
  }

  /**
   * Checks whether the slide has to be rendered.
   *
   * Проверяет, нужно ли рендерить слайд.
   * @param key slide key / ключ слайда
   * @returns true if the slide is rendered / true, если слайд рендерится
   */
  isInDom(key: string): boolean {
    return Boolean(this.props.inDom)
      || Boolean(this.props.inDomSlide?.includes(key))
      || this.i('status').isActive(key)
      || this.i('status').isPrevious(key)
  }

  /**
   * Returns the attributes and listeners of a slide.
   * The outgoing slide is excluded from focus and from the accessibility tree.
   *
   * Возвращает атрибуты и обработчики слайда.
   * Уходящий слайд исключается из фокуса и из дерева доступности.
   * @param key slide key / ключ слайда
   * @returns slide bindings / привязки слайда
   */
  getSlideBinds(key: string): ConstrBind {
    const previous = this.i('status').isPrevious(key)

    return {
      'data-key': key,
      'inert': previous ? true : undefined,
      'aria-hidden': previous ? 'true' : undefined,
      'onAnimationend': (event: AnimationEvent) => this.onAnimationend(event, key)
    }
  }

  /**
   * Goes to the next slide.
   *
   * Переходит к следующему слайду.
   */
  readonly next = (): void => {
    this.to(this.i('slides').getByStep(this.i('status').active.value, 1))
  }

  /**
   * Goes to the previous slide.
   *
   * Переходит к предыдущему слайду.
   */
  readonly back = (): void => {
    this.to(this.i('slides').getByStep(this.i('status').active.value, -1))
  }

  /**
   * Goes to the specified slide.
   *
   * Переходит к указанному слайду.
   * @param selected selected slide / выбранный слайд
   */
  readonly to = (selected: MotionFadeSelectedValue): void => {
    this.i('status').set(selected)
  }

  /**
   * Finishes the transition when the active slide has faded in, or when the outgoing slide
   * has faded out and there is no slide to appear. Animations of the slide content are ignored.
   *
   * Завершает переход, когда активный слайд проявился, или когда уходящий слайд
   * погас, а появляться нечему. Анимации содержимого слайда игнорируются.
   * @param event animation event / событие анимации
   * @param key slide key / ключ слайда
   */
  protected onAnimationend(
    event: AnimationEvent,
    key: string
  ): void {
    if (event.target !== event.currentTarget) {
      return
    }

    const status = this.i('status')

    if (status.isActive(key)) {
      status.end()
    } else if (status.isPrevious(key)) {
      status.fade()

      if (!this.i('slides').is(status.active.value)) {
        status.end()
      }
    }
  }
}
