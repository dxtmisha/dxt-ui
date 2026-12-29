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
import { ChartDownsample } from '../../classes/Chart/ChartDownsample'
import { TextInclude } from '../../classes/TextInclude'
import { SkeletonInclude } from '../Skeleton'
import { ChartSparklineData } from './ChartSparklineData'
import { ChartSparklineGradient } from './ChartSparklineGradient'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSparklineVariant } from './basicTypes'
import type { ChartSparklineProps } from './props'
import type {
  ChartSparklineComponents,
  ChartSparklineEmits,
  ChartSparklineSlots
} from './types'

/** ChartSparkline dependency constructors type / Тип конструкторов зависимостей ChartSparkline */
export type ChartSparklineConstructors = {
  /** Sparkline data and path calculator constructor / Конструктор расчёта данных и путей спарклайна */
  data: typeof ChartSparklineData
  /** Lazy LTTB downsampling engine constructor / Конструктор ленивого движка прореживания LTTB */
  downsample: typeof ChartDownsample
  /** Area gradient ID generator constructor / Конструктор генератора ID градиента области */
  gradient: typeof ChartSparklineGradient
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Orchestrator class for the compact inline trend chart (ChartSparkline).
 *
 * Класс-оркестратор для компактного линейного/столбчатого мини-графика тренда (ChartSparkline).
 */
export class ChartSparkline extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSparklineComponents,
  ChartSparklineEmits,
  ChartSparklineSlots,
  ChartSparklineProps,
  ChartSparklineConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSparklineConstructors> = {
    data: {
      item: ChartSparklineData,
      parameters: () => [
        this.props,
        () => this.callInstance('downsample', item => item)
      ]
    },
    downsample: {
      item: ChartDownsample,
      canCreate: () => ChartDownsample.is(this.props),
      parameters: () => [this.props]
    },
    gradient: {
      item: ChartSparklineGradient,
      canCreate: () => ChartSparklineGradient.is(this.props),
      parameters: () => []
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
   * Constructor for ChartSparkline.
   *
   * Конструктор для ChartSparkline.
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
    props: Readonly<ChartSparklineProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSparklineComponents, ChartSparklineProps>,
    slots?: ChartSparklineSlots,
    emits?: ConstrEmit<ChartSparklineEmits>,
    constructors?: Partial<ChartSparklineConstructors>,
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
   * Semantic ARIA attributes for the sparkline figure.
   *
   * Семантические ARIA-атрибуты для фигуры спарклайна.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('img'),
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
   * Dynamic classes reflecting empty state, palette, and non-bar skeleton block fallback.
   *
   * Динамические классы для пустого состояния, палитры и скелетона.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    const canRender = this.isRender()
    const isEmpty = canRender && this.isEmpty()
    const classes: ConstrClassObject = {
      ...ChartContextInclude.getPaletteClasses(this.naming.getDesign(), this.props.palette),
      [this.naming.getStatusClass('empty')]: isEmpty
    }

    if (!canRender || !this.isBar() || isEmpty) {
      const skeletonBackground = this.getSkeletonBackgroundClass()

      if (skeletonBackground) {
        classes[skeletonBackground] = true
      }
    }

    return classes
  }

  /**
   * CSS custom property name for proportional bar height.
   *
   * Имя CSS-переменной для пропорциональной высоты столбца.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleSize(): string {
    return this.naming.getStyle('size')
  }

  /**
   * Checks whether sparkline has no finite data values.
   *
   * Проверяет, отсутствуют ли корректные числовые данные.
   * @returns true when empty / true, если данных нет
   */
  isEmpty(): boolean {
    return this.i('data').items.value.length === 0
  }

  /**
   * Checks whether area fill is active.
   *
   * Проверяет, активна ли заливка области.
   * @returns true when variant is `'area'` / true, если variant равен `'area'`
   */
  isArea(): boolean {
    return this.getVariant() === 'area'
  }

  /**
   * Checks whether bar visualization mode is active.
   *
   * Проверяет, активен ли столбчатый режим.
   * @returns true when variant is `'bar'` / true, если variant равен `'bar'`
   */
  isBar(): boolean {
    return this.getVariant() === 'bar'
  }

  /**
   * Checks whether sparkline content should render (defers until client mount when `clientOnly` is true).
   *
   * Проверяет, должно ли рендериться содержимое спарклайна (откладывается до монтирования на клиенте при `clientOnly: true`).
   * @returns true if sparkline content should render / true, если содержимое должно рендериться
   */
  isRender(): boolean {
    return !this.props.clientOnly || this.isMounted.value
  }

  /**
   * Returns active sparkline visualization variant.
   *
   * Возвращает активный вариант отображения спарклайна.
   * @returns sparkline variant / вариант спарклайна
   */
  getVariant(): ChartSparklineVariant {
    return this.props.variant ?? 'line'
  }

  /**
   * Returns palette CSS classes for an individual bar item.
   *
   * Возвращает CSS-классы палитры для отдельного столбца.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Returns the skeleton background class when `isSkeleton` is enabled.
   *
   * Возвращает класс фона скелетона при включённом `isSkeleton`.
   * @returns skeleton background class name / имя класса фона скелетона
   */
  getSkeletonBackgroundClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classBackground, '')
  }
}
