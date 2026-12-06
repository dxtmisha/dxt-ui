import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MotionFlip } from './MotionFlip'
import type { MotionFlipPropsBasic } from './props'
import type {
  MotionFlipClasses,
  MotionFlipComponents,
  MotionFlipEmits,
  MotionFlipExpose,
  MotionFlipSlots
} from './types'

/**
 * Design constructor class for the MotionFlip component.
 * Integrates the FLIP animation orchestrator (`MotionFlip`) with Vue rendering, exposed methods, classes, and styles.
 *
 * Конструктор дизайна для компонента MotionFlip.
 * Интегрирует оркестратор FLIP анимации (`MotionFlip`) с рендерингом Vue, экспортируемыми методами, классами и стилями.
 * @template COMP Connected components map / Карта подключенных компонентов
 * @template EXPOSE Exposed API properties and methods / Экспортируемые свойства и методы API
 * @template CLASSES Generated CSS classes map / Карта сгенерированных CSS-классов
 * @template P Input properties interface / Интерфейс входных свойств
 * @template SLOTS Available slots interface / Интерфейс доступных слотов
 */
export class MotionFlipDesign<
  COMP extends MotionFlipComponents,
  EXPOSE extends MotionFlipExpose,
  CLASSES extends MotionFlipClasses,
  P extends MotionFlipPropsBasic,
  SLOTS extends MotionFlipSlots = MotionFlipSlots
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MotionFlipEmits,
    EXPOSE,
    SLOTS,
    CLASSES,
    P
  > {
  /** FLIP animation instance controller / Контроллер экземпляра FLIP анимации */
  protected readonly item: MotionFlip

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
    options?: ConstrOptions<COMP, MotionFlipEmits, P>,
    ItemConstructor: typeof MotionFlip = MotionFlip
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
   * Class list preparation.
   *
   * Подготовка списка классов.
   * @returns object containing component classes / объект, содержащий классы компонента
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Exposed method properties.
   *
   * Публичные методы компонента.
   * @returns object containing exposed methods / объект, содержащий публичные методы
   */
  protected initExpose(): EXPOSE {
    return {
      stop: this.item.stop,
      update: this.item.update
    } as EXPOSE
  }

  /**
   * Render function.
   *
   * Функция рендеринга.
   * @returns VNode element / VNode элемент
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.initSlot('default')
    )
  }

  /**
   * Style list preparation.
   *
   * Подготовка списка стилей.
   * @returns object containing component inline styles / объект, содержащий встроенные стили компонента
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
