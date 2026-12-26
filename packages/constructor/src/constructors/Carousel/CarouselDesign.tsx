import { type ConstrOptions } from '@dxtmisha/functional'

import { Carousel } from './Carousel'
import { CarouselDesignAbstract } from './CarouselDesignAbstract'

import type { CarouselProps } from './props'
import type {
  CarouselClasses,
  CarouselComponents,
  CarouselEmits,
  CarouselExpose
} from './types'

/**
 * CarouselDesign rendering and composition class for single-slide Carousel.
 *
 * Класс рендеринга и композиции CarouselDesign для однослайдового Carousel.
 */
export class CarouselDesign<
  COMP extends CarouselComponents,
  EXPOSE extends CarouselExpose,
  CLASSES extends CarouselClasses,
  P extends CarouselProps
> extends CarouselDesignAbstract<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /** Carousel logic constructor / Логический конструктор Carousel */
  protected readonly item: Carousel

  /**
   * Constructor for creating a CarouselDesign instance.
   *
   * Конструктор для создания экземпляра CarouselDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CarouselEmits, P>,
    ItemConstructor: typeof Carousel = Carousel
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
