import { type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  ErrorCenter
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { TextInclude } from '../../classes/TextInclude'
import { MapControlGeolocationInclude } from '../MapControlGeolocation'
import { MapControlMapTypeInclude } from '../MapControlMapType'
import { MapControlScaleInclude } from '../MapControlScale'
import { MapControlZoomInclude } from '../MapControlZoom'

import type { AriaList } from '../../types/ariaTypes'
import type { MapControlsPropsBasic } from './props'
import type {
  MapControlsComponents,
  MapControlsEmits,
  MapControlsSlots
} from './types'

/**
 * MapControls dependency constructors type.
 *
 * Тип конструкторов зависимостей MapControls.
 */
export type MapControlsConstructors = {
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** Geolocation control include constructor / Конструктор контрола геолокации */
  mapControlGeolocation: typeof MapControlGeolocationInclude
  /** Map layer switcher include constructor / Конструктор контрола переключения типа карты */
  mapControlMapType: typeof MapControlMapTypeInclude
  /** Scale bar control include constructor / Конструктор контрола линейки масштаба */
  mapControlScale: typeof MapControlScaleInclude
  /** Zoom control include constructor / Конструктор контрола масштабирования */
  mapControlZoom: typeof MapControlZoomInclude
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Positioned toolbar container for custom map controls (`MapControls`).
 * Supports both slot-based composition of individual `MapControl*` / custom widgets
 * and declarative `showZoom` / `showGeolocation` / `showMapType` / `showScale` / `showFullscreen` / `showFitMarkers` toggles.
 *
 * Позиционируемый контейнер панели пользовательских контролов карты (`MapControls`).
 * Поддерживает как слотовую композицию отдельных `MapControl*` и кастомных виджетов,
 * так и декларативное включение через флаги `showZoom` / `showGeolocation` / `showMapType` / `showScale` / `showFullscreen` / `showFitMarkers`.
 */
export class MapControls extends DesignLogicAbstract<
  HTMLDivElement,
  MapControlsComponents,
  MapControlsEmits,
  MapControlsSlots,
  MapControlsPropsBasic,
  MapControlsConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapControlsConstructors> = {
    context: {
      item: MapContextInclude,
      parameters: () => [
        () => this.props
      ]
    },
    mapControlGeolocation: {
      item: MapControlGeolocationInclude,
      canCreate: () => this.isGeolocationShown() && Boolean(this.components?.is('mapControlGeolocation')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ disabled: this.isDisabled() })
      ]
    },
    mapControlMapType: {
      item: MapControlMapTypeInclude,
      canCreate: () => this.isMapTypeShown() && Boolean(this.components?.is('mapControlMapType')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ disabled: this.isDisabled() })
      ]
    },
    mapControlScale: {
      item: MapControlScaleInclude,
      canCreate: () => this.isScaleShown() && Boolean(this.components?.is('mapControlScale')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    mapControlZoom: {
      item: MapControlZoomInclude,
      canCreate: () => this.isZoomShown() && Boolean(this.components?.is('mapControlZoom')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          disabled: this.isDisabled(),
          direction: 'horizontal'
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
   * Constructor for MapControls.
   * Eagerly resolves `MapContextInclude` synchronously during setup so `inject` binds to ancestor `Map`.
   *
   * Конструктор для MapControls.
   * Синхронно инициализирует `MapContextInclude` во время setup для привязки `inject` к родительскому `Map`.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapControlsPropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapControlsComponents, MapControlsPropsBasic>,
    slots?: MapControlsSlots,
    emits?: ConstrEmit<MapControlsEmits>,
    constructors?: Partial<MapControlsConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    this.i('context')
  }

  /**
   * ARIA attributes for the map controls toolbar.
   *
   * ARIA-атрибуты для панели инструментов карты.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('toolbar'),
      ...AriaStaticInclude.label(this.i('text').mapControls),
      ...AriaStaticInclude.orientation(this.props.direction ?? 'vertical'),
      ...AriaStaticInclude.disabled(this.isDisabled())
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Bindings for the built-in fit-all-markers action button.
   *
   * Привязки для встроенной кнопки подгонки всех меток.
   * @returns button bindings / привязки кнопки
   */
  get fitMarkersButtonBinds(): ConstrBind {
    return {
      ...AriaStaticInclude.label(this.i('text').mapFitMarkers),
      type: 'button',
      icon: this.props.iconFitMarkers,
      disabled: this.isFitMarkersDisabled(),
      onClick: this.onFitMarkers
    }
  }

  /**
   * Bindings for the built-in fullscreen toggle button.
   *
   * Привязки для встроенной кнопки полноэкранного режима.
   * @returns button bindings / привязки кнопки
   */
  get fullscreenButtonBinds(): ConstrBind {
    const isFullscreen = this.isFullscreen()
    const text = this.i('text')

    return {
      ...AriaStaticInclude.label(isFullscreen ? text.mapFullscreenExit : text.mapFullscreen),
      ...AriaStaticInclude.pressed(isFullscreen),
      type: 'button',
      icon: isFullscreen
        ? (this.props.iconFullscreenExit ?? this.props.iconFullscreen)
        : this.props.iconFullscreen,
      selected: isFullscreen,
      disabled: this.isDisabled(),
      onClick: this.onToggleFullscreen
    }
  }

  /**
   * Checks whether controls are disabled.
   *
   * Проверяет, отключены ли контролы.
   * @returns true if disabled / true, если отключены
   */
  isDisabled(): boolean {
    return this.i('context').isDisabled()
  }

  /**
   * Checks whether the built-in fit-all-markers action is disabled.
   *
   * Проверяет, отключено ли встроенное действие подгонки всех меток.
   * @returns true if fit-markers is disabled / true, если кнопка показа меток отключена
   */
  isFitMarkersDisabled(): boolean {
    const context = this.i('context')

    return this.isDisabled() || (context.hasContext() && !context.hasMarkers())
  }

  /**
   * Checks whether ancestor Map is in fullscreen mode.
   *
   * Проверяет, находится ли родительская карта в полноэкранном режиме.
   * @returns true if fullscreen / true, если полноэкранный режим активен
   */
  isFullscreen(): boolean {
    return this.i('context').isFullscreen()
  }

  /**
   * Checks whether auto-rendered geolocation control is enabled by props.
   *
   * Проверяет, включён ли автоматический рендер контрола геолокации через свойства.
   * @returns true if geolocation control should be shown / true, если контрол геолокации должен отображаться
   */
  isGeolocationShown(): boolean {
    return Boolean(this.props.showGeolocation)
  }

  /**
   * Checks whether auto-rendered map type switcher control is enabled by props.
   *
   * Проверяет, включён ли автоматический рендер переключателя типа карты через свойства.
   * @returns true if map type control should be shown / true, если переключатель типа карты должен отображаться
   */
  isMapTypeShown(): boolean {
    return Boolean(this.props.showMapType)
  }

  /**
   * Checks whether auto-rendered scale bar control is enabled by props.
   *
   * Проверяет, включён ли автоматический рендер линейки масштаба через свойства.
   * @returns true if scale control should be shown / true, если линейка масштаба должна отображаться
   */
  isScaleShown(): boolean {
    return Boolean(this.props.showScale)
  }

  /**
   * Checks whether auto-rendered zoom control is enabled by props.
   *
   * Проверяет, включён ли автоматический рендер контрола масштабирования через свойства.
   * @returns true if zoom control should be shown / true, если контрол масштабирования должен отображаться
   */
  isZoomShown(): boolean {
    return this.props.showZoom !== false
  }

  /**
   * Click handler fitting map bounds to all markers.
   *
   * Обработчик клика для подгонки карты под все метки.
   */
  readonly onFitMarkers = (): void => {
    if (this.isFitMarkersDisabled()) {
      return
    }

    this.i('context').fitMarkers()
    this.emits?.('fitMarkers')
  }

  /**
   * Click handler toggling fullscreen mode on parent map.
   *
   * Обработчик клика для переключения полноэкранного режима родительской карты.
   */
  readonly onToggleFullscreen = (): void => {
    if (this.isDisabled()) {
      return
    }

    const nextState = !this.isFullscreen()
    void this.i('context').toggleFullscreen().catch((error) => {
      ErrorCenter.on({
        group: 'maps',
        code: 'mapFullscreen',
        details: error
      })
    })
    this.emits?.('fullscreenToggle', nextState)
  }
}
