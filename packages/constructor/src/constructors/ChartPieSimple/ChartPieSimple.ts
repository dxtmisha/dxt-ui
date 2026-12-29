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
import { ChartPieSimpleData } from './ChartPieSimpleData'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartPieSimpleSlice } from './basicTypes'
import type { ChartPieSimpleProps } from './props'
import type {
  ChartPieSimpleComponents,
  ChartPieSimpleEmits,
  ChartPieSimpleExpose,
  ChartPieSimpleSlots
} from './types'

/** ChartPieSimple dependency constructors type / Тип конструкторов зависимостей ChartPieSimple */
export type ChartPieSimpleConstructors = {
  /** Slice geometry and formatting calculator constructor / Конструктор расчёта геометрии и форматирования сегментов */
  data: typeof ChartPieSimpleData
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Standalone orchestrator class for Pie and Donut proportion charts (ChartPieSimple).
 *
 * Автономный класс-оркестратор для круговых и кольцевых диаграмм (ChartPieSimple).
 */
export class ChartPieSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartPieSimpleComponents,
  ChartPieSimpleEmits,
  ChartPieSimpleSlots,
  ChartPieSimpleProps,
  ChartPieSimpleConstructors
> {
  /** Uncontrolled active slice index / Неуправляемый индекс активного сегмента */
  protected readonly activeIndexInternal = ref<number | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartPieSimpleConstructors> = {
    data: {
      item: ChartPieSimpleData,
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
   * Constructor for ChartPieSimple.
   *
   * Конструктор для ChartPieSimple.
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
    props: Readonly<ChartPieSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartPieSimpleComponents, ChartPieSimpleProps>,
    slots?: ChartPieSimpleSlots,
    emits?: ConstrEmit<ChartPieSimpleEmits>,
    constructors?: Partial<ChartPieSimpleConstructors>,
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
   * Effective active slice index (controlled prop takes precedence).
   *
   * Итоговый индекс активного сегмента (управляемый prop имеет приоритет).
   * @returns active slice index or undefined / индекс активного сегмента или undefined
   */
  get activeIndex(): number | undefined {
    return this.props.activeIndex !== undefined
      ? this.props.activeIndex
      : this.activeIndexInternal.value
  }

  /**
   * Currently active slice descriptor when highlighted.
   *
   * Описание текущего активного сегмента.
   * @returns active slice or undefined / активный сегмент или undefined
   */
  get activeSlice(): ChartPieSimpleSlice | undefined {
    const index = this.activeIndex

    if (index === undefined) {
      return undefined
    }

    return this.i('data').slices.value[index]
  }

  /**
   * Semantic ARIA attributes for the pie chart figure.
   *
   * Семантические ARIA-атрибуты для фигуры круговой диаграммы.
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
   * Primary text displayed inside the donut center.
   *
   * Основной текст, отображаемый в центре кольцевой диаграммы.
   * @returns center primary value string / основное значение центра
   */
  get centerDisplayValue(): string {
    const slice = this.activeSlice

    if (slice) {
      return this.props.showPercent ? slice.percentLabel : slice.formattedValue
    }

    if (this.props.centerValue !== undefined && this.props.centerValue !== '') {
      return String(this.props.centerValue)
    }

    return this.i('data').formattedTotal.value
  }

  /**
   * Secondary label displayed beneath the primary value in the donut center.
   *
   * Вторичная подпись под основным значением в центре кольцевой диаграммы.
   * @returns center secondary label or undefined / вторичная подпись центра или undefined
   */
  get centerDisplayLabel(): string | undefined {
    const slice = this.activeSlice

    if (slice) {
      return slice.label
    }

    return this.props.centerLabel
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
  get expose(): ChartPieSimpleExpose {
    return {
      setActiveIndex: index => this.setActiveIndex(index),
      getActiveIndex: () => this.activeIndex
    }
  }

  /**
   * CSS custom property name for horizontal slice bisector offset factor.
   *
   * Имя CSS-переменной коэффициента горизонтального смещения сегмента.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleOffsetX(): string {
    return this.naming.getStyle('offsetX')
  }

  /**
   * CSS custom property name for vertical slice bisector offset factor.
   *
   * Имя CSS-переменной коэффициента вертикального смещения сегмента.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleOffsetY(): string {
    return this.naming.getStyle('offsetY')
  }

  /**
   * CSS custom property name for fallback tonal slice opacity.
   *
   * Имя CSS-переменной запасной прозрачности сегмента.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleOpacity(): string {
    return this.naming.getStyle('opacity')
  }

  /**
   * Checks whether donut center hole mode is active.
   *
   * Проверяет, включён ли кольцевой режим (donut).
   * @returns true when donut is enabled / true при активном donut
   */
  isDonut(): boolean {
    return Boolean(this.props.donut)
  }

  /**
   * Checks whether chart has no positive slices to display.
   *
   * Проверяет, отсутствуют ли положительные сегменты для отображения.
   * @returns true when empty / true, если сегментов нет
   */
  isEmpty(): boolean {
    return this.i('data').slices.value.length === 0
  }

  /**
   * Checks whether slice hover and selection interactions are enabled.
   *
   * Проверяет, включены ли интерактивные взаимодействия с сегментами.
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
   * Returns palette CSS classes for a slice or legend item.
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
   * Updates the uncontrolled active slice index.
   *
   * Обновляет неуправляемый индекс активного сегмента.
   * @param index slice index or undefined to clear / индекс сегмента или undefined для сброса
   */
  setActiveIndex(index: number | undefined): void {
    this.activeIndexInternal.value = index
  }

  /**
   * Handles pointer enter or focus on a slice or legend item.
   *
   * Обрабатывает наведение или фокус на сегменте или пункте легенды.
   * @param index slice index / индекс сегмента
   */
  onSliceEnter(index: number): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = index
    }
  }

  /**
   * Handles pointer leave or blur from a slice or legend item.
   *
   * Обрабатывает уход указателя или потерю фокуса с сегмента.
   */
  onSliceLeave(): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = undefined
    }
  }

  /**
   * Emits the `select` event and highlights the chosen slice.
   *
   * Генерирует событие `select` и выделяет выбранный сегмент.
   * @param index slice index / индекс сегмента
   */
  onSliceSelect(index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const slice = this.i('data').slices.value[index]

    if (!slice) {
      return
    }

    this.activeIndexInternal.value = index
    this.emits?.('select', slice)
  }

  /**
   * Handles keyboard navigation and activation across pie slices.
   *
   * Обрабатывает клавиатурную навигацию и выбор сегментов диаграммы.
   * @param event keyboard event / событие клавиатуры
   * @param index current slice index / текущий индекс сегмента
   */
  onSliceKeydown(event: KeyboardEvent, index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const count = this.i('data').slices.value.length

    if (count === 0) {
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      this.onSliceSelect(index)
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
