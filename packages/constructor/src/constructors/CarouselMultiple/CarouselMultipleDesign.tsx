import { type ConstrOptions } from '@dxtmisha/functional'

import { CarouselDesignAbstract } from '../Carousel'
import { CarouselMultiple } from './CarouselMultiple'

import type { CarouselMultipleProps } from './props'
import type {
  CarouselMultipleClasses,
  CarouselMultipleComponents,
  CarouselMultipleEmits,
  CarouselMultipleExpose
} from './types'

/**
 * CarouselMultipleDesign rendering and composition class.
 * Extends CarouselDesignAbstract to reuse viewport, track, controls, and pagination assembly.
 *
 * Класс рендеринга и композиции CarouselMultipleDesign.
 * Наследует CarouselDesignAbstract для переиспользования сборки дорожки, кнопок и пагинации.
 */
export class CarouselMultipleDesign<
  COMP extends CarouselMultipleComponents,
  EXPOSE extends CarouselMultipleExpose,
  CLASSES extends CarouselMultipleClasses,
  P extends CarouselMultipleProps
> extends CarouselDesignAbstract<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /** CarouselMultiple logic constructor / Логический конструктор CarouselMultiple */
  protected readonly item: CarouselMultiple

  /**
   * Constructor for creating a CarouselMultipleDesign instance.
   *
   * Конструктор для создания экземпляра CarouselMultipleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CarouselMultipleEmits, P>,
    ItemConstructor: typeof CarouselMultiple = CarouselMultiple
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
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        viewport: this.naming.getSubClass('viewport'),
        track: this.naming.getSubClass('track'),
        item: this.naming.getSubClass('item'),
        controls: this.naming.getSubClass('controls'),
        previous: this.naming.getSubClass('previous'),
        next: this.naming.getSubClass('next'),
        autoplay: this.naming.getSubClass('autoplay'),
        pagination: this.naming.getSubClass('pagination')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }
}
