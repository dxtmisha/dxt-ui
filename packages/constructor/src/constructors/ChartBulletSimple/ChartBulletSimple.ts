import type { Ref } from 'vue'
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
import { ChartBulletSimpleData } from './ChartBulletSimpleData'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartBulletSimpleProps } from './props'
import type {
  ChartBulletSimpleComponents,
  ChartBulletSimpleEmits,
  ChartBulletSimpleSlots
} from './types'

/** ChartBulletSimple dependency constructors type / Тип конструкторов зависимостей ChartBulletSimple */
export type ChartBulletSimpleConstructors = {
  /** KPI bullet calculator constructor / Конструктор расчёта KPI-индикаторов */
  data: typeof ChartBulletSimpleData
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Standalone orchestrator class for the simplified HTML/flex actual-vs-target KPI bullet chart (ChartBulletSimple).
 *
 * Автономный класс-оркестратор для упрощённого HTML/flex KPI-индикатора «факт против плана» (ChartBulletSimple).
 */
export class ChartBulletSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartBulletSimpleComponents,
  ChartBulletSimpleEmits,
  ChartBulletSimpleSlots,
  ChartBulletSimpleProps,
  ChartBulletSimpleConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartBulletSimpleConstructors> = {
    data: {
      item: ChartBulletSimpleData,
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
   * Constructor for ChartBulletSimple.
   *
   * Конструктор для ChartBulletSimple.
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
    props: Readonly<ChartBulletSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartBulletSimpleComponents, ChartBulletSimpleProps>,
    slots?: ChartBulletSimpleSlots,
    emits?: ConstrEmit<ChartBulletSimpleEmits>,
    constructors?: Partial<ChartBulletSimpleConstructors>,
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
   * Semantic ARIA attributes for the bullet chart figure.
   *
   * Семантические ARIA-атрибуты для фигуры целевого индикатора.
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
   * CSS custom property name for actual bar width percentage.
   *
   * Имя CSS-переменной ширины фактической полосы.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleSize(): string {
    return this.naming.getStyle('size')
  }

  /**
   * CSS custom property name for target marker inline-start position percentage.
   *
   * Имя CSS-переменной позиции маркера цели.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleTarget(): string {
    return this.naming.getStyle('target')
  }

  /**
   * CSS custom property name for range band width percentage.
   *
   * Имя CSS-переменной ширины фоновой зоны.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleRangeWidth(): string {
    return this.naming.getStyle('rangeWidth')
  }

  /**
   * CSS custom property name for range band opacity.
   *
   * Имя CSS-переменной прозрачности фоновой зоны.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleRangeOpacity(): string {
    return this.naming.getStyle('rangeOpacity')
  }

  /**
   * Checks whether chart has no valid rows.
   *
   * Проверяет, отсутствуют ли строки для отображения.
   * @returns true when empty / true, если данных нет
   */
  isEmpty(): boolean {
    return this.i('data').items.value.length === 0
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
   * Returns palette CSS classes for a row item.
   *
   * Возвращает CSS-классы палитры для строки индикатора.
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
}
