import { ref, type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  isFilled,
  isString
} from '@dxtmisha/functional'

import { ScrollbarInclude } from '../Scrollbar'
import { MotionScrollObserver } from './MotionScrollObserver'
import { MotionScrollState } from './MotionScrollState'

import type { MotionScrollSlot } from './basicTypes'
import type { MotionScrollProps } from './props'
import type { MotionScrollComponents, MotionScrollEmits, MotionScrollSlots } from './types'

/** MotionScroll dependency constructors type / Тип конструкторов зависимостей MotionScroll */
export type MotionScrollConstructors = {
  /** Edge intersection and scroll-anchor observer constructor / Конструктор наблюдателя границ и позиции скролла */
  observer: typeof MotionScrollObserver
  /** Scrollbar include constructor / Конструктор включения Scrollbar */
  scrollbar: typeof ScrollbarInclude
  /** Active page state helper constructor / Конструктор помощника состояния активной страницы */
  state: typeof MotionScrollState
}

/**
 * Orchestrator class for the MotionScroll bidirectional infinite scroll container.
 *
 * Класс-оркестратор для двунаправленного контейнера бесконечной прокрутки MotionScroll.
 */
export class MotionScroll extends DesignLogicAbstract<
  HTMLDivElement,
  MotionScrollComponents,
  MotionScrollEmits,
  MotionScrollSlots,
  MotionScrollProps,
  MotionScrollConstructors
> {
  /** Top sentinel element reference / Ссылка на верхний сенсорный элемент */
  readonly sentinelTop = ref<HTMLDivElement | undefined>(undefined)

  /** Bottom sentinel element reference / Ссылка на нижний сенсорный элемент */
  readonly sentinelBottom = ref<HTMLDivElement | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<MotionScrollConstructors> = {
    observer: {
      item: MotionScrollObserver,
      conditions: () => !this.props.disabled,
      parameters: () => [
        this.props,
        this.element,
        this.sentinelTop,
        this.sentinelBottom,
        () => this.i('state')
      ]
    },
    scrollbar: {
      item: ScrollbarInclude,
      canCreate: () => Boolean(this.components?.is('scrollbar')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    state: {
      item: MotionScrollState,
      parameters: () => [
        this.props,
        this.emits
      ]
    }
  }

  /**
   * Constructor for MotionScroll.
   *
   * Конструктор для MotionScroll.
   * @param props component properties / свойства компонента
   * @param element root scroll container ref / ссылка на корневой контейнер прокрутки
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MotionScrollProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<MotionScrollComponents, MotionScrollProps>,
    slots?: MotionScrollSlots,
    emits?: ConstrEmit<MotionScrollEmits>,
    constructors?: Partial<MotionScrollConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )
  }

  /**
   * Root element tag name.
   *
   * Имя корневого HTML-тега.
   * @returns HTML tag name / имя HTML-тега
   */
  get tag(): string {
    const tag = isString(this.props.tag) ? this.props.tag.trim() : ''
    return isFilled(tag) ? tag : 'div'
  }

  /**
   * Builds the scoped slot payload passed to default content.
   *
   * Формирует данные слота по умолчанию.
   * @returns MotionScrollSlot object / объект MotionScrollSlot
   */
  get slotData(): MotionScrollSlot {
    const state = this.i('state')

    return {
      page: state.getPage(),
      isAtMin: state.isAtMin(),
      isAtMax: state.isAtMax(),
      scrollToPage: (page: number) => this.i('observer').scrollToPage(page)
    }
  }
}
