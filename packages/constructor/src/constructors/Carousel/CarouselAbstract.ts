import { getCurrentInstance, ref, type Ref, useId } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type ConstrStyles,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  getElementId
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { ScrollToXInclude } from '../../classes/ScrollToXInclude'
import { TextInclude } from '../../classes/TextInclude'

import { CarouselItemInclude } from '../CarouselItem'
import { CarouselPaginationInclude } from '../CarouselPagination'

import { CarouselAutoplay } from './CarouselAutoplay'
import { CarouselControl } from './CarouselControl'
import { CarouselDrag } from './CarouselDrag'
import { CarouselNavigation } from './CarouselNavigation'
import { CarouselSelected } from './CarouselSelected'
import { CarouselTrack } from './CarouselTrack'

import type { AriaList } from '../../types/ariaTypes'
import type { EventClickValue } from '../../types/eventClickTypes'
import type { CarouselSlotDefault } from './basicTypes'
import type { CarouselProps } from './props'
import type {
  CarouselComponents,
  CarouselEmits,
  CarouselExpose,
  CarouselSlots
} from './types'

/** Carousel dependency constructors type / Тип конструкторов зависимостей Carousel */
export type CarouselConstructors = {
  /** Autoplay controller constructor / Конструктор контроллера автовоспроизведения */
  autoplay: typeof CarouselAutoplay
  /** CarouselItem inclusion constructor / Конструктор подключения CarouselItem */
  carouselItem: typeof CarouselItemInclude
  /** CarouselPagination inclusion constructor / Конструктор подключения CarouselPagination */
  carouselPagination: typeof CarouselPaginationInclude
  /** Keyboard control constructor / Конструктор клавиатурного управления */
  control: typeof CarouselControl
  /** Pointer drag-to-scroll constructor / Конструктор перетаскивания мышью */
  drag: typeof CarouselDrag
  /** Click event forwarding constructor / Конструктор проброса событий клика */
  event: typeof EventClickInclude
  /** Model synchronization constructor / Конструктор синхронизации модели */
  model: typeof ModelInclude<number>
  /** Navigation buttons builder constructor / Конструктор кнопок навигации */
  navigation: typeof CarouselNavigation
  /** Slide selection state constructor / Конструктор состояния выбранного слайда */
  selected: typeof CarouselSelected
  /** Localized text helper constructor / Конструктор помощника локализации текстов */
  text: typeof TextInclude
  /** Scroll track controller constructor / Конструктор контроллера дорожки прокрутки */
  track: typeof CarouselTrack
  /** Horizontal wheel scroll helper constructor / Конструктор горизонтальной прокрутки колесом */
  wheel: typeof ScrollToXInclude
}

/**
 * Abstract base orchestrator for Carousel and CarouselMultiple using native CSS Scroll Snap.
 * Coordinates track observation, slide selection, autoplay, desktop drag-to-scroll,
 * keyboard navigation, pagination, and WAI-ARIA attributes with lazy dependency instantiation.
 *
 * Абстрактный базовый оркестратор для Carousel и CarouselMultiple на основе нативного CSS Scroll Snap.
 * Координирует наблюдение за дорожкой, выбор слайдов, автовоспроизведение, перетаскивание мышью,
 * клавиатурную навигацию, пагинацию и WAI-ARIA атрибуты с ленивой инициализацией зависимостей.
 */
export abstract class CarouselAbstract<
  P extends CarouselProps = CarouselProps,
  CONSTRUCTORS extends CarouselConstructors & Record<string, new (...parameters: never[]) => unknown> = CarouselConstructors
