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
import { ChartTreemapSimpleData } from './ChartTreemapSimpleData'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartTreemapSimpleProps } from './props'
import type {
  ChartTreemapSimpleComponents,
  ChartTreemapSimpleEmits,
  ChartTreemapSimpleExpose,
  ChartTreemapSimpleSlots
} from './types'

/** ChartTreemapSimple dependency constructors type / Тип конструкторов зависимостей ChartTreemapSimple */
export type ChartTreemapSimpleConstructors = {
  /** Squarified treemap layout calculator constructor / Конструктор расчёта плиток treemap */
  data: typeof ChartTreemapSimpleData
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Standalone orchestrator class for Squarified Treemap charts (ChartTreemapSimple).
 *
 * Автономный класс-оркестратор для иерархических карт прямоугольников (ChartTreemapSimple).
 */
export class ChartTreemapSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartTreemapSimpleComponents,
  ChartTreemapSimpleEmits,
  ChartTreemapSimpleSlots,
  ChartTreemapSimpleProps,
  ChartTreemapSimpleConstructors
> {
  /** Uncontrolled active tile index / Неуправляемый индекс активной плитки */
  protected readonly activeIndexInternal = ref<number | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartTreemapSimpleConstructors> = {
    data: {
      item: ChartTreemapSimpleData,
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
   * Constructor for ChartTreemapSimple.
   *
   * Конструктор для ChartTreemapSimple.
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
    props: Readonly<ChartTreemapSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartTreemapSimpleComponents, ChartTreemapSimpleProps>,
    slots?: ChartTreemapSimpleSlots,
    emits?: ConstrEmit<ChartTreemapSimpleEmits>,
    constructors?: Partial<ChartTreemapSimpleConstructors>,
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
   * Effective active tile index (controlled prop takes precedence).
   *
   * Итоговый индекс активной плитки.
   * @returns active tile index or undefined / индекс активной плитки или undefined
   */
  get activeIndex(): number | undefined {
    return this.props.activeIndex !== undefined
      ? this.props.activeIndex
      : this.activeIndexInternal.value
  }

  /**
   * Semantic ARIA attributes for the treemap figure.
   *
   * Семантические ARIA-атрибуты для фигуры treemap.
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
  get expose(): ChartTreemapSimpleExpose {
    return {
      setActiveIndex: index => this.setActiveIndex(index),
      getActiveIndex: () => this.activeIndex
    }
  }

  /**
   * CSS custom property name for tile X coordinate.
   *
   * Имя CSS-переменной горизонтальной позиции плитки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleX(): string {
    return this.naming.getStyle('x')
  }

  /**
   * CSS custom property name for tile Y coordinate.
   *
   * Имя CSS-переменной вертикальной позиции плитки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleY(): string {
    return this.naming.getStyle('y')
  }

  /**
   * CSS custom property name for tile width.
   *
   * Имя CSS-переменной ширины плитки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleWidth(): string {
    return this.naming.getStyle('width')
  }

  /**
   * CSS custom property name for tile height.
   *
   * Имя CSS-переменной высоты плитки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleHeight(): string {
    return this.naming.getStyle('height')
  }

  /**
   * CSS custom property name for fallback tonal tile opacity.
   *
   * Имя CSS-переменной запасной прозрачности плитки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleOpacity(): string {
    return this.naming.getStyle('opacity')
  }

  /**
   * Checks whether chart has no positive tiles to display.
   *
   * Проверяет, пуст ли график.
   * @returns true when empty / true, если нет плиток
   */
  isEmpty(): boolean {
    return this.i('data').tiles.value.length === 0
  }

  /**
   * Checks whether tile hover and selection interactions are enabled.
   *
   * Проверяет, включена ли интерактивность плиток.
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
   * Returns palette CSS classes for an individual tile.
   *
   * Возвращает CSS-классы палитры для отдельной плитки.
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
   * Updates uncontrolled active tile index.
   *
   * Обновляет неуправляемый индекс активной плитки.
   * @param index tile index or undefined / индекс плитки или undefined
   */
  setActiveIndex(index: number | undefined): void {
    this.activeIndexInternal.value = index
  }

  /**
   * Handles pointer enter or focus on a tile.
   *
   * Обрабатывает наведение или фокус на плитке.
   * @param index tile index / индекс плитки
   */
  onTileEnter(index: number): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = index
    }
  }

  /**
   * Handles pointer leave or blur from a tile.
   *
   * Обрабатывает уход указателя или потерю фокуса.
   */
  onTileLeave(): void {
    if (this.isInteractive()) {
      this.activeIndexInternal.value = undefined
    }
  }

  /**
   * Emits `select` event for the chosen tile.
   *
   * Генерирует событие `select` для выбранной плитки.
   * @param index tile index / индекс плитки
   */
  onTileSelect(index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const tile = this.i('data').tiles.value[index]

    if (!tile) {
      return
    }

    this.activeIndexInternal.value = index
    this.emits?.('select', tile)
  }

  /**
   * Handles keyboard navigation and Escape clearing across treemap tiles.
   * Native `<button>` click handles Enter and Space activation without duplicate emits.
   *
   * Обрабатывает клавиатурную навигацию и сброс по Escape между плитками treemap.
   * Активация по Enter и Space выполняется нативным кликом `<button>` без дублирования событий.
   * @param event keyboard event / событие клавиатуры
   * @param index current tile index / текущий индекс плитки
   */
  onTileKeydown(event: KeyboardEvent, index: number): void {
    if (!this.isInteractive()) {
      return
    }

    const count = this.i('data').tiles.value.length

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
