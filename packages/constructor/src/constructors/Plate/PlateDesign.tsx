import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Plate } from './Plate'

import type {
  PlatePropsBasic
} from './props'
import type {
  PlateClasses,
  PlateComponents,
  PlateEmits,
  PlateExpose,
  PlateSlots
} from './types'

/**
 * PlateDesign rendering and composition class.
 * Renders the plate with the default slot content without inner wrappers.
 *
 * Класс рендеринга и композиции PlateDesign.
 * Рендерит подложку с содержимым слота по умолчанию без внутренних обёрток.
 */
export class PlateDesign<
  COMP extends PlateComponents,
  EXPOSE extends PlateExpose,
  CLASSES extends PlateClasses,
  P extends PlatePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    PlateEmits,
    EXPOSE,
    PlateSlots,
    CLASSES,
    P
  > {
  /** Plate logic constructor / Логический конструктор Plate */
  protected readonly item: Plate

  /**
   * Constructor for creating a PlateDesign instance.
   *
   * Конструктор для создания экземпляра PlateDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, PlateEmits, P>,
    ItemConstructor: typeof Plate = Plate
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      this.initSlot('default')
    )
  }
}
