import { type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { CarouselAbstract, type CarouselConstructors } from './CarouselAbstract'

import type { CarouselProps } from './props'
import type { CarouselComponents, CarouselEmits, CarouselSlots } from './types'

export type { CarouselConstructors }

/**
 * Orchestrator class for the single-slide Carousel component using native CSS Scroll Snap.
 *
 * Класс-оркестратор для однослайдового компонента Carousel на основе нативного CSS Scroll Snap.
 */
export class Carousel extends CarouselAbstract<CarouselProps, CarouselConstructors> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CarouselConstructors> = this.getSharedItems(this.emits)

  /**
   * Constructor for Carousel.
   *
   * Конструктор для Carousel.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slots registry / реестр именованных слотов
   * @param emits event emitter function / функция отправки событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла
   */
  constructor(
    props: Readonly<CarouselProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<CarouselComponents, CarouselProps>,
    slots?: CarouselSlots,
    emits?: ConstrEmit<CarouselEmits>,
    constructors?: Partial<CarouselConstructors>,
    hasLifecycle: boolean = true
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      hasLifecycle
    )
  }
}
