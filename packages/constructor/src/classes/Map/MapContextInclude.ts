import { getCurrentInstance, getCurrentScope, inject, onScopeDispose } from 'vue'
import type {
  MapBounds,
  MapCoordinates,
  MapGeolocationOptions,
  MapPadding,
  MapProviderName,
  MapType,
  MapViewAny,
  MapZoom
} from '@dxtmisha/maps'

import {
  MAP_CONTEXT_KEY,
  type MapContext,
  type MapGeolocationEvent,
  type MapMarkerItem,
  type MapOverlayItem
} from '../../types/mapTypes'

/**
 * Props override contract accepted by MapContextInclude /
 * Контракт переопределений свойств, принимаемых MapContextInclude
 */
export type MapContextProps = {
  /** Disabled state override / Переопределение отключённого состояния */
  disabled?: boolean
  /** Explicit zoom override / Явное переопределение масштаба */
  zoom?: number
  /** Explicit minimum zoom override / Явное переопределение минимального масштаба */
  minZoom?: number
  /** Explicit maximum zoom override / Явное переопределение максимального масштаба */
  maxZoom?: number
  /** Explicit map layer type override / Явное переопределение типа базового слоя */
  mapType?: MapType
  /** Explicit latitude override / Явное переопределение широты */
  latitude?: number
  /** Explicit provider override / Явное переопределение провайдера */
  provider?: MapProviderName
  /** Explicit provider country code override / Явное переопределение кода страны для выбора провайдера */
  providerCountryCode?: string
}

/**
 * Options accepted by MapContextInclude /
 * Параметры, принимаемые MapContextInclude
 */
export type MapContextOptions = {
  /** Optional injected context override for unit testing / Необязательный внешний контекст для юнит-тестов */
  contextOverride?: MapContext
}

/**
 * Unified resolver that reads map parameters with strict precedence:
 * explicit prop (`!== undefined`) > injected parent `MapContext` > sensible default.
 * Also manages automatic disposal of slot-registered markers and overlays.
 *
 * Единый резолвер параметров карты со строгим приоритетом:
 * явный проп (`!== undefined`) > инжектированный родительский `MapContext` > значение по умолчанию.
 * Также управляет автоматической очисткой зарегистрированных меток и слоёв.
 */
export class MapContextInclude {
  /** Injected ancestor map context (when rendered inside Map) / Инжектированный родительский контекст карты (внутри Map) */
  protected readonly injected?: MapContext

  /** Captured Vue effect scope for automatic cleanup / Сохранённая область эффектов Vue для автоматической очистки */
  protected readonly scope = getCurrentScope()

  /** Registered marker identifier for automatic cleanup / Идентификатор зарегистрированной метки для автоматической очистки */
  protected registeredMarkerId?: string

  /** Registered overlay identifier for automatic cleanup / Идентификатор зарегистрированного слоя для автоматической очистки */
  protected registeredOverlayId?: string

  /** Whether onScopeDispose cleanup has already been registered / Зарегистрирована ли очистка onScopeDispose */
  private hasScopeDispose: boolean = false

  /**
   * Constructor for MapContextInclude.
   * Captures ancestor Map context synchronously during Vue setup via `inject`.
   *
   * Конструктор для MapContextInclude.
   * Синхронно захватывает контекст родительского Map во время Vue setup через `inject`.
   * @param props component properties getter / геттер свойств компонента
   * @param options optional test context override / необязательное переопределение контекста для тестов
   */
  constructor(
    protected readonly props: () => Readonly<MapContextProps>,
    protected readonly options: MapContextOptions = {}
  ) {
    if (options.contextOverride) {
      this.injected = options.contextOverride
    } else if (getCurrentInstance()) {
      this.injected = inject<MapContext | undefined>(MAP_CONTEXT_KEY, undefined)
    }
  }

