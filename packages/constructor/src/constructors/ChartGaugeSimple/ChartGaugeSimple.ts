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
import { ChartGaugeSimpleData } from './ChartGaugeSimpleData'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartGaugeSimpleRing } from './basicTypes'
import type { ChartGaugeSimpleProps } from './props'
import type {
  ChartGaugeSimpleComponents,
  ChartGaugeSimpleEmits,
  ChartGaugeSimpleExpose,
  ChartGaugeSimpleSlots
} from './types'

/** ChartGaugeSimple dependency constructors type / Тип конструкторов зависимостей ChartGaugeSimple */
export type ChartGaugeSimpleConstructors = {
  /** Ring arc geometry and KPI formatting calculator constructor / Конструктор расчёта дуг и KPI */
  data: typeof ChartGaugeSimpleData
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Standalone orchestrator class for Gauge and Radial Bar charts (ChartGaugeSimple).
 *
 * Автономный класс-оркестратор для спидометров и радиальных прогресс-баров (ChartGaugeSimple).
 */
export class ChartGaugeSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartGaugeSimpleComponents,
  ChartGaugeSimpleEmits,
  ChartGaugeSimpleSlots,
  ChartGaugeSimpleProps,
  ChartGaugeSimpleConstructors
> {
  /** Uncontrolled active ring index / Неуправляемый индекс активного кольца */
  protected readonly activeIndexInternal = ref<number | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartGaugeSimpleConstructors> = {
    data: {
      item: ChartGaugeSimpleData,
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
   * Constructor for ChartGaugeSimple.
   *
   * Конструктор для ChartGaugeSimple.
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
    props: Readonly<ChartGaugeSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartGaugeSimpleComponents, ChartGaugeSimpleProps>,
    slots?: ChartGaugeSimpleSlots,
    emits?: ConstrEmit<ChartGaugeSimpleEmits>,
    constructors?: Partial<ChartGaugeSimpleConstructors>,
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
   * Effective active ring index (controlled prop takes precedence).
   *
   * Итоговый индекс активного кольца (управляемый проп имеет приоритет).
   * @returns active ring index or undefined / индекс активного кольца или undefined
   */
  get activeIndex(): number | undefined {
    return this.props.activeIndex !== undefined
      ? this.props.activeIndex
      : this.activeIndexInternal.value
  }

  /**
   * Currently active ring descriptor (or primary first ring when none is hovered).
   *
   * Текущее активное кольцо (или первое основное кольцо).
   * @returns ring descriptor or undefined / описание кольца или undefined
   */
  get activeRing(): ChartGaugeSimpleRing | undefined {
    const rings = this.i('data').rings.value
    const index = this.activeIndex

    if (index !== undefined && rings[index]) {
      return rings[index]
    }

    return rings[0]
  }

  /**
   * Semantic ARIA attributes for the gauge figure.
   *
   * Семантические ARIA-атрибуты для фигуры спидометра.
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
   * Primary KPI text displayed in the gauge center.
   *
   * Основное значение KPI, отображаемое в центре спидометра.
   * @returns center primary value string / строка основного значения
   */
  get centerDisplayValue(): string {
    if (this.activeIndex !== undefined && this.activeRing) {
      return this.props.showPercent ? this.activeRing.percentLabel : this.activeRing.formattedValue
    }

    if (this.props.centerValue !== undefined && this.props.centerValue !== '') {
      return String(this.props.centerValue)
    }

    const ring = this.activeRing

    if (!ring) {
      return ''
    }

    return this.props.showPercent ? ring.percentLabel : ring.formattedValue
  }

  /**
   * Secondary label displayed beneath the primary KPI value.
   *
   * Вторичная подпись под основным значением KPI.
   * @returns center secondary label or undefined / вторичная подпись или undefined
   */
  get centerDisplayLabel(): string | undefined {
    if (this.activeIndex !== undefined && this.activeRing?.label) {
      return this.activeRing.label
    }

    if (this.props.centerLabel !== undefined) {
      return this.props.centerLabel
    }

    return this.activeRing?.label || undefined
  }

  /**
   * Dynamic modifier classes reflecting empty state and rounded caps.
   *
   * Динамические классы для пустого состояния и скруглённых окончаний.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('empty')]: this.isRender() && this.isEmpty(),
      [this.naming.getStatusClass('rounded')]: this.props.rounded !== false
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
  get expose(): ChartGaugeSimpleExpose {
    return {
      setActiveIndex: index => this.setActiveIndex(index),
      getActiveIndex: () => this.activeIndex
    }
  }

  /**
   * CSS custom property name for fallback tonal ring opacity.
   *
   * Имя CSS-переменной запасной прозрачности кольца.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleOpacity(): string {
    return this.naming.getStyle('opacity')
  }

  /**
   * Checks whether chart has no rings to display.
   *
   * Проверяет, отсутствуют ли кольца для отображения.
   * @returns true when empty / true, если данных нет
   */
  isEmpty(): boolean {
    return this.i('data').rings.value.length === 0
  }

  /**
   * Checks whether ring interactions are enabled.
   *
   * Проверяет, включена ли интерактивность колец.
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
   * Checks whether the built-in legend should be displayed.
   *
   * Проверяет, должна ли отображаться встроенная легенда.
   * @returns true when legend should render / true при показе легенды
   */
  isShowLegend(): boolean {
    return this.props.showLegend !== false && this.i('data').rings.value.length > 1
  }

  /**
   * Returns palette CSS classes for a ring or legend item.
   *
   * Возвращает CSS-классы палитры для кольца или пункта легенды.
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
   * Returns skeleton secondary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс вторичного текста скелетона при включённом `isSkeleton`.
   * @returns variant text skeleton class / класс вторичного текста скелетона
   */
  getSkeletonTextVariantClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classTextVariant, '')
  }

  /**
   * Updates uncontrolled active ring index.
   *
   * Обновляет неуправляемый индекс активного кольца.
   * @param index ring index or undefined / индекс кольца или undefined
   */
  setActiveIndex(index: number | undefined): void {
    this.activeIndexInternal.value = index
  }

  /**
   * Handles pointer enter or focus on a ring or legend item.
   *
   * Обрабатывает наведение или фокус на кольце или элементе легенды.
   * @param index ring index / индекс кольца
   */
  onRingEnter(index: number): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = index
    }
  }

  /**
   * Handles pointer leave or blur from a ring or legend item.
   *
   * Обрабатывает уход указателя или потерю фокуса.
   */
  onRingLeave(): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = undefined
    }
  }

  /**
   * Emits `select` event for the chosen ring.
   *
   * Генерирует событие `select` для выбранного кольца.
   * @param index ring index / индекс кольца
   */
  onRingSelect(index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const ring = this.i('data').rings.value[index]

    if (!ring) {
      return
    }

    this.activeIndexInternal.value = index
    this.emits?.('select', ring)
  }

  /**
   * Handles keyboard navigation and activation across rings.
   *
   * Обрабатывает клавиатурную навигацию и выбор колец.
   * @param event keyboard event / событие клавиатуры
   * @param index current ring index / текущий индекс кольца
   */
  onRingKeydown(event: KeyboardEvent, index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const count = this.i('data').rings.value.length

    if (count === 0) {
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      this.onRingSelect(index)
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