> extends DesignLogicAbstract<
    HTMLDivElement,
    CarouselComponents,
    CarouselEmits,
    CarouselSlots,
    P,
    CONSTRUCTORS
  > {
  /** Deterministic SSR-safe ID for the scrollable track element / Детерминированный SSR-безопасный ID элемента дорожки */
  readonly trackId: string = getCurrentInstance() ? useId() : getElementId()

  /** Ref bound to the native scrollable track element / Ссылка на нативный прокручиваемый элемент дорожки */
  readonly trackElement: Ref<HTMLDivElement | undefined> = ref<HTMLDivElement>()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected abstract override readonly constructorItems: ConstrItems<CONSTRUCTORS>

  /**
   * Constructor for CarouselAbstract.
   *
   * Конструктор для CarouselAbstract.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slots registry / реестр именованных слотов
   * @param emits event emitter function / функция отправки событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла
   */
  protected constructor(
    props: Readonly<P>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<CarouselComponents, P>,
    slots?: CarouselSlots,
    emits?: ConstrEmit<CarouselEmits>,
    constructors?: Partial<CONSTRUCTORS>,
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
   * Returns WAI-ARIA attributes for the root carousel landmark.
   *
   * Возвращает WAI-ARIA атрибуты для корневого региона карусели.
   * @returns ARIA attributes dictionary / словарь ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.roledescription('carousel'),
      ...AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').carousel)
    }
  }

  /**
   * Returns root container bindings including ARIA, keyboard controls, and autoplay pause handlers.
   *
   * Возвращает привязки корневого контейнера с ARIA, клавиатурой и паузой автовоспроизведения.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const binds: ConstrBind = {
      ...this.aria,
      ...this.callInstance('control', item => item.binds, {})
    }

    if (CarouselAutoplay.is(this.props)) {
      const autoplay = this.callInstance('autoplay', item => item)

      if (autoplay) {
        binds.onMouseenter = autoplay.onMouseenter
        binds.onMouseleave = autoplay.onMouseleave
        binds.onFocusin = autoplay.onFocusin
        binds.onFocusout = autoplay.onFocusout
      }
    }

    return binds
  }

  /**
   * Returns internal dynamic status classes for the root container.
   *
   * Возвращает внутренние динамические классы состояния для корневого контейнера.
   * @returns class dictionary / словарь классов
   */
  get classes(): ConstrClassObject {
    const track = this.callInstance('track', item => item)

    return {
      [this.naming.getStatusClass('drag')]: CarouselDrag.is(this.props),
      [this.naming.getStatusClass('dragging')]: this.callInstanceBoolean('drag', item => item.isDragging.value),
      [this.naming.getStatusClass('overflow')]: Boolean(track?.isOverflow.value),
      [this.naming.getStatusClass('start')]: Boolean(track?.isStart.value),
      [this.naming.getStatusClass('end')]: Boolean(track?.isEnd.value)
    }
  }

  /**
   * Returns exposed imperative API for the carousel component.
   *
   * Возвращает экспортируемое императивное API компонента карусели.
   * @returns exposed API object / объект открытого API
   */
  get expose(): CarouselExpose {
    return {
      getSelected: () => this.i('selected').get(),
      getCount: () => this.i('track').getTotal(),
      getVisibleCount: () => this.getVisibleCount(),
      set: (selected: number, behavior?: ScrollBehavior) => this.i('selected').set(selected, { behavior }),
      next: () => {
        this.i('selected').next()
        this.callInstance('autoplay', item => item.onInteraction())
      },
      previous: () => {
        this.i('selected').previous()
        this.callInstance('autoplay', item => item.onInteraction())
      },
      first: () => {
        this.i('selected').first()
        this.callInstance('autoplay', item => item.onInteraction())
      },
      last: () => {
        this.i('selected').last()
        this.callInstance('autoplay', item => item.onInteraction())
      },
      play: () => this.callInstance('autoplay', item => item.play()),
      pause: () => this.callInstance('autoplay', item => item.pause()),
      toggleAutoplay: () => this.callInstance('autoplay', item => item.toggle()),
      isPlaying: () => this.callInstanceBoolean('autoplay', item => item.isPlaying.value),
      isStart: () => this.i('track').isStart.value,
      isEnd: () => this.i('track').isEnd.value,
      update: () => this.i('track').updateMetrics()
    } as CarouselExpose
  }

  /**
   * Returns default scoped slot properties.
   *
   * Возвращает свойства слота по умолчанию.
   * @returns default slot data / данные слота по умолчанию
   */
  get slotData(): CarouselSlotDefault {
    const track = this.i('track')
    const selected = this.i('selected')

    return {
      selected: selected.get(),
      total: track.getTotal(),
      visible: this.getVisibleCount(),
      isStart: track.isStart.value,
      isEnd: track.isEnd.value,
      isPlaying: this.callInstanceBoolean('autoplay', item => item.isPlaying.value),
      set: (index: number) => {
        selected.set(index)
        this.callInstance('autoplay', item => item.onInteraction())
      },
      next: () => {
        selected.next()
        this.callInstance('autoplay', item => item.onInteraction())
      },
      previous: () => {
        selected.previous()
        this.callInstance('autoplay', item => item.onInteraction())
      }
    }
  }

  /**
   * Returns dynamic inline styles for the root container.
   *
   * Возвращает динамические inline-стили для корневого контейнера.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    return {}
  }

  /**
   * Returns HTML tag name for the root container element.
   *
   * Возвращает имя HTML-тега для корневого контейнера.
   * @returns tag name / имя тега
   */
  get tag(): string {
    return this.props.tag || 'div'
  }

  /**
   * Returns attributes and event bindings for the scrollable track element.
   *
   * Возвращает атрибуты и привязки событий для прокручиваемого элемента дорожки.
   * @returns track element bindings / привязки элемента дорожки
   */
  get trackBinds(): ConstrBind {
    const isPlaying = this.callInstanceBoolean('autoplay', item => item.isPlaying.value)

    return {
      id: this.trackId,
      tabindex: 0,
      ...AriaStaticInclude.live(isPlaying ? 'off' : 'polite'),
      ...(this.props.wheel && !this.props.vertical
        ? this.callInstance('wheel', item => item.binds, {})
        : {})
    }
  }

  /**
   * Returns the number of pagination indicators corresponding to reachable stops.
   *
   * Возвращает количество индикаторов пагинации, соответствующее достижимым позициям.
   * @returns pagination count / количество элементов пагинации
   */
  getPaginationCount(): number {
    return this.i('track').getTotal()
  }

  /**
   * Returns the active 1-based pagination index.
   *
   * Возвращает активный индекс пагинации (начиная с 1).
   * @returns selected pagination index / выбранный индекс пагинации
   */
  getPaginationSelected(): number {
    return this.i('selected').get()
  }

  /**
   * Returns the number of slides visible in the viewport at once.
   *
   * Возвращает количество слайдов, видимых одновременно в области просмотра.
   * @returns visible slide count / количество видимых слайдов
   */
  getVisibleCount(): number {
    return this.i('track').getTotal() > 0 ? 1 : 0
  }

  /**
   * Checks whether pagination should be rendered.
   *
   * Проверяет, должна ли отображаться пагинация.
   * @returns true if pagination is enabled / true, если пагинация включена
   */
  isShowPagination(): boolean {
    return this.props.showPagination !== false
      && this.getPaginationCount() > 0
  }

  /**
   * Handles pagination selection updates from CarouselPagination or custom slots.
   *
   * Обрабатывает выбор позиции пагинации из CarouselPagination или пользовательского слота.
   * @param index 1-based pagination index / индекс пагинации (начиная с 1)
   */
  readonly onPaginationSelect = (index: number): void => {
    this.i('selected').set(index)
    this.callInstance('autoplay', item => item.onInteraction())
  }

  /**
   * Builds shared dependency configurations for Carousel and CarouselMultiple.
   *
   * Формирует общие конфигурации зависимостей для Carousel и CarouselMultiple.
   * @param emits component event emitter / функция отправки событий компонента
   * @returns shared dependency configuration map / общая карта конфигураций зависимостей
   */
  protected getSharedItems(emits?: ConstrEmit<CarouselEmits>): {
    [K in keyof CarouselConstructors]: {
      [Property in keyof ConstrItems<CarouselConstructors>[K]]: ConstrItems<CarouselConstructors>[K][Property]
    }
  } {
    return {
      autoplay: {
        item: CarouselAutoplay,
        conditions: () => CarouselAutoplay.is(this.props),
        canCreate: () => CarouselAutoplay.is(this.props),
        parameters: () => [
          this.props,
          () => this.i('selected'),
          () => this.getMaxIndex(),
          emits
        ]
      },
      carouselItem: {
        item: CarouselItemInclude,
        canCreate: () => Boolean(this.props.list?.length),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => ({
            hideUnselected: this.props.hideUnselected,
            snap: this.props.snapAlign,
            onClick: this.onItemClick
          })
        ]
      },
      carouselPagination: {
        item: CarouselPaginationInclude,
        canCreate: () => this.props.showPagination !== false,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => ({
            vertical: this.props.vertical,
            textPagination: this.props.textPagination,
            textSlide: this.props.textSlide
          })
        ]
      },
      control: {
        item: CarouselControl,
        canCreate: () => CarouselControl.is(this.props),
        parameters: () => [
          this.props,
          this.trackElement,
          () => this.callInstance('autoplay', item => item),
          () => this.i('selected')
        ]
      },
      drag: {
        item: CarouselDrag,
        conditions: () => CarouselDrag.is(this.props),
        canCreate: () => CarouselDrag.is(this.props),
        parameters: () => [
          this.props,
          this.trackElement,
          () => this.callInstance('autoplay', item => item.onInteraction())
        ]
      },
      event: {
        item: EventClickInclude,
        parameters: () => [
          undefined,
          undefined,
          emits
        ]
      },
      model: {
        item: ModelInclude<number>,
        parameters: () => [
          'selected',
          emits
        ]
      },
      navigation: {
        item: CarouselNavigation,
        parameters: () => [
          this.props,
          this.trackId,
          () => this.getMaxIndex(),
          () => this.callInstance('autoplay', item => item),
          () => this.i('selected'),
          () => this.i('text'),
          () => this.i('track')
        ]
      },
      selected: {
        item: CarouselSelected,
        conditions: () => true,
        parameters: () => [
          this.props,
          () => this.getMaxIndex(),
          (direction: 1 | -1) => this.getStep(direction),
          () => this.i('track').getTotal(),
          () => this.getVisibleCount(),
          () => this.i('model'),
          () => this.i('track'),
          emits
        ]
      },
      text: {
        item: TextInclude,
        parameters: () => [this.props]
      },
      track: {
        item: CarouselTrack,
        conditions: () => true,
        parameters: () => [
          this.props,
          this.trackElement,
          () => this.i('selected'),
          () => this.getMaxIndex(),
          () => this.onTrackMetricsChange(),
          emits
        ]
      },
      wheel: {
        item: ScrollToXInclude,
        canCreate: () => Boolean(this.props.wheel && !this.props.vertical),
        parameters: () => [
          this.trackElement
        ]
      }
    }
  }

  /**
   * Returns maximum reachable 1-based slide index.
   *
   * Возвращает максимальный достижимый индекс слайда (начиная с 1).
   * @returns maximum index / максимальный индекс
   */
  protected getMaxIndex(): number {
    return Math.max(1, this.i('track').getTotal())
  }

  /**
   * Returns navigation step size for the requested direction.
   *
   * Возвращает размер шага навигации для заданного направления.
   * @param _direction movement direction / направление движения
   * @returns step size / размер шага
   */
  protected getStep(_direction: 1 | -1): number {
    return 1
  }

  /**
   * Hook called whenever track slide count or viewport dimensions change.
   *
   * Хук, вызываемый при изменении количества слайдов или размеров области просмотра дорожки.
   */
  protected onTrackMetricsChange(): void {
  }

  /**
   * Forwards click events from rendered CarouselItem slides via EventClickInclude.
   *
   * Пробрасывает события клика от слайдов CarouselItem через EventClickInclude.
   * @param event native mouse event / нативное событие мыши
   * @param value click payload / данные события клика
   */
  protected readonly onItemClick = (
    event: MouseEvent,
    value?: EventClickValue
  ): void => {
    this.i('event').onClick(event, value)
  }
}
