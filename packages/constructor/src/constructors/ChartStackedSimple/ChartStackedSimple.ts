import { ref, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { TextInclude } from '../../classes/TextInclude'
import { SkeletonInclude } from '../Skeleton'
import { ChartStackedSimpleData } from './ChartStackedSimpleData'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartStackedSimpleProps } from './props'
import type {
  ChartStackedSimpleComponents,
  ChartStackedSimpleEmits,
  ChartStackedSimpleExpose,
  ChartStackedSimpleSlots
} from './types'

/** ChartStackedSimple dependency constructors type / Тип конструкторов зависимостей ChartStackedSimple */
export type ChartStackedSimpleConstructors = {
  /** Proportional segments calculator constructor / Конструктор расчёта пропорциональных сегментов */
  data: typeof ChartStackedSimpleData
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Standalone orchestrator class for the lightweight HTML/flex 100% stacked breakdown bar (ChartStackedSimple).
 *
 * Автономный класс-оркестратор для упрощённой HTML/flex 100% составной полосы долей (ChartStackedSimple).
 */
export class ChartStackedSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartStackedSimpleComponents,
  ChartStackedSimpleEmits,
  ChartStackedSimpleSlots,
  ChartStackedSimpleProps,
  ChartStackedSimpleConstructors
> {
  /** Uncontrolled active segment index / Неуправляемый индекс активного сегмента */
  protected readonly activeIndexInternal = ref<number | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartStackedSimpleConstructors> = {
    data: {
      item: ChartStackedSimpleData,
      parameters: () => [this.props]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for ChartStackedSimple.
   *
   * Конструктор для ChartStackedSimple.
   * @param props input properties / входные свойства
   * @param element root element reference / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slot registry / реестр именованных слотов
   * @param emits component event emitter / функция событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла компонента
   */
  constructor(
    props: Readonly<ChartStackedSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartStackedSimpleComponents, ChartStackedSimpleProps>,
    slots?: ChartStackedSimpleSlots,
    emits?: ConstrEmit<ChartStackedSimpleEmits>,
    constructors?: Partial<ChartStackedSimpleConstructors>,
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
   * Effective active segment index (controlled prop takes precedence).
   *
   * Итоговый индекс активного сегмента.
   * @returns active segment index or undefined / индекс активного сегмента или undefined
   */
  get activeIndex(): number | undefined {
    return this.props.activeIndex !== undefined
      ? this.props.activeIndex
      : this.activeIndexInternal.value
  }

  /**
   * Semantic ARIA attributes for the stacked chart figure.
   *
   * Семантические ARIA-атрибуты для фигуры составного графика.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('figure'),
      ...AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').chart)
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns bindings object / объект привязок
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Dynamic modifier classes reflecting empty state.
   *
   * Динамические классы для пустого состояния.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('empty')]: this.isRender() && this.isEmpty()
    }
  }

  /**
   * Resolved localized text displayed in the empty state.
   *
   * Итоговый локализованный текст пустого состояния.
   * @returns empty state text / текст пустого состояния
   */
  get emptyText(): string {
    return this.i('text').noData ?? 'No data'
  }

  /**
   * Exposed imperative API methods.
   *
   * Экспортируемые императивные методы API.
   * @returns exposed API object / объект экспортируемого API
   */
  get expose(): ChartStackedSimpleExpose {
    return {
      setActiveIndex: index => this.setActiveIndex(index),
      getActiveIndex: () => this.activeIndex
    }
  }

  /**
   * CSS custom property name for segment width percentage.
   *
   * Имя CSS-переменной процентной ширины сегмента.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleSize(): string {
    return this.naming.getStyle('size')
  }

  /**
   * CSS custom property name for tonal fallback opacity.
   *
   * Имя CSS-переменной запасной прозрачности сегмента.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleOpacity(): string {
    return this.naming.getStyle('opacity')
  }

  /**
   * Checks whether chart has no positive segments to render.
   *
   * Проверяет, отсутствуют ли положительные сегменты.
   * @returns true when empty / true, если сегментов нет
   */
  isEmpty(): boolean {
    return this.i('data').segments.value.length === 0
  }

  /**
   * Checks whether pointer/keyboard highlighting and selection are enabled.
   *
   * Проверяет, включена ли интерактивность сегментов.
   * @returns true when interactive / true при включённой интерактивности
   */
  isInteractive(): boolean {
    return this.props.interactive !== false
  }

  /**
   * Checks whether chart content should render (defers until client mount when `clientOnly` is true).
   *
   * Проверяет, должно ли рендериться содержимое графика (откладывается до монтирования на клиенте при `clientOnly: true`).
   * @returns true if chart content should render / true, если содержимое графика должно рендериться
   */
  isRender(): boolean {
    return !this.props.clientOnly || this.isMounted.value
  }

  /**
   * Returns palette CSS classes for a segment or legend entry.
   *
   * Возвращает CSS-классы палитры для сегмента или пункта легенды.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Returns skeleton background class when `isSkeleton` is enabled.
   *
   * Возвращает класс фона скелетона при включённом `isSkeleton`.
   * @returns background skeleton class / имя класса фона скелетона
   */
  getSkeletonBackgroundClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classBackground, '')
  }

  /**
   * Returns skeleton hide class when `isSkeleton` is enabled.
   *
   * Возвращает класс скрытия скелетона при включённом `isSkeleton`.
   * @returns none skeleton class / имя класса скрытия скелетона
   */
  getSkeletonNoneClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classNone, '')
  }

  /**
   * Returns skeleton primary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс основного текста скелетона при включённом `isSkeleton`.
   * @returns text skeleton class / имя класса текста скелетона
   */
  getSkeletonTextClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classText, '')
  }

  /**
   * Returns skeleton secondary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс вторичного текста скелетона при включённом `isSkeleton`.
   * @returns variant text skeleton class / имя класса вторичного текста скелетона
   */
  getSkeletonTextVariantClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classTextVariant, '')
  }

  /**
   * Updates the uncontrolled active segment index.
   *
   * Обновляет неуправляемый индекс активного сегмента.
   * @param index segment index or undefined / индекс сегмента или undefined
   */
  setActiveIndex(index: number | undefined): void {
    this.activeIndexInternal.value = index
  }

  /**
   * Handles pointer enter or focus on a segment or legend entry.
   *
   * Обрабатывает наведение или фокус на сегменте или пункте легенды.
   * @param index segment index / индекс сегмента
   */
  onSegmentEnter(index: number): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = index
    }
  }

  /**
   * Handles pointer leave or blur from a segment or legend entry.
   *
   * Обрабатывает уход указателя или потерю фокуса.
   */
  onSegmentLeave(): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = undefined
    }
  }

  /**
   * Emits the `select` event and activates the chosen segment.
   *
   * Генерирует событие `select` и выделяет выбранный сегмент.
   * @param index segment index / индекс сегмента
   */
  onSegmentSelect(index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const segment = this.i('data').segments.value[index]

    if (!segment) {
      return
    }

    this.activeIndexInternal.value = index
    this.emits?.('select', segment)
  }

  /**
   * Handles keyboard navigation and Escape clearing across stacked bar segments.
   *
   * Обрабатывает клавиатурную навигацию и сброс по Escape между сегментами полосы.
   * @param event keyboard event / событие клавиатуры
   * @param index current segment index / текущий индекс сегмента
   */
  onSegmentKeydown(event: KeyboardEvent, index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const count = this.i('data').segments.value.length

    if (count === 0) {
      return
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      this.activeIndexInternal.value = (index + 1) % count
      return
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      this.activeIndexInternal.value = (index - 1 + count) % count
      return
    }

    if (event.key === 'Escape') {
      this.activeIndexInternal.value = undefined
    }
  }
}
