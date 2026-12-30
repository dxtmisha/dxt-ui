import { type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { MapOverlayRegistration } from './MapOverlayRegistration'

import type { MapOverlayPropsBasic } from './props'
import type {
  MapOverlayComponents,
  MapOverlayEmits,
  MapOverlayExpose,
  MapOverlaySlots
} from './types'

/**
 * MapOverlay dependency constructors type.
 *
 * Тип конструкторов зависимостей MapOverlay.
 */
export type MapOverlayConstructors = {
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** Overlay lifecycle registration constructor / Конструктор жизненного цикла регистрации слоя */
  registration: typeof MapOverlayRegistration
}

/**
 * Declarative map geometric overlay constructor (`MapOverlay`).
 * Registers and updates a polyline, polygon, or circle in the ancestor `Map` context.
 *
 * Декларативный конструктор геометрического слоя карты (`MapOverlay`).
 * Регистрирует и обновляет полилинию, многоугольник или круг в контексте родительского `Map`.
 */
export class MapOverlay extends DesignLogicAbstract<
  HTMLElement,
  MapOverlayComponents,
  MapOverlayEmits,
  MapOverlaySlots,
  MapOverlayPropsBasic,
  MapOverlayConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapOverlayConstructors> = {
    context: {
      item: MapContextInclude,
      parameters: () => [
        () => ({})
      ]
    },
    registration: {
      item: MapOverlayRegistration,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for MapOverlay.
   *
   * Конструктор для MapOverlay.
   * @param props component properties / свойства компонента
   * @param element element ref / ссылка на элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapOverlayPropsBasic>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapOverlayComponents, MapOverlayPropsBasic>,
    slots?: MapOverlaySlots,
    emits?: ConstrEmit<MapOverlayEmits>,
    constructors?: Partial<MapOverlayConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    this.i('context')
    this.i('registration')
  }

  /**
   * Public exposed imperative API.
   *
   * Публичный экспортируемый императивный API.
   * @returns exposed API / экспортируемый API
   */
  get expose(): MapOverlayExpose {
    return {
      getId: () => this.i('registration').getId()
    }
  }
}