  /**
   * Checks whether the parent map is disabled or explicitly disabled by prop.
   *
   * Проверяет, отключена ли родительская карта или задан явный проп `disabled`.
   * @returns true if disabled / true, если отключено
   */
  isDisabled(): boolean {
    return this.props().disabled ?? this.injected?.isDisabled() ?? false
  }

  /**
   * Checks whether the parent map is in fullscreen mode.
   *
   * Проверяет, находится ли родительская карта в полноэкранном режиме.
   * @returns true if fullscreen / true, если полноэкранный режим активен
   */
  isFullscreen(): boolean {
    return this.injected?.isFullscreen() ?? false
  }

  /**
   * Checks whether user geolocation is currently running on the parent map.
   *
   * Проверяет, выполняется ли определение геолокации на родительской карте.
   * @returns true if locating / true, если выполняется определение геолокации
   */
  isLocating(): boolean {
    return this.injected?.isLocating() ?? false
  }

  /**
   * Checks whether the parent map instance is ready.
   *
   * Проверяет, готов ли экземпляр родительской карты.
   * @returns true if ready / true, если готова
   */
  isReady(): boolean {
    return this.injected?.isReady() ?? false
  }

  /**
   * Checks whether an ancestor Map context is available.
   *
   * Проверяет, доступен ли родительский контекст Map.
   * @returns true if rendered inside Map / true, если компонент находится внутри Map
   */
  hasContext(): boolean {
    return this.injected !== undefined
  }

  /**
   * Checks whether the parent map currently has markers.
   *
   * Проверяет, есть ли метки на родительской карте.
   * @returns true if markers exist / true, если метки есть
   */
  hasMarkers(): boolean {
    return this.injected?.hasMarkers() ?? false
  }

  /**
   * Returns current visible map bounds.
   *
   * Возвращает текущие видимые границы карты.
   * @returns bounds or undefined / границы или undefined
   */
  getBounds(): MapBounds | undefined {
    return this.injected?.getBounds()
  }

  /**
   * Returns current map center coordinates.
   *
   * Возвращает текущие координаты центра карты.
   * @returns center coordinates or undefined / координаты центра или undefined
   */
  getCenter(): MapCoordinates | undefined {
    return this.injected?.getCenter()
  }

  /**
   * Returns resolved latitude in degrees for geodesic calculations.
   *
   * Возвращает широту в градусах для геодезических расчётов.
   * @returns latitude in degrees / широта в градусах
   */
  getLatitude(): number {
    const explicitLatitude = this.props().latitude

    if (explicitLatitude !== undefined && Number.isFinite(explicitLatitude)) {
      return explicitLatitude
    }

    return this.injected?.getCenter()?.latitude ?? 0
  }

  /**
   * Returns resolved base map layer type.
   *
   * Возвращает определённый тип базового слоя карты.
   * @returns map layer type / тип базового слоя карты
   */
  getMapType(): MapType {
    return this.props().mapType ?? this.injected?.getMapType() ?? 'roadmap'
  }

  /**
   * Returns active underlying map view instance from context.
   *
   * Возвращает активный экземпляр карты из контекста.
   * @returns map view instance or undefined / экземпляр карты или undefined
   */
  getMapView(): MapViewAny | undefined {
    return this.injected?.getMapView()
  }

  /**
   * Returns resolved minimum zoom level.
   *
   * Возвращает определённый минимальный уровень масштаба.
   * @returns minimum zoom level / минимальный масштаб
   */
  getMinZoom(): number {
    const explicitMinZoom = this.props().minZoom

    if (explicitMinZoom !== undefined && Number.isFinite(explicitMinZoom)) {
      return explicitMinZoom
    }

    return this.injected?.getMinZoom() ?? 0
  }

