import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type {
  YandexMapInstance,
  YandexMarkerInstance,
  YandexMapsSdk
} from '../../types/yandexMapsTypes'

/**
 * Marker implementation for Yandex Maps JS API v3.
 *
 * Реализация метки для Yandex Maps JS API v3.
 */
export class YandexMapMarker extends MapMarkerAbstract<YandexMapInstance, YandexMarkerInstance> {
  /** Root DOM element mounted inside `YMapMarker` / Корневой DOM-элемент метки */
  private container?: HTMLElement

  /** Popup element shown on click / Элемент всплывающего окна */
  private popupElement?: HTMLElement

  /** Click listener cleanup / Ссылка на обработчик клика */
  private clickHandler?: () => void

  /**
   * Constructor
   * @param sdk Yandex Maps v3 SDK / SDK Yandex Maps v3
   * @param id marker identifier / идентификатор метки
   * @param map Yandex map instance / экземпляр карты Yandex
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly sdk: YandexMapsSdk,
    id: string,
    map: YandexMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ) {
    super(id, map, position, options)
  }

  /** Updates draggable state on the Yandex marker / Обновляет перетаскиваемость метки */
  protected updateDraggable(marker: YandexMarkerInstance, draggable: boolean): void {
    marker.update({ draggable })
  }

  /** Moves the Yandex marker / Перемещает метку Yandex */
  protected updateMarker(marker: YandexMarkerInstance, position: MapCoordinates): void {
    marker.update({ coordinates: [position.longitude, position.latitude] })
  }

  /** Creates a `YMapMarker` with safe DOM content and popup / Создаёт метку `YMapMarker` */
  protected async createMarker(
    map: YandexMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<YandexMarkerInstance | undefined> {
    const container = document.createElement('div')
    container.style.position = 'relative'
    container.style.transform = 'translate(-50%, -100%)'
    container.style.cursor = 'pointer'

    if (options.title) {
      container.title = options.title
      container.setAttribute('aria-label', options.title)
    }

    if (options.zIndex !== undefined) {
      container.style.zIndex = String(options.zIndex)
    }

    if (options.icon && isSafeMapUrl(options.icon.url)) {
      const image = document.createElement('img')
      image.src = options.icon.url
      image.alt = options.title ?? ''
      image.width = options.icon.width ?? 32
      image.height = options.icon.height ?? 32
      image.style.display = 'block'
      container.appendChild(image)
    } else {
      const pin = document.createElement('div')
      pin.textContent = options.label ?? ''
      pin.style.minWidth = '24px'
      pin.style.height = '24px'
      pin.style.padding = options.label ? '0 8px' : '0'
      pin.style.borderRadius = '999px'
      pin.style.display = 'inline-flex'
      pin.style.alignItems = 'center'
      pin.style.justifyContent = 'center'
      pin.style.fontSize = '12px'
      pin.style.fontWeight = '600'
      pin.style.color = '#ffffff'
      pin.style.backgroundColor = options.color ?? '#dc2626'
      pin.style.border = '2px solid #ffffff'
      pin.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.25)'
      container.appendChild(pin)
    }

    if (options.description) {
      const popup = document.createElement('div')
      popup.textContent = options.description
      popup.style.position = 'absolute'
      popup.style.bottom = '100%'
      popup.style.left = '50%'
      popup.style.transform = 'translate(-50%, -6px)'
      popup.style.padding = '6px 10px'
      popup.style.borderRadius = '6px'
      popup.style.backgroundColor = '#ffffff'
      popup.style.color = '#111827'
      popup.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.18)'
      popup.style.whiteSpace = 'nowrap'
      popup.style.display = 'none'
      container.appendChild(popup)
      this.popupElement = popup
    }

    this.clickHandler = (): void => {
      if (this.popupElement) {
        const isHidden = this.popupElement.style.display === 'none'
        this.popupElement.style.display = isHidden ? 'block' : 'none'
      }

      this.emitClick()
    }
    container.addEventListener('click', this.clickHandler)
    this.container = container

    const marker = new this.sdk.YMapMarker(
      {
        coordinates: [position.longitude, position.latitude],
        draggable: Boolean(options.draggable),
        onDragEnd: (coordinates: readonly [number, number]): void => {
          this.emitDragEnd({ latitude: coordinates[1], longitude: coordinates[0] })
        }
      },
      container
    )

    map.addChild(marker)
    return marker
  }

  /** Removes the marker and listeners from the map / Удаляет метку и слушатели */
  protected destroyMarker(marker: YandexMarkerInstance): void {
    if (this.container && this.clickHandler) {
      this.container.removeEventListener('click', this.clickHandler)
    }

    this.clickHandler = undefined
    this.popupElement = undefined
    this.container = undefined
    this.map.removeChild(marker)
  }

  /** Closes the marker popup / Закрывает всплывающее окно */
  protected hideMarkerPopup(): void {
    if (this.popupElement) {
      this.popupElement.style.display = 'none'
    }
  }

  /** Opens the marker popup / Открывает всплывающее окно */
  protected showMarkerPopup(): void {
    if (this.popupElement) {
      this.popupElement.style.display = 'block'
    }
  }
}
