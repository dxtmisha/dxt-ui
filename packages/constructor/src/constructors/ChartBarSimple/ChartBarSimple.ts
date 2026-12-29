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
import { ChartBarSimpleData } from './ChartBarSimpleData'
import { ChartBarSimpleSize } from './ChartBarSimpleSize'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartBarSimpleProps } from './props'
import type { ChartBarSimpleComponents, ChartBarSimpleEmits, ChartBarSimpleSlots } from './types'

/** ChartBarSimple dependency constructors type / Тип конструкторов зависимостей ChartBarSimple */
export type ChartBarSimpleConstructors = {
  /** Data processing and collapsing constructor / Конструктор обработки и сворачивания данных */
  data: typeof ChartBarSimpleData
  /** Responsive container width tracker constructor / Конструктор отслеживания ширины контейнера */
  size: typeof ChartBarSimpleSize
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Standalone orchestrator class for the lightweight HTML/flex proportional bar chart (ChartBarSimple).
 *
 * Автономный класс-оркестратор для упрощённой HTML/flex столбчатой диаграммы (ChartBarSimple).
 */
export class ChartBarSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartBarSimpleComponents,
  ChartBarSimpleEmits,
  ChartBarSimpleSlots,
  ChartBarSimpleProps,
  ChartBarSimpleConstructors
> {
  /** Placeholder bar sizes rendered in empty or skeleton state / Размеры заглушек столбцов в пустом или скелетон-состоянии */
  static readonly EMPTY_BAR_SIZES: readonly `${number}%`[] = ['38%', '68%', '52%', '86%', '44%']

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartBarSimpleConstructors> = {
    data: {
      item: ChartBarSimpleData,
      parameters: () => [
        this.props,
        () => this.i('size')
      ]
    },
    size: {
      item: ChartBarSimpleSize,
      parameters: () => [
        this.props,
        this.element
      ]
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
   * Constructor for ChartBarSimple.
   * Starts responsive container width observation during setup.
   *
   * Конструктор для ChartBarSimple.
   * Запускает отслеживание ширины контейнера во время setup.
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
    props: Readonly<ChartBarSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartBarSimpleComponents, ChartBarSimpleProps>,
    slots?: ChartBarSimpleSlots,
    emits?: ConstrEmit<ChartBarSimpleEmits>,
    constructors?: Partial<ChartBarSimpleConstructors>,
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

    this.i('size')
  }

  /**
   * Semantic ARIA attributes for the standalone proportional bar chart.
   *
   * Семантические ARIA-атрибуты для автономной столбчатой диаграммы.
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
   * Dynamic classes reflecting empty state.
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
   * Resolved localized label displayed in the empty state.
   *
   * Итоговый локализованный текст пустого состояния.
   * @returns empty state text / текст пустого состояния
   */
  get emptyText(): string {
    return this.i('text').noData ?? 'No data'
  }

  /**
   * CSS custom property name for proportional bar size (height in vertical mode, width in horizontal mode).
   *
   * Имя пользовательского CSS-свойства для пропорционального размера столбца (высота в вертикальном режиме, ширина в горизонтальном).
   * @returns CSS custom property name / имя пользовательского CSS-свойства
   */
  get styleSize(): string {
    return this.naming.getStyle('size')
  }

  /**
   * Checks whether the chart has no data items to render.
   *
   * Проверяет, отсутствуют ли данные для отображения графика.
   * @returns true if no bars are available / true, если список элементов пуст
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
   * Returns palette CSS classes for a bar item.
   *
   * Возвращает CSS-классы палитры для элемента столбца.
   * @param palette palette name / название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Returns the skeleton background class when `isSkeleton` is enabled.
   *
   * Возвращает класс фона скелетона при включённом `isSkeleton`.
   * @returns background skeleton class name / имя класса фона скелетона
   */
  getSkeletonBackgroundClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classBackground, '')
  }

  /**
   * Returns the skeleton hide class when `isSkeleton` is enabled.
   *
   * Возвращает класс скрытия скелетона при включённом `isSkeleton`.
   * @returns none skeleton class name / имя класса скрытия скелетона
   */
  getSkeletonNoneClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classNone, '')
  }

  /**
   * Returns the skeleton primary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс основного текста скелетона при включённом `isSkeleton`.
   * @returns text skeleton class name / имя класса текста скелетона
   */
  getSkeletonTextClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classText, '')
  }

  /**
   * Returns the skeleton secondary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс вторичного текста скелетона при включённом `isSkeleton`.
   * @returns variant text skeleton class name / имя класса вторичного текста скелетона
   */
  getSkeletonTextVariantClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classTextVariant, '')
  }
}
