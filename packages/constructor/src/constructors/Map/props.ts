import type { ConstrBind } from '@dxtmisha/functional'
import type {
  MapControlsOptions,
  MapProviderName,
  MapTheme,
  MapViewAny
} from '@dxtmisha/maps'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type {
  MapCircleItem,
  MapControlDirection,
  MapControlPosition,
  MapControlsMode,
  MapGeolocationContract,
  MapMarkerItem,
  MapPolygonItem,
  MapPolylineItem
} from '../../types/mapTypes'
import type {
  ModelPropsCenter,
  ModelPropsMapType,
  ModelPropsZoom
} from '../../types/modelTypes'
import type {
  TextLoadingPropsInclude,
  TextMapEmptyPropsInclude,
  TextMapErrorPropsInclude,
  TextMapPropsInclude,
  TextRetryPropsInclude
} from '../../types/textTypes'
import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { MapControlGeolocationPropsBasic, MapControlGeolocationPropsInclude } from '../MapControlGeolocation'
import type { MapControlMapTypePropsBasic, MapControlMapTypePropsInclude } from '../MapControlMapType'
import type { MapControlsPropsBasic, MapControlsPropsInclude } from '../MapControls'
import type { MapControlScalePropsBasic, MapControlScalePropsInclude } from '../MapControlScale'
import type { MapControlSearchPropsBasic, MapControlSearchPropsInclude } from '../MapControlSearch'
import type { MapControlZoomPropsBasic, MapControlZoomPropsInclude } from '../MapControlZoom'
import type { ProgressPropsBasic, ProgressPropsInclude } from '../Progress'
import type { SkeletonPropsInclude } from '../Skeleton'

