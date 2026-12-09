import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  forOwn,
  isFunction
} from '@dxtmisha/functional'

import { MotionAxis } from './MotionAxis'

import type { MotionAxisClassStatus } from './basicTypes'
import type { MotionAxisPropsBasic } from './props'
import type {
  MotionAxisClasses,
  MotionAxisComponents,
  MotionAxisEmits,
  MotionAxisExpose,
  MotionAxisSlots
} from './types'

/**
 * Design constructor class for the MotionAxis component.
 * It manages class orchestration, styling, and structural VNode rendering.
 *
 * Конструктор дизайна для компонента MotionAxis.
 * Управляет классами, стилями и структурным рендерингом VNode.
 *
 * @template COMP - Connected components map / Карта подключенных компонентов
 * @template EXPOSE - Exposed API properties and methods / Экспортируемые свойства и методы API
 * @template CLASSES - Generated CSS classes map / Карта сгенерированных CSS-классов
 * @template P - Input properties interface / Интерфейс входных свойств
 */
export class MotionAxisDesign<
  COMP extends MotionAxisComponents,
  EXPOSE extends MotionAxisExpose,
  CLASSES extends MotionAxisClasses,
  P extends MotionAxisPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MotionAxisEmits,
    EXPOSE,
    MotionAxisSlots,
    CLASSES,
    P
  > {
  /** Controller instance managing core business logic / Экземпляр контроллера, управляющий основной бизнес-логикой */
  protected readonly item: MotionAxis

  /** Cached static slide CSS class names by transition state / Кэшированные статические имена CSS-классов слайда по состоянию перехода */
  protected readonly slideClasses: MotionAxisClassStatus

  /**
   * Constructor
   *
   * Конструктор
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MotionAxisEmits, P>,
    ItemConstructor: typeof MotionAxis = MotionAxis
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )

    this.slideClasses = {
      main: this.naming.getSubClass('slide'),
      previous: this.naming.getSubClass('slide--previous'),
      preparation: this.naming.getSubClass('slide--preparation'),
      active: this.naming.getSubClass('slide--active')
    }
  }

  /**
   * Rendering active and transition slides without eagerly instantiating transition helpers.
   *
   * Рендеринг активных и переходных слайдов без преждевременного создания помощников перехода.
   * @returns array of slide VNodes / массив VNode слайдов
   */
  readonly renderSlides = (): VNode[] => {
    const children: VNode[] = []

    if (this.slots) {
      let classStatus: MotionAxisClassStatus | undefined

      forOwn(this.slots, (slot, key) => {
        if (
          isFunction(slot)
          && this.item.isInDom(key)
        ) {
          classStatus ??= this.item.hasInstance('element')
            ? this.item.i('element').getClassStatus()
            : this.slideClasses

          children.push(h(
            'div',
            {
              key,
              'class': {
                [classStatus.main]: true,
                [classStatus.previous]: this.item.isSlidePrevious(key),
                [classStatus.preparation]: this.item.isSlidePreparation(key),
                [classStatus.active]: this.item.isSlideActive(key)
              },
              'data-key': key
            },
            slot({})
          ))
        }
      })
    }

    return children
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns calculated classes mapping / рассчитанное сопоставление классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        slide: this.naming.getSubClass('slide')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work with lazy navigation delegation.
   *
   * Инициализация всех необходимых свойств для работы с ленивым делегированием навигации.
   * @returns exposed API map / экспортируемая карта API
   */
  protected initExpose(): EXPOSE {
    return {
      next: () => this.item.i('go').next(),
      back: () => this.item.i('go').back(),
      to: selected => this.item.i('go').to(selected),

      top: selected => this.item.i('go').top(selected),
      right: selected => this.item.i('go').right(selected),
      bottom: selected => this.item.i('go').bottom(selected),
      left: selected => this.item.i('go').left(selected),
      down: selected => this.item.i('go').down(selected),
      up: selected => this.item.i('go').up(selected)
    } as EXPOSE
  }

  /**
   * A method for rendering the component container.
   *
   * Метод для рендеринга контейнера компонента.
   * @returns VNode node / узел VNode
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.renderSlides()
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns calculated inline styles / рассчитанные инлайн-стили
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
