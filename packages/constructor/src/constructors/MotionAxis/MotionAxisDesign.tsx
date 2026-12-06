import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  forOwn,
  isFunction
} from '@dxtmisha/functional'

import { MotionAxis } from './MotionAxis'
import type { MotionAxisPrevious } from './MotionAxisPrevious'
import type { MotionAxisStatus } from './MotionAxisStatus'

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
  }

  /**
   * Rendering active and transition slides.
   *
   * Рендеринг активных и переходных слайдов.
   * @returns array of slide VNodes / массив VNode слайдов
   */
  readonly renderSlides = (): VNode[] => {
    const children: VNode[] = []

    if (this.slots) {
      let classStatus: MotionAxisClassStatus | undefined
      let previous: MotionAxisPrevious | undefined
      let status: MotionAxisStatus | undefined

      forOwn(this.slots, (slot, key) => {
        if (
          isFunction(slot)
          && this.item.isInDom(key)
        ) {
          classStatus ??= this.item.i('element').getClassStatus()
          previous ??= this.item.i('previous')
          status ??= this.item.i('status')

          children.push(h(
            'div',
            {
              key,
              'class': {
                [classStatus.main]: true,
                [classStatus.previous]: previous.is(key),
                [classStatus.preparation]: status.isPreparation(key),
                [classStatus.active]: status.isActive(key)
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
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed API map / экспортируемая карта API
   */
  protected initExpose(): EXPOSE {
    const go = this.item.i('go')

    return {
      next: go.next,
      back: go.back,
      to: go.to,

      top: go.top,
      right: go.right,
      bottom: go.bottom,
      left: go.left,
      down: go.down,
      up: go.up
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
