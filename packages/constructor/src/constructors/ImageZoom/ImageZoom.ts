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
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'
import { ImageInclude } from '../Image'
import { ImageZoomControl } from './ImageZoomControl'
import { ImageZoomEvents } from './ImageZoomEvents'
import { ImageZoomNavigation } from './ImageZoomNavigation'
import { ImageZoomState } from './ImageZoomState'

import type { ImageZoomSlotData } from './basicTypes'
import type { ImageZoomProps } from './props'
import type {
  ImageZoomComponents,
  ImageZoomEmits,
  ImageZoomSlots
} from './types'

/** ImageZoom dependency constructors type / Тип конструкторов зависимостей ImageZoom */
export type ImageZoomConstructors = {
  /** Keyboard control constructor / Конструктор клавиатурного управления */
  control: typeof ImageZoomControl
  /** Gesture handling constructor / Конструктор обработки жестов */
  events: typeof ImageZoomEvents
  /** Image inclusion constructor / Конструктор включения изображения */
  image: typeof ImageInclude
  /** Scale model synchronization constructor / Конструктор синхронизации модели масштаба */
  model: typeof ModelInclude<number>
  /** Control buttons constructor / Конструктор кнопок управления */
  navigation: typeof ImageZoomNavigation
  /** Zoom state constructor / Конструктор состояния масштаба */
  state: typeof ImageZoomState
  /** Localized text constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Base class for working with the ImageZoom component.
 *
 * Базовый класс для работы с компонентом ImageZoom.
 */
export class ImageZoom extends DesignLogicAbstract<
  HTMLDivElement,
  ImageZoomComponents,
  ImageZoomEmits,
  ImageZoomSlots,
  ImageZoomProps,
  ImageZoomConstructors
> {
  /** Visible area of the zoomable content / Видимая область масштабируемого содержимого */
  readonly viewport = ref<HTMLDivElement | undefined>()

  /** Deterministic ID of the visible area / Детерминированный ID видимой области */
  readonly viewportId: string = getCurrentInstance() ? useId() : getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ImageZoomConstructors> = {
    control: {
      item: ImageZoomControl,
      parameters: () => [
        this.props,
        () => this.i('state')
      ]
    },
    events: {
      item: ImageZoomEvents,
      parameters: () => [
        this.props,
        this.viewport,
        () => this.i('state')
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        () => ({
          tagImg: true,
          size: 'contain',
          static: true,
          alt: this.props.alt
        })
      ]
    },
    model: {
      item: ModelInclude<number>,
      parameters: () => [
        'zoom',
        this.emits
      ]
    },
    navigation: {
      item: ImageZoomNavigation,
      parameters: () => [
        this.props,
        () => this.i('state'),
        () => this.i('text'),
        this.viewportId
      ]
    },
    state: {
      item: ImageZoomState,
      parameters: () => [
        this.props,
        this.viewport,
        () => this.i('model'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for ImageZoom.
   *
   * Конструктор для ImageZoom.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slots registry / реестр именованных слотов
   * @param emits event emitter function / функция отправки событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<ImageZoomProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ImageZoomComponents, ImageZoomProps>,
    slots?: ImageZoomSlots,
    emits?: ConstrEmit<ImageZoomEmits>,
    constructors?: Partial<ImageZoomConstructors>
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

    // Gesture listeners must be attached on mount
    this.i('events')
  }

  /**
   * Data passed to the slots.
   *
   * Данные, передаваемые в слоты.
   * @returns slot data / данные слота
   */
  get slotData(): ImageZoomSlotData {
    const state = this.i('state')

    return {
      ...state.getDetail(),
      zoomIn: state.zoomIn,
      zoomOut: state.zoomOut,
      reset: state.reset
    }
  }

  /**
   * Bindings of the visible area: focus, ARIA, and keyboard control.
   *
   * Привязки видимой области: фокус, ARIA и клавиатурное управление.
   * @returns viewport bindings / привязки области
   */
  get viewportBinds(): ConstrBind {
    return {
      key: 'viewport',
      ref: this.viewport,
      id: this.viewportId,
      tabindex: this.props.disabled ? -1 : 0,
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').zoomArea),
      onKeydown: this.i('control').onKeydown
    }
  }

  /**
   * Values for the class.
   *
   * Значения для класса.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('dragging')]: this.i('events').isDragging.value,
      [this.naming.getStatusClass('pannable')]: this.i('state').isPannable(),
      [this.naming.getStatusClass('zoomed')]: this.i('state').isZoomed()
    }
  }

  /**
   * Calculates all properties for the style of the element.
   *
   * Вычисляет все свойства для стиля элемента.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    const state = this.i('state')

    // A minimum other than 1 is a scale too, although the image is not zoomed by the user there
    if (state.get() === 1) {
      return {}
    }

    const { x, y } = state.offset.value

    return {
      [this.naming.getStyle('scale')]: String(state.get()),
      [this.naming.getStyle('x')]: `${x}px`,
      [this.naming.getStyle('y')]: `${y}px`
    }
  }
}
