import { type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { TextInclude } from '../../classes/TextInclude'
import { MapControlGeolocationAction } from './MapControlGeolocationAction'

import type { MapControlGeolocationPropsBasic } from './props'
import type {
  MapControlGeolocationComponents,
  MapControlGeolocationEmits,
  MapControlGeolocationExpose,
  MapControlGeolocationSlots
} from './types'

/**
 * MapControlGeolocation dependency constructors type.
 *
 * Тип конструкторов зависимостей MapControlGeolocation.
 */
export type MapControlGeolocationConstructors = {
  /** Geolocation action controller constructor / Конструктор контроллера геолокации */
  action: typeof MapControlGeolocationAction
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Logic orchestrator for the custom map geolocation control (`MapControlGeolocation`).
 *
 * Оркестратор логики пользовательской кнопки геолокации на карте (`MapControlGeolocation`).
 */
export class MapControlGeolocation extends DesignLogicAbstract<
  HTMLDivElement,
  MapControlGeolocationComponents,
  MapControlGeolocationEmits,
  MapControlGeolocationSlots,
  MapControlGeolocationPropsBasic,
  MapControlGeolocationConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapControlGeolocationConstructors> = {
    action: {
      item: MapControlGeolocationAction,
      parameters: () => [
        this.props,
        () => this.i('context'),
        this.emits
      ]
    },
    context: {
      item: MapContextInclude,
      parameters: () => [
        () => ({
          disabled: this.props.disabled,
          provider: this.props.provider,
          providerCountryCode: this.props.providerCountryCode
        })
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    }
  }

  /**
   * Constructor for MapControlGeolocation.
   *
   * Конструктор для MapControlGeolocation.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapControlGeolocationPropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapControlGeolocationComponents, MapControlGeolocationPropsBasic>,
    slots?: MapControlGeolocationSlots,
    emits?: ConstrEmit<MapControlGeolocationEmits>,
    constructors?: Partial<MapControlGeolocationConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    this.i('context')
  }

  /**
   * Bindings for the locate-me button.
   *
   * Привязки для кнопки определения местоположения.
   * @returns button bindings / привязки кнопки
   */
  get buttonBinds(): ConstrBind {
    const loading = this.isLoading()

    return {
      ...AriaStaticInclude.label(this.i('text').mapGeolocation),
      ...(loading ? AriaStaticInclude.busy(true) : {}),
      type: 'button',
      icon: this.props.iconGeolocation,
      loading,
      disabled: this.isDisabled() || loading,
      onClick: this.onLocate
    }
  }

  /**
   * Public exposed imperative API.
   *
   * Публичный экспортируемый императивный API.
   * @returns exposed API / экспортируемый API
   */
  get expose(): MapControlGeolocationExpose {
    const action = this.i('action')

    return {
      loading: action.loading,
      locate: () => action.locate()
    }
  }

  /**
   * Checks whether control is disabled.
   *
   * Проверяет, отключён ли контрол.
   * @returns true if disabled / true, если отключён
   */
  isDisabled(): boolean {
    return this.i('context').isDisabled()
  }

  /**
   * Checks whether geolocation lookup is currently active.
   *
   * Проверяет, выполняется ли сейчас определение геолокации.
   * @returns true if loading / true, если выполняется загрузка
   */
  isLoading(): boolean {
    return this.i('action').isLoading()
  }

  /**
   * Click handler initiating geolocation lookup.
   *
   * Обработчик клика для запуска определения местоположения.
   */
  readonly onLocate = (): void => {
    void this.i('action').locate()
  }
}
