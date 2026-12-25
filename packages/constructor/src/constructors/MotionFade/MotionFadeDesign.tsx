import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  forOwn,
  isFunction
} from '@dxtmisha/functional'

import { MotionFade } from './MotionFade'

import type { MotionFadePropsBasic } from './props'
import type {
  MotionFadeClasses,
  MotionFadeComponents,
  MotionFadeEmits,
  MotionFadeExpose,
  MotionFadeSlots
} from './types'

/**
 * Design constructor class for the MotionFade component.
 *
 * Конструктор дизайна для компонента MotionFade.
 * @template COMP Connected components map / Карта подключенных компонентов
 * @template EXPOSE Exposed API properties and methods / Экспортируемые свойства и методы API
 * @template CLASSES Generated CSS classes map / Карта сгенерированных CSS-классов
 * @template P Input properties interface / Интерфейс входных свойств
 */
export class MotionFadeDesign<
  COMP extends MotionFadeComponents,
  EXPOSE extends MotionFadeExpose,
  CLASSES extends MotionFadeClasses,
  P extends MotionFadePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MotionFadeEmits,
    EXPOSE,
    MotionFadeSlots,
    CLASSES,
    P
  > {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: MotionFade

  /**
   * Constructor.
   *
   * Конструктор.
   * @param name component name / название компонента
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MotionFadeEmits, P>,
    ItemConstructor: typeof MotionFade = MotionFade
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
   * Renders the active, the outgoing and the persistent slides.
   *
   * Рендерит активный, уходящий и постоянные слайды.
   * @returns array of slide VNodes / массив VNode слайдов
   */
  readonly renderSlides = (): VNode[] => {
    const children: VNode[] = []

    if (this.slots) {
      const className = this.naming.getSubClass('slide')
      const classActive = this.naming.getSubClass('slide--active')
      const classPrevious = this.naming.getSubClass('slide--previous')

      forOwn(this.slots, (slot, key) => {
        if (
          isFunction(slot)
          && this.item.isInDom(key)
        ) {
          children.push(h(
            'div',
            {
              key,
              class: {
                [className]: true,
                [classActive]: this.item.i('status').isActive(key),
                [classPrevious]: this.item.i('status').isPrevious(key)
              },
              ...this.item.getSlideBinds(key)
            },
            slot({})
          ))
        }
      })
    }

    return children
  }

  /**
   * Initializes class names for the component.
   *
   * Инициализирует имена классов для компонента.
   * @returns class object / объект классов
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
   * Initializes exposed properties and methods.
   *
   * Инициализирует экспортируемые свойства и методы.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {
      back: this.item.back,
      next: this.item.next,
      to: this.item.to
    } as EXPOSE
  }

  /**
   * Initializes component render function.
   *
   * Инициализирует функцию рендеринга компонента.
   * @returns VNode element / VNode элемент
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
   * Initializes styles for the component.
   *
   * Инициализирует стили для компонента.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