/** Map design token properties / Свойства дизайн-токенов Map */
type MapPropsToken = {
  // :type [!] System label / Системная метка
  aspectRatio?: 'wide' | 'standard' | 'square' | 'auto'
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the master Map component.
 *
 * Базовые свойства главного компонента Map.
 */
export type MapPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic,
  MapControls extends MapControlsPropsBasic = MapControlsPropsBasic,
  MapControlZoom extends MapControlZoomPropsBasic = MapControlZoomPropsBasic,
  MapControlGeolocation extends MapControlGeolocationPropsBasic = MapControlGeolocationPropsBasic,
  MapControlMapType extends MapControlMapTypePropsBasic = MapControlMapTypePropsBasic,
  MapControlScale extends MapControlScalePropsBasic = MapControlScalePropsBasic,
  MapControlSearch extends MapControlSearchPropsBasic = MapControlSearchPropsBasic
> = AriaLabelPropsInclude
  & ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & ButtonPropsInclude<Button>
  & ProgressPropsInclude<Progress>
  & MapControlsPropsInclude<MapControls>
  & MapControlZoomPropsInclude<MapControlZoom>
  & MapControlGeolocationPropsInclude<MapControlGeolocation>
  & MapControlMapTypePropsInclude<MapControlMapType>
  & MapControlScalePropsInclude<MapControlScale>
  & MapControlSearchPropsInclude<MapControlSearch>
  & ModelPropsCenter
  & ModelPropsZoom
  & ModelPropsMapType
  & TextMapPropsInclude
  & TextMapEmptyPropsInclude
  & TextMapErrorPropsInclude
  & TextLoadingPropsInclude
  & TextRetryPropsInclude
  & {
    // Provider & Engine Connection
    /** Explicit map view instance bypassing `useMapView` / Явный экземпляр карты в обход `useMapView` */
    mapView?: MapViewAny
    /** Explicit geolocation service instance / Явный экземпляр сервиса геолокации */
    geolocation?: MapGeolocationContract
    /** Map provider name override / Переопределение имени провайдера карт */
    provider?: MapProviderName
    /** ISO country code override used for MapConfig provider resolution / Код страны для выбора провайдера в MapConfig */
    providerCountryCode?: string
    /** Optional Google Maps Map ID override / Необязательное переопределение Google Maps Map ID */
    mapId?: string

    // Viewport & Appearance
    /** Minimum allowed zoom level / Минимально допустимый уровень масштаба */
    minZoom?: number
    /** Maximum allowed zoom level / Максимально допустимый уровень масштаба */
    maxZoom?: number
    /** Map visual color theme / Визуальная цветовая тема карты */
    theme?: MapTheme
    /** Custom provider map style URL or identifier / Пользовательский стиль карты провайдера */
    mapStyle?: string
    /** Whether user pan and zoom interactions are enabled / Разрешено ли перемещение и масштабирование пользователем */
    interactive?: boolean
    /** Whether to create the main marker at center / Создавать ли основную метку в центре */
    showMainMarker?: boolean
    /** Whether clicking moves the main marker / Перемещает ли клик основную метку */
    moveMarkerOnClick?: boolean

    // Controls Configuration
    /** Controls mode ('custom' disables provider native controls; 'native' keeps provider controls) / Режим элементов управления ('custom' или 'native') */
    controlsMode?: MapControlsMode
    /** Native provider controls override / Явное переопределение нативных контролов провайдера */
    nativeControls?: MapControlsOptions
    /** Whether to auto-render built-in custom MapControls toolbar / Автоматически отображать пользовательскую панель MapControls */
    showControls?: boolean
    /** Position of auto-rendered MapControls / Позиция автоматической панели MapControls */
    controlsPosition?: MapControlPosition
    /** Layout direction of auto-rendered MapControls / Направление автоматической панели MapControls */
    controlsDirection?: MapControlDirection
    /** Show zoom buttons inside auto-rendered controls / Показывать кнопки масштаба в автоматической панели */
    showZoom?: boolean
    /** Show geolocation button inside auto-rendered controls / Показывать кнопку геолокации в автоматической панели */
    showGeolocation?: boolean
    /** Show map type switcher inside auto-rendered controls / Показывать переключатель слоёв в автоматической панели */
    showMapType?: boolean
    /** Show geodesic scale bar / Показывать линейку масштаба */
    showScale?: boolean
    /** Position of auto-rendered scale bar / Позиция автоматической линейки масштаба */
    scalePosition?: MapControlPosition
    /** Show place search input control on the map / Показывать поле поиска мест на карте */
    showSearch?: boolean
    /** Position of auto-rendered place search input / Позиция автоматического поля поиска мест */
    searchPosition?: MapControlPosition
    /** Placeholder override for auto-rendered place search input / Плейсхолдер автоматического поля поиска мест */
    searchPlaceholder?: string
    /** Show fullscreen button inside auto-rendered controls / Показывать кнопку полноэкранного режима */
    showFullscreen?: boolean
    /** Show fit-all-markers button inside auto-rendered controls / Показывать кнопку показа всех меток */
    showFitMarkers?: boolean

    // Declarative Data Layers
    /** Declarative markers list / Декларативный список меток */
    markers?: readonly MapMarkerItem[]
    /** Declarative polylines list / Декларативный список полилиний */
    polylines?: readonly MapPolylineItem[]
    /** Declarative polygons list / Декларативный список многоугольников */
    polygons?: readonly MapPolygonItem[]
    /** Declarative circles list / Декларативный список кругов */
    circles?: readonly MapCircleItem[]

    // Status & Accessibility
    /** Disabled state / Отключённое состояние */
    disabled?: boolean
    /** Force error state externally / Принудительное состояние ошибки */
    error?: boolean
    /** Custom error message / Пользовательский текст ошибки */
    errorMessage?: string
    /** Icon displayed in error state / Иконка состояния ошибки */
    iconError?: IconValue
    /** Icon displayed in empty state / Иконка пустого состояния */
    iconEmpty?: IconValue
    /** Additional icon props type anchor / Тип свойств иконки */
    iconAttrs?: ConstrBind<Icon>
    /** Tab index for keyboard focus / Порядок табуляции для фокуса */
    tabindex?: number
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapProps = MapPropsBasic & MapPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMap = {
  zoom: 12,
  minZoom: 0,
  maxZoom: 20,
  mapType: 'roadmap',
  interactive: true,
  controlsMode: 'custom',
  showControls: true,
  controlsPosition: 'topEnd',
  controlsDirection: 'vertical',
  showZoom: true,
  showGeolocation: false,
  showMapType: false,
  showScale: false,
  scalePosition: 'bottomStart',
  showSearch: false,
  searchPosition: 'topStart',
  showFullscreen: false,
  showFitMarkers: false,
  iconError: 'error_outline',
  iconEmpty: 'map',
  ...{
    // :default [!] System label / Системная метка
    aspectRatio: 'wide'
    // :default [!] System label / Системная метка
  }
}
