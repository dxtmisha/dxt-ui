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
import { ChartRadarSimpleData } from './ChartRadarSimpleData'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartRadarSimpleProps } from './props'
import type {
  ChartRadarSimpleComponents,
  ChartRadarSimpleEmits,
  ChartRadarSimpleExpose,
  ChartRadarSimpleSlots
} from './types'

/** ChartRadarSimple dependency constructors type / Тип конструкторов зависимостей ChartRadarSimple */
export type ChartRadarSimpleConstructors = {
  /** Polar radar web and polygon geometry calculator constructor / Конструктор расчёта полярной сетки и многоугольников */
  data: typeof ChartRadarSimpleData
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Standalone orchestrator class for Radar / Spider charts (ChartRadarSimple).
 *
 * Автономный класс-оркестратор для радарных диаграмм («паутинок») ChartRadarSimple.
 */
export class ChartRadarSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartRadarSimpleComponents,
  ChartRadarSimpleEmits,
  ChartRadarSimpleSlots,
  ChartRadarSimpleProps,
  ChartRadarSimpleConstructors
> {
  /** Uncontrolled active series index / Неуправляемый индекс активной серии */
  protected readonly activeIndexInternal = ref<number | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartRadarSimpleConstructors> = {
    data: {
      item: ChartRadarSimpleData,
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
   * Constructor for ChartRadarSimple.
   *
   * Конструктор для ChartRadarSimple.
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
    props: Readonly<ChartRadarSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartRadarSimpleComponents, ChartRadarSimpleProps>,
    slots?: ChartRadarSimpleSlots,
    emits?: ConstrEmit<ChartRadarSimpleEmits>,
    constructors?: Partial<ChartRadarSimpleConstructors>,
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
   * Effective active series index (controlled prop takes precedence).
   *
   * Итоговый индекс активной серии.
   * @returns active series index or undefined / индекс активной серии или undefined
   */
  get activeIndex(): number | undefined {
    return this.props.activeIndex !== undefined
      ? this.props.activeIndex
      : this.activeIndexInternal.value
  }

  /**
   * Semantic ARIA attributes for the radar chart figure.
   *
   * Семантические ARIA-атрибуты для фигуры радарной диаграммы.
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
  get expose(): ChartRadarSimpleExpose {
    return {
      setActiveIndex: index => this.setActiveIndex(index),
      getActiveIndex: () => this.activeIndex
    }
  }

  /**
   * CSS custom property name for fallback tonal series opacity.
   *
   * Имя CSS-переменной запасной прозрачности серии.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleOpacity(): string {
    return this.naming.getStyle('opacity')
  }

  /**
   * Checks whether chart has fewer than 3 axes or no series.
   *
   * Проверяет, пуста ли диаграмма (менее 3 осей или нет серий).
   * @returns true when empty / true, если диаграмма пуста
   */
  isEmpty(): boolean {
    return this.i('data').seriesList.value.length === 0
  }

  /**
   * Checks whether series hover and click interactions are enabled.
   *
   * Проверяет, включена ли интерактивность серий.
   * @returns true when interactive / true при включённой интерактивности
   */
  isInteractive(): boolean {
    return this.props.interactive !== false
  }

  /**
   * Checks whether circular web grid mode is active.
   *
   * Проверяет, включён ли круговой режим сетки.
   * @returns true when gridShape === 'circle' / true при круговой сетке
   */
  isCircleGrid(): boolean {
    return this.props.gridShape === 'circle'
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
   * Returns palette CSS classes for a series or legend item.
   *
   * Возвращает CSS-классы палитры для серии или пункта легенды.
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
   * @returns background skeleton class / класс фона скелетона
   */
  getSkeletonBackgroundClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classBackground, '')
  }

  /**
   * Returns skeleton hide class when `isSkeleton` is enabled.
   *
   * Возвращает класс скрытия скелетона при включённом `isSkeleton`.
   * @returns none skeleton class / класс скрытия скелетона
   */
  getSkeletonNoneClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classNone, '')
  }

  /**
   * Returns skeleton primary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс основного текста скелетона при включённом `isSkeleton`.
   * @returns text skeleton class / класс текста скелетона
   */
  getSkeletonTextClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classText, '')
  }

  /**
   * Updates uncontrolled active series index.
   *
   * Обновляет неуправляемый индекс активной серии.
   * @param index series index or undefined / индекс серии или undefined
   */
  setActiveIndex(index: number | undefined): void {
    this.activeIndexInternal.value = index
  }

  /**
   * Handles pointer enter or focus on a series or legend item.
   *
   * Обрабатывает наведение или фокус на серии или пункте легенды.
   * @param index series index / индекс серии
   */
  onSeriesEnter(index: number): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = index
    }
  }

  /**
   * Handles pointer leave or blur from a series or legend item.
   *
   * Обрабатывает уход указателя или потерю фокуса.
   */
  onSeriesLeave(): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = undefined
    }
  }

  /**
   * Emits `select` event for the chosen radar series.
   *
   * Генерирует событие `select` для выбранной серии радара.
   * @param index series index / индекс серии
   */
  onSeriesSelect(index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const entry = this.i('data').seriesList.value[index]

    if (!entry) {
      return
    }

    this.activeIndexInternal.value = index
    this.emits?.('select', entry)
  }

  /**
   * Handles keyboard navigation and activation across radar series.
   *
   * Обрабатывает клавиатурную навигацию и выбор серий радара.
   * @param event keyboard event / событие клавиатуры
   * @param index current series index / текущий индекс серии
   */
  onSeriesKeydown(event: KeyboardEvent, index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const count = this.i('data').seriesList.value.length

    if (count === 0) {
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      this.onSeriesSelect(index)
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
