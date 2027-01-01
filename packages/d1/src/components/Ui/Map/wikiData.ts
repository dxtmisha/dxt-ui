import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'aspectRatio', type: 'string', option: ['wide', 'standard', 'square', 'auto'] },
  { name: 'bordered', type: 'boolean' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'center', type: 'MapCoordinates' },
  { name: 'circles', type: 'readonly MapCircleItem[]' },
  { name: 'clientOnly', type: 'boolean' },
  { name: 'controlsDirection', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'controlsMode', type: 'string', option: ['custom', 'native'] },
  { name: 'controlsPosition', type: 'string', option: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'] },
  { name: 'disabled', type: 'boolean' },
  { name: 'elevated', type: 'boolean' },
  { name: 'error', type: 'boolean' },
  { name: 'errorMessage', type: 'string' },
  { name: 'geolocation', type: 'MapGeolocationContract' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconEmpty', type: 'IconValue' },
  { name: 'iconError', type: 'IconValue' },
  { name: 'interactive', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'loading', type: 'boolean | ConstrBind<ProgressProps>' },
  { name: 'mapControlGeolocationAttrs', type: 'ConstrBind<MapControlGeolocationProps>' },
  { name: 'mapControlMapTypeAttrs', type: 'ConstrBind<MapControlMapTypeProps>' },
  { name: 'mapControlsAttrs', type: 'ConstrBind<MapControlsProps>' },
  { name: 'mapControlScaleAttrs', type: 'ConstrBind<MapControlScaleProps>' },
  { name: 'mapControlSearchAttrs', type: 'ConstrBind<MapControlSearchProps>' },
  { name: 'mapControlZoomAttrs', type: 'ConstrBind<MapControlZoomProps>' },
  { name: 'mapId', type: 'string' },
  { name: 'mapStyle', type: 'string' },
  { name: 'mapType', type: 'string', option: ['roadmap', 'satellite', 'hybrid', 'terrain'] },
  { name: 'mapView', type: 'MapViewAny' },
  { name: 'markers', type: 'readonly MapMarkerItem[]' },
  { name: 'maxZoom', type: 'number' },
  { name: 'minZoom', type: 'number' },
  { name: 'modelCenter', type: 'MapCoordinates' },
  { name: 'modelMapType', type: 'string', option: ['roadmap', 'satellite', 'hybrid', 'terrain'] },
  { name: 'modelZoom', type: 'string', option: ['world', 'continent', 'country', 'region', 'city', 'district', 'street', 'building'] },
  { name: 'moveMarkerOnClick', type: 'boolean' },
  { name: 'nativeControls', type: 'MapControlsOptions' },
  { name: 'onUpdate:center', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'onUpdate:mapType', type: 'ModelUpdateHandler<MapType>' },
  { name: 'onUpdate:modelCenter', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'onUpdate:modelMapType', type: 'ModelUpdateHandler<MapType>' },
  { name: 'onUpdate:modelZoom', type: 'ModelUpdateHandler<MapZoom>' },
  { name: 'onUpdate:zoom', type: 'ModelUpdateHandler<MapZoom>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'polygons', type: 'readonly MapPolygonItem[]' },
  { name: 'polylines', type: 'readonly MapPolylineItem[]' },
  { name: 'provider', type: 'string', option: ['google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap', 'google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap'] },
  { name: 'providerCountryCode', type: 'string' },
  { name: 'rounded', type: 'string', option: ['none', 'sm', 'md', 'lg', 'xl'] },
  { name: 'scalePosition', type: 'string', option: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'] },
  { name: 'searchPlaceholder', type: 'string' },
  { name: 'searchPosition', type: 'string', option: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'] },
  { name: 'showControls', type: 'boolean' },
  { name: 'showFitMarkers', type: 'boolean' },
  { name: 'showFullscreen', type: 'boolean' },
  { name: 'showGeolocation', type: 'boolean' },
  { name: 'showMainMarker', type: 'boolean' },
  { name: 'showMapType', type: 'boolean' },
  { name: 'showScale', type: 'boolean' },
  { name: 'showSearch', type: 'boolean' },
  { name: 'showZoom', type: 'boolean' },
  { name: 'tabindex', type: 'number' },
  { name: 'textLoading', type: 'TextValue' },
  { name: 'textMap', type: 'TextValue' },
  { name: 'textMapEmpty', type: 'TextValue' },
  { name: 'textMapError', type: 'TextValue' },
  { name: 'textRetry', type: 'TextValue' },
  { name: 'theme', type: 'string', option: ['light', 'dark'] },
  { name: 'zoom', type: 'string', option: ['world', 'continent', 'country', 'region', 'city', 'district', 'street', 'building'] }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'bottomEnd', description: `Bottom-end corner custom controls slot / Слот пользовательских контролов в нижнем конечном углу`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'bottomStart', description: `Bottom-start corner custom controls slot / Слот пользовательских контролов в нижнем начальном углу`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'controls', description: `Full custom controls layer replacing built-in auto controls / Полностью пользовательский слой элементов управления`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'default', description: `Default slot for declarative MapMarker, MapOverlay, MapControls, and custom overlays / Основной слот для MapMarker, MapOverlay, MapControls и пользовательского содержимого`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'empty', description: `Custom empty state slot / Пользовательский слот пустого состояния`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'error', description: `Custom error state slot / Пользовательский слот ошибки`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'loading', description: `Custom loading state slot / Пользовательский слот загрузки`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'overlay', description: `Persistent overlay slot rendered above the canvas / Постоянный оверлей поверх карты`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'topEnd', description: `Top-end corner custom controls slot / Слот пользовательских контролов в верхнем конечном углу`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] },
  { name: 'topStart', description: `Top-start corner custom controls slot / Слот пользовательских контролов в верхнем начальном углу`, properties: [{ name: 'props', type: '(MapSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Emitted when user clicks on the map / Событие клика по карте`, properties: [{ name: 'event', type: 'MapClickEvent' }] },
  { name: 'error', description: `Emitted on map initialization or geolocation error / Событие ошибки карты или геолокации`, properties: [{ name: 'event', type: 'MapErrorEvent' }] },
  { name: 'fullscreenChange', description: `Emitted when fullscreen state changes / Событие изменения полноэкранного режима`, properties: [{ name: 'fullscreen', type: 'boolean' }] },
  { name: 'locate', description: `Emitted when geolocation succeeds / Событие определения геолокации`, properties: [{ name: 'event', type: 'MapGeolocationEvent' }] },
  { name: 'mapTypeChange', description: `Emitted when base map layer type changes / Событие изменения типа базового слоя`, properties: [{ name: 'mapType', type: 'MapType' }] },
  { name: 'markerClick', description: `Emitted when any marker is clicked / Событие клика по метке`, properties: [{ name: 'event', type: 'MapMarkerEvent' }] },
  { name: 'markerDragEnd', description: `Emitted when any draggable marker drag ends / Событие завершения перетаскивания метки`, properties: [{ name: 'event', type: 'MapMarkerEvent' }] },
  { name: 'moveEnd', description: `Emitted when map viewport movement completes / Событие завершения перемещения области просмотра`, properties: [{ name: 'state', type: 'MapViewportState' }] },
  { name: 'ready', description: `Emitted when map finishes initial rendering / Событие готовности карты`, properties: [{ name: 'mapView', type: 'MapViewAny' }] },
  { name: 'searchSelect', description: `Emitted when a place is selected in the built-in MapControlSearch / Событие выбора места во встроенном поиске по карте`, properties: [{ name: 'event', type: 'InputPlaceSelectEvent' }] },
  { name: 'update:center', description: `Update center event/ Событие обновления центра`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] },
  { name: 'update:mapType', description: `Update map type event/ Событие обновления типа карты`, properties: [{ name: 'value', type: 'MapType' }] },
  { name: 'update:modelCenter', description: `Update model center event/ Событие обновления центра модели`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] },
  { name: 'update:modelMapType', description: `Update model map type event/ Событие обновления типа карты модели`, properties: [{ name: 'value', type: 'MapType' }] },
  { name: 'update:modelZoom', description: `Update model zoom event/ Событие обновления масштаба модели`, properties: [{ name: 'value', type: 'MapZoom' }] },
  { name: 'update:zoom', description: `Update zoom event/ Событие обновления масштаба`, properties: [{ name: 'value', type: 'MapZoom' }] },
  { name: 'zoomChange', description: `Emitted when zoom level changes / Событие изменения масштаба`, properties: [{ name: 'zoom', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const MapWikiData: WikiDataItem = {
  component: 'Map',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