  /**
   * Returns resolved maximum zoom level.
   *
   * Возвращает определённый максимальный уровень масштаба.
   * @returns maximum zoom level / максимальный масштаб
   */
  getMaxZoom(): number {
    const explicitMaxZoom = this.props().maxZoom

    if (explicitMaxZoom !== undefined && Number.isFinite(explicitMaxZoom)) {
      return explicitMaxZoom
    }

    return this.injected?.getMaxZoom() ?? 20
  }

  /**
   * Returns resolved map provider name.
   *
   * Возвращает определённое имя провайдера карт.
   * @returns provider name or undefined / имя провайдера или undefined
   */
  getProvider(): MapProviderName | undefined {
    return this.props().provider ?? this.injected?.getProvider()
  }

  /**
   * Returns resolved provider country code.
   *
   * Возвращает определённый код страны для выбора провайдера.
   * @returns country code or undefined / код страны или undefined
   */
  getProviderCountryCode(): string | undefined {
    return this.props().providerCountryCode ?? this.injected?.getProviderCountryCode()
  }

  /**
   * Returns resolved numeric zoom level.
   *
   * Возвращает определённый числовой уровень масштаба.
   * @returns numeric zoom level / числовой уровень масштаба
   */
  getZoom(): number {
    const explicitZoom = this.props().zoom

    if (explicitZoom !== undefined && Number.isFinite(explicitZoom)) {
      return explicitZoom
    }

    return this.injected?.getZoom() ?? 12
  }

  /**
   * Sets map center coordinates via parent context.
   *
   * Устанавливает координаты центра карты через родительский контекст.
   * @param center target center coordinates / целевые координаты центра
   */
  setCenter(center: MapCoordinates): void {
    this.injected?.setCenter(center)
  }

  /**
   * Sets base map layer type via parent context.
   *
   * Устанавливает тип базового слоя карты через родительский контекст.
   * @param mapType target layer type / целевой тип слоя
   */
  setMapType(mapType: MapType): void {
    this.injected?.setMapType(mapType)
  }

  /**
   * Sets zoom level via parent context.
   *
   * Устанавливает масштаб карты через родительский контекст.
   * @param zoom target zoom level / целевой масштаб
   */
  setZoom(zoom: MapZoom): void {
    this.injected?.setZoom(zoom)
  }

  /**
   * Fits viewport to bounds or coordinates via parent context.
   *
   * Подстраивает область просмотра под границы или точки через родительский контекст.
   * @param target bounds or coordinate list / границы или список координат
   * @param padding optional viewport padding / необязательный отступ
   */
  fitBounds(target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number): void {
    this.injected?.fitBounds(target, padding)
  }

  /**
   * Fits viewport to all markers via parent context.
   *
   * Подстраивает область просмотра под все метки через родительский контекст.
   * @param padding optional viewport padding / необязательный отступ
   */
  fitMarkers(padding?: MapPadding | number): void {
    this.injected?.fitMarkers(padding)
  }

  /**
   * Smoothly flies map camera via parent context.
   *
   * Плавно переносит камеру через родительский контекст.
   * @param center target coordinates / целевые координаты
   * @param zoom optional zoom level / необязательный масштаб
   */
  flyTo(center: MapCoordinates, zoom?: MapZoom): void {
    this.injected?.flyTo(center, zoom)
  }

  /**
   * Locates current user position via parent context.
   *
   * Определяет текущее местоположение пользователя через родительский контекст.
   * @param options geolocation options / параметры геолокации
   * @param resolvePlace whether to reverse geocode coordinates / выполнять ли обратное геокодирование
   * @param moveMap whether to center map on result / перемещать ли карту к результату
   * @param zoom optional zoom level / необязательный масштаб
   * @returns geolocation event payload or undefined / данные события геолокации или undefined
   */
  async locateUser(
    options?: MapGeolocationOptions,
    resolvePlace?: boolean,
    moveMap?: boolean,
    zoom?: MapZoom
  ): Promise<MapGeolocationEvent | undefined> {
    if (!this.injected) {
      return undefined
    }

    return this.injected.locateUser(options, resolvePlace, moveMap, zoom)
  }

