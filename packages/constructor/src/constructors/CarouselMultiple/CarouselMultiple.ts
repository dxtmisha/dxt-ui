import { type Ref } from 'vue'
import {
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type ConstrStyles,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import {
  CarouselAbstract,
  type CarouselConstructors
} from '../Carousel'

import { CarouselMultipleLayout } from './CarouselMultipleLayout'

import type { CarouselMultipleProps } from './props'
import type {
  CarouselMultipleComponents,
  CarouselMultipleEmits,
  CarouselMultipleSlots
} from './types'

/** CarouselMultiple dependency constructors type / Тип конструкторов зависимостей CarouselMultiple */
export type CarouselMultipleConstructors = CarouselConstructors & {
  /** Multi-slide layout metrics constructor / Конструктор расчёта макета нескольких слайдов */
  layout: typeof CarouselMultipleLayout
}

/**
 * Orchestrator class for CarouselMultiple extending CarouselAbstract.
 * Adds multi-slide column sizing, conditional peek shrinking when overflowing,
 * and configurable step/batch/overlap navigation while reusing all scroll-snap logic from CarouselAbstract.
 *
 * Класс-оркестратор для CarouselMultiple, наследующий CarouselAbstract.
 * Добавляет расчёт нескольких колонок, условное сужение (peek) при переполнении
 * и режимы шага (number / 'page' / 'overlap') с полным переиспользованием логики CarouselAbstract.
 */
export class CarouselMultiple extends CarouselAbstract<
  CarouselMultipleProps,
  CarouselMultipleConstructors
> {
  /** Guard preventing re-entrant layout change updates / Флаг защиты от рекурсивного обновления макета */
  protected isUpdatingLayout: boolean = false

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CarouselMultipleConstructors> = {
    ...this.getSharedItems(this.emits),
    layout: {
      item: CarouselMultipleLayout,
      conditions: () => true,
      parameters: () => [
        this.props,
        this.naming,
        () => this.i('track'),
        () => this.onLayoutChange()
      ]
    }
  }

  /**
   * Constructor for CarouselMultiple.
   *
   * Конструктор для CarouselMultiple.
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
    props: Readonly<CarouselMultipleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<CarouselMultipleComponents, CarouselMultipleProps>,
    slots?: CarouselMultipleSlots,
    emits?: ConstrEmit<CarouselMultipleEmits>,
    constructors?: Partial<CarouselMultipleConstructors>,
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

  /**
   * Returns internal dynamic status classes including conditional `--peek`.
   *
   * Возвращает внутренние динамические классы состояния, включая условный `--peek`.
   * @returns class dictionary / словарь классов
   */
  override get classes(): ConstrClassObject {
    return {
      ...super.classes,
      [this.naming.getStatusClass('peek')]: this.i('layout').isPeekActive()
    }
  }

  /**
   * Returns dynamic inline styles controlling columns, gap, and peek size.
   *
   * Возвращает динамические inline-стили колонок, отступа и величины peek.
   * @returns styles object / объект стилей
   */
  override get styles(): ConstrStyles {
    return {
      ...super.styles,
      ...this.i('layout').styles
    }
  }

  /**
   * Returns the number of pagination indicators corresponding to reachable stops.
   *
   * Возвращает количество индикаторов пагинации по достижимым остановкам.
   * @returns pagination count / количество элементов пагинации
   */
  override getPaginationCount(): number {
    return this.i('layout').getPaginationCount()
  }

  /**
   * Maps the current selected slide index to its closest 1-based pagination stop.
   *
   * Сопоставляет выбранный слайд с ближайшей остановкой пагинации.
   * @returns selected pagination index / выбранный индекс пагинации
   */
  override getPaginationSelected(): number {
    return this.i('layout').getPaginationSelected(this.i('selected').get())
  }

  /**
   * Returns the number of slides visible in the viewport simultaneously.
   *
   * Возвращает количество одновременно видимых слайдов.
   * @returns visible slide count / количество видимых слайдов
   */
  override getVisibleCount(): number {
    return this.i('layout').getVisibleCount()
  }

  /**
   * Navigates to the slide corresponding to the clicked 1-based pagination stop.
   *
   * Переходит к слайду, соответствующему нажатой остановке пагинации.
   * @param index 1-based pagination index / индекс пагинации
   */
  override readonly onPaginationSelect = (index: number): void => {
    const targetSlide = this.i('layout').getSlideByPagination(index)
    this.i('selected').set(targetSlide)
    this.callInstance('autoplay', item => item.onInteraction())
  }

  /**
   * Returns maximum reachable 1-based slide index respecting visible count.
   *
   * Возвращает максимальный достижимый индекс слайда с учётом видимых элементов.
   * @returns maximum index / максимальный индекс
   */
  protected override getMaxIndex(): number {
    return this.i('layout').getMaxIndex()
  }

  /**
   * Returns navigation step size for the configured step mode.
   *
   * Возвращает размер шага навигации для выбранного режима.
   * @param _direction movement direction / направление движения
   * @returns step size / размер шага
   */
  protected override getStep(_direction: 1 | -1): number {
    return this.i('layout').getStep()
  }

  /**
   * Updates layout measurements when track dimensions or slide count change.
   *
   * Обновляет расчёты макета при изменении размеров дорожки или числа слайдов.
   */
  protected override onTrackMetricsChange(): void {
    this.i('layout').update()
  }

  /**
   * Handles reactive layout property changes by clamping selection and refreshing track metrics.
   *
   * Обрабатывает реактивные изменения свойств макета: ограничивает выбранный индекс и обновляет метрики дорожки.
   */
  protected onLayoutChange(): void {
    if (this.isUpdatingLayout) {
      return
    }

    this.isUpdatingLayout = true
    try {
      this.i('layout').update()
      this.callInstance('selected', item => item.clamp())
      this.callInstance('track', item => item.updateMetrics())
    } finally {
      this.isUpdatingLayout = false
    }
  }
}
