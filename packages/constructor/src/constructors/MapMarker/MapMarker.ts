import { type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import type { MapCoordinates } from '@dxtmisha/maps'

import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { MapMarkerRegistration } from './MapMarkerRegistration'

import type { MapMarkerPropsBasic } from './props'
import type {
  MapMarkerComponents,
  MapMarkerEmits,
  MapMarkerExpose,
  MapMarkerSlots
} from './types'

/**
 * MapMarker dependency constructors type.
 *
 * Тип конструкторов зависимостей MapMarker.
 */
export type MapMarkerConstructors = {
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** Coordinates v-model synchronization constructor / Конструктор синхронизации v-model координат */
  model: typeof ModelInclude<MapCoordinates | undefined>
  /** Marker lifecycle registration constructor / Конструктор жизненного цикла регистрации метки */
  registration: typeof MapMarkerRegistration
}

/**
 * Declarative map marker constructor (`MapMarker`).
 * Registers and reactively updates a marker in the ancestor `Map` context.
 *
 * Декларативный конструктор метки карты (`MapMarker`).
 * Регистрирует и реактивно обновляет метку в контексте родительского `Map`.
 */
export class MapMarker extends DesignLogicAbstract<
  HTMLElement,
  MapMarkerComponents,
  MapMarkerEmits,
  MapMarkerSlots,
  MapMarkerPropsBasic,
  MapMarkerConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapMarkerConstructors> = {
    context: {
      item: MapContextInclude,
      parameters: () => [
        () => ({})
      ]
    },
    model: {
      item: ModelInclude<MapCoordinates | undefined>,
      parameters: () => [
        'coordinates',
        this.emits
      ]
    },
    registration: {
      item: MapMarkerRegistration,
      parameters: () => [
        this.props,
        () => this.i('context'),
        () => this.i('model'),
        this.emits
      ]
    }
  }

  /**
   * Constructor for MapMarker.
   *
   * Конструктор для MapMarker.
   * @param props component properties / свойства компонента
   * @param element element ref / ссылка на элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapMarkerPropsBasic>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapMarkerComponents, MapMarkerPropsBasic>,
    slots?: MapMarkerSlots,
    emits?: ConstrEmit<MapMarkerEmits>,
    constructors?: Partial<MapMarkerConstructors>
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
  get expose(): MapMarkerExpose {
    return {
      getId: () => this.i('registration').getId()
    }
  }
}