  /**
   * Smoothly pans map via parent context.
   *
   * Плавно смещает карту через родительский контекст.
   * @param center target coordinates / целевые координаты
   */
  panTo(center: MapCoordinates): void {
    this.injected?.panTo(center)
  }

  /**
   * Registers or updates a slot-composed marker in ancestor Map context with automatic scope cleanup.
   *
   * Регистрирует или обновляет вложенную метку в родительском контексте Map с автоматической очисткой области видимости.
   * @param id marker identifier / идентификатор метки
   * @param marker marker definition / описание метки
   */
  registerMarker(id: string, marker: MapMarkerItem): void {
    if (!this.injected) {
      return
    }

    if (this.registeredMarkerId !== undefined && this.registeredMarkerId !== id) {
      this.injected.unregisterMarker(this.registeredMarkerId)
    }

    this.registeredMarkerId = id
    this.injected.registerMarker(id, marker)
    this.ensureScopeDispose()
  }

  /**
   * Registers or updates a slot-composed overlay in ancestor Map context with automatic scope cleanup.
   *
   * Регистрирует или обновляет вложенный слой в родительском контексте Map с автоматической очисткой области видимости.
   * @param overlay overlay definition / описание слоя
   */
  registerOverlay(overlay: MapOverlayItem): void {
    if (!this.injected) {
      return
    }

    if (this.registeredOverlayId !== undefined && this.registeredOverlayId !== overlay.id) {
      this.injected.unregisterOverlay(this.registeredOverlayId)
    }

    this.registeredOverlayId = overlay.id
    this.injected.registerOverlay(overlay)
    this.ensureScopeDispose()
  }

  /**
   * Toggles fullscreen mode via parent context.
   *
   * Переключает полноэкранный режим через родительский контекст.
   */
  async toggleFullscreen(): Promise<void> {
    if (this.injected) {
      await this.injected.toggleFullscreen()
    }
  }

  /**
   * Unregisters the currently registered marker from ancestor Map context.
   *
   * Удаляет регистрацию текущей метки из родительского контекста Map.
   */
  unregisterMarker(): void {
    if (this.injected && this.registeredMarkerId !== undefined) {
      this.injected.unregisterMarker(this.registeredMarkerId)
      this.registeredMarkerId = undefined
    }
  }

  /**
   * Unregisters the currently registered overlay from ancestor Map context.
   *
   * Удаляет регистрацию текущего слоя из родительского контекста Map.
   */
  unregisterOverlay(): void {
    if (this.injected && this.registeredOverlayId !== undefined) {
      this.injected.unregisterOverlay(this.registeredOverlayId)
      this.registeredOverlayId = undefined
    }
  }

  /**
   * Increases zoom level via parent context.
   *
   * Увеличивает масштаб карты через родительский контекст.
   * @param step zoom increment step / шаг увеличения масштаба
   */
  zoomIn(step?: number): void {
    this.injected?.zoomIn(step)
  }

  /**
   * Decreases zoom level via parent context.
   *
   * Уменьшает масштаб карты через родительский контекст.
   * @param step zoom decrement step / шаг уменьшения масштаба
   */
  zoomOut(step?: number): void {
    this.injected?.zoomOut(step)
  }

  /**
   * Registers automatic marker/overlay unregistration on current or captured Vue effect scope disposal.
   *
   * Регистрирует автоматическую отмену регистрации метки/слоя при завершении текущей или сохранённой области видимости Vue.
   */
  protected ensureScopeDispose(): void {
    if (!this.hasScopeDispose) {
      const targetScope = getCurrentScope() ?? this.scope

      if (targetScope?.active) {
        this.hasScopeDispose = true
        targetScope.run(() => {
          onScopeDispose(() => {
            this.unregisterMarker()
            this.unregisterOverlay()
          })
        })
      }
    }
  }
}
