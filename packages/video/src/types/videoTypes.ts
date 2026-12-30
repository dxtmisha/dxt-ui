import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import type { VideoAbstract } from '../classes/Video/VideoAbstract'

/** Playback lifecycle status / Статус жизненного цикла воспроизведения */
export type VideoStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'playing'
  | 'paused'
  | 'buffering'
  | 'ended'
  | 'error'

/** Built-in video provider identifiers / Идентификаторы встроенных видеопровайдеров */
export type VideoBuiltinProviderName =
  | 'direct'
  | 'youtube'
  | 'vimeo'
  | 'dailymotion'
  | 'twitch'
  | 'wistia'
  | 'tiktok'
  | 'bunny-stream'
  | 'cloudflare-stream'
  | 'vk'
  | 'rutube'
  | 'kinescope'
  | 'ok'
  | 'dzen'
  | 'bilibili'
  | 'youku'
  | 'tencent'
  | 'douyin'
  | 'iqiyi'
  | 'facebook'
  | 'loom'

/** Video provider identifier (built-in or custom) / Идентификатор видеопровайдера (встроенный или пользовательский) */
export type VideoProviderName = VideoBuiltinProviderName | (string & {})

/** Geographic region covered by a provider / Географический регион популярности провайдера */
export type VideoRegion =
  | 'global'
  | 'america'
  | 'europe'
  | 'russia'
  | 'china'
  | 'vietnam'

/** Video media kind / Тип видеоконтента */
export type VideoMediaType = 'video' | 'live' | 'clip' | 'short' | 'direct'

/** Supported player capability keys / Ключи поддерживаемых возможностей управления */
export type VideoCapabilityKey =
  | 'control'
  | 'play'
  | 'pause'
  | 'stop'
  | 'seek'
  | 'volume'
  | 'mute'
  | 'playbackRate'
  | 'loop'
  | 'fullscreen'
  | 'pictureInPicture'
  | 'hideControls'

/** Player control capabilities / Возможности программного управления плеером */
export interface VideoCapabilities {
  /** Whether programmatic player control API is available / Доступен ли программный API управления */
  readonly control: boolean
  /** Whether play() is supported / Поддерживается ли play() */
  readonly play: boolean
  /** Whether pause() is supported / Поддерживается ли pause() */
  readonly pause: boolean
  /** Whether stop() is supported / Поддерживается ли stop() */
  readonly stop: boolean
  /** Whether seek() is supported / Поддерживается ли seek() */
  readonly seek: boolean
  /** Whether setVolume() is supported / Поддерживается ли setVolume() */
  readonly volume: boolean
  /** Whether mute()/unmute()/setMuted() is supported / Поддерживается ли управление звуком */
  readonly mute: boolean
  /** Whether setPlaybackRate() is supported / Поддерживается ли изменение скорости */
  readonly playbackRate: boolean
  /** Whether setLoop() is supported / Поддерживается ли повтор */
  readonly loop: boolean
  /** Whether fullscreen control is supported / Поддерживается ли полноэкранный режим */
  readonly fullscreen: boolean
  /** Whether Picture-in-Picture control is supported / Поддерживается ли режим Picture-in-Picture */
  readonly pictureInPicture: boolean
  /** Whether native player controls can be hidden for custom UI overlays / Можно ли скрыть стандартную панель управления плеера для собственной панели */
  readonly hideControls: boolean
}

/** Readonly snapshot of playback state / Снимок состояния воспроизведения (только чтение) */
export interface VideoStateSnapshot {
  /** Current lifecycle status / Текущий статус */
  readonly status: VideoStatus
  /** Whether the player is initialized and ready / Готов ли плеер */
  readonly ready: boolean
  /** Current playback time in seconds / Текущая позиция в секундах */
  readonly currentTime: number
  /** Total media duration in seconds / Общая длительность в секундах */
  readonly duration: number
  /** Buffered end position in seconds / Позиция буферизации в секундах */
  readonly buffered: number
  /** Normalized volume in [0, 1] / Нормализованная громкость в [0, 1] */
  readonly volume: number
  /** Whether audio is muted / Отключён ли звук */
  readonly muted: boolean
  /** Playback speed multiplier / Скорость воспроизведения */
  readonly playbackRate: number
  /** Whether looping is enabled / Включён ли повтор */
  readonly loop: boolean
  /** Whether fullscreen mode is active / Активен ли полноэкранный режим */
  readonly fullscreen: boolean
  /** Last playback error, if any / Последняя ошибка воспроизведения, если есть */
  readonly error?: unknown
}

/** Parsed metadata extracted from a video source URL / Разобранные метаданные из URL видео */
export interface VideoParsedSource {
  /** Provider identifier / Идентификатор провайдера */
  readonly provider: VideoProviderName
  /** Primary video identifier / Основной идентификатор видео */
  readonly videoId: string
  /** Original normalized source URL / Исходный нормализованный URL */
  readonly sourceUrl: string
  /** Access hash token (e.g. Vimeo, VK) / Хэш доступа (например, Vimeo, VK) */
  readonly hash?: string
  /** Owner identifier (e.g. VK oid) / Идентификатор владельца (например, VK oid) */
  readonly ownerId?: string
  /** Channel slug (e.g. Twitch) / Идентификатор канала (например, Twitch) */
  readonly channel?: string
  /** Clip slug (e.g. Twitch) / Идентификатор клипа (например, Twitch) */
  readonly clip?: string
  /** Library identifier (e.g. Bunny Stream) / Идентификатор библиотеки (например, Bunny Stream) */
  readonly libraryId?: string
  /** Customer subdomain code (e.g. Cloudflare Stream) / Код клиента (например, Cloudflare Stream) */
  readonly customerCode?: string
  /** Playlist identifier (e.g. YouTube) / Идентификатор плейлиста (например, YouTube) */
  readonly playlistId?: string
  /** Part/page number (e.g. Bilibili) / Номер части/серии (например, Bilibili) */
  readonly page?: number
  /** Content chunk identifier (e.g. Bilibili cid) / Идентификатор фрагмента (например, Bilibili cid) */
  readonly contentId?: string
  /** Television asset identifier (e.g. iQIYI tvId) / Идентификатор tvId (например, iQIYI) */
  readonly tvId?: string
  /** Player configuration identifier (e.g. Dailymotion) / Идентификатор конфигурации плеера (например, Dailymotion) */
  readonly playerId?: string
  /** Parsed start offset in seconds / Начальная позиция в секундах */
  readonly startTime?: number
  /** Detected media kind / Определённый тип контента */
  readonly mediaType?: VideoMediaType
  /** Extra provider-specific string metadata / Дополнительные строковые метаданные провайдера */
  readonly metadata?: Readonly<Record<string, string>>
}

/** Options controlling embed HTML and iframe/video attributes / Опции генерации HTML-кода вставки */
export interface VideoEmbedOptions {
  /** Element width attribute / Ширина элемента */
  width?: number | string
  /** Element height attribute / Высота элемента */
  height?: number | string
  /** Accessible title attribute / Атрибут title для доступности */
  title?: string
  /** CSS class name / CSS-класс */
  className?: string
  /** Inline style string / Строка инлайн-стилей */
  style?: string
  /** Iframe allow permissions list / Атрибут allow для iframe */
  allow?: string
  /** Allow fullscreen mode / Разрешить полноэкранный режим */
  allowFullscreen?: boolean
  /** Native iframe loading mode / Режим ленивой загрузки iframe */
  loading?: 'lazy' | 'eager'
  /** Referrer policy attribute / Политика referrer */
  referrerPolicy?: string
  /** Iframe sandbox attribute / Атрибут sandbox для iframe */
  sandbox?: string
  /** Additional safe HTML attributes / Дополнительные безопасные HTML-атрибуты */
  attributes?: Record<string, string | number | boolean | undefined>
}

/** Complete embed descriptor returned for fallback or SSR insertion / Полный дескриптор вставки для резервного вывода или SSR */
export interface VideoEmbedDescriptor {
  /** HTML element tag name / Имя HTML-тега */
  readonly tag: 'iframe' | 'video'
  /** Resolved embed or media URL / Итоговый URL вставки или медиафайла */
  readonly url: string
  /** Resolved HTML attributes / Итоговые HTML-атрибуты */
  readonly attributes: Readonly<Record<string, string | boolean | undefined>>
  /** Safe serialized HTML markup / Безопасная HTML-разметка */
  readonly html: string
}

/** YouTube-specific configuration / Специфичные опции YouTube */
export interface VideoYouTubeOptions {
  /** Use youtube-nocookie.com privacy-enhanced domain / Использовать домен youtube-nocookie.com */
  noCookie?: boolean
  /** Show related videos from same channel only / Показывать похожие видео только с того же канала */
  related?: boolean
  /** Minimal branding flag / Флаг modestbranding */
  modestBranding?: boolean
  /** Host origin parameter for IFrame API / Параметр origin для IFrame API */
  origin?: string
  /** Playlist identifier override / Переопределение идентификатора плейлиста */
  playlist?: string
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Vimeo-specific configuration / Специфичные опции Vimeo */
export interface VideoVimeoOptions {
  /** Do Not Track privacy flag / Флаг Do Not Track */
  dnt?: boolean
  /** Accent hex color without # / Акцентный цвет без # */
  color?: string
  /** Show video title / Показывать заголовок */
  title?: boolean
  /** Show author byline / Показывать автора */
  byline?: boolean
  /** Show author portrait / Показывать аватар */
  portrait?: boolean
  /** Background silent loop mode / Фоновый режим без интерфейса */
  background?: boolean
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Dailymotion-specific configuration / Специфичные опции Dailymotion */
export interface VideoDailymotionOptions {
  /** Dailymotion Studio Player ID enabling Web SDK control / Player ID из Dailymotion Studio для включения Web SDK */
  playerId?: string
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Twitch-specific configuration / Специфичные опции Twitch */
export interface VideoTwitchOptions {
  /** Allowed parent hostnames for Twitch embed / Разрешённые родительские домены для Twitch */
  parent?: string[]
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** VK Video-specific configuration / Специфичные опции VK Видео */
export interface VideoVkOptions {
  /** Maximum quality hint (1..4) / Предпочитаемое качество (1..4) */
  hd?: number
  /** Access hash token / Хэш доступа */
  hash?: string
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Rutube-specific configuration / Специфичные опции Rutube */
export interface VideoRutubeOptions {
  /** Private video token (p parameter) / Токен приватного видео (параметр p) */
  privateToken?: string
  /** End stop time in seconds / Время остановки в секундах */
  stopTime?: number
  /** Accent hex color without # / Цвет оформления без # */
  skinColor?: string
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Bilibili-specific configuration / Специфичные опции Bilibili */
export interface VideoBilibiliOptions {
  /** Enable or disable danmaku comments / Включение/выключение комментариев danmaku */
  danmaku?: boolean
  /** Request high quality stream / Запросить высокое качество */
  highQuality?: boolean
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Douyin-specific configuration / Специфичные опции Douyin */
export interface VideoDouyinOptions {
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** iQIYI-specific configuration / Специфичные опции iQIYI */
export interface VideoIqiyiOptions {
  /** Optional access token / Опциональный токен доступа */
  accessToken?: string
  /** Optional television asset ID / Опциональный tvId */
  tvId?: string
  /** International player flag / Флаг международного плеера */
  international?: boolean
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Facebook Video-specific configuration / Специфичные опции Facebook Video */
export interface VideoFacebookOptions {
  /** Include post text around the video / Показывать текст поста */
  showText?: boolean
  /** Optional Meta App ID / Опциональный идентификатор приложения Meta */
  appId?: string
  /** Additional URL query parameters / Дополнительные query-параметры */
  query?: Record<string, string | number | boolean | undefined>
}

/** Direct HTML5 video configuration / Специфичные опции прямого HTML5-видео */
export interface VideoDirectOptions {
  /** MIME type hint for source / Подсказка MIME-типа */
  mimeType?: string
  /** CORS crossorigin attribute / Атрибут crossorigin */
  crossOrigin?: 'anonymous' | 'use-credentials'
  /** Disable Picture-in-Picture / Отключить Picture-in-Picture */
  disablePictureInPicture?: boolean
  /** Disable remote playback / Отключить удалённое воспроизведение */
  disableRemotePlayback?: boolean
  /** Controls list tokens / Токены controlslist */
  controlsList?: string
}

/** Aggregated provider-specific options / Агрегированные опции для конкретных провайдеров */
export interface VideoProviderSpecificOptions {
  /** YouTube options / Опции YouTube */
  youTube?: VideoYouTubeOptions
  /** Vimeo options / Опции Vimeo */
  vimeo?: VideoVimeoOptions
  /** Dailymotion options / Опции Dailymotion */
  dailymotion?: VideoDailymotionOptions
  /** Twitch options / Опции Twitch */
  twitch?: VideoTwitchOptions
  /** VK Video options / Опции VK Видео */
  vk?: VideoVkOptions
  /** Rutube options / Опции Rutube */
  rutube?: VideoRutubeOptions
  /** Bilibili options / Опции Bilibili */
  bilibili?: VideoBilibiliOptions
  /** Douyin options / Опции Douyin */
  douyin?: VideoDouyinOptions
  /** iQIYI options / Опции iQIYI */
  iqiyi?: VideoIqiyiOptions
  /** Facebook Video options / Опции Facebook Video */
  facebook?: VideoFacebookOptions
  /** Direct HTML5 options / Опции прямого HTML5-видео */
  direct?: VideoDirectOptions
}

/** General options for initializing any video controller / Общие опции инициализации контроллера видео */
export interface VideoOptions {
  /** Explicit provider identifier overriding URL auto-detection / Явный идентификатор провайдера вместо автоопределения */
  provider?: VideoProviderName
  /** Start playback automatically when ready / Запускать воспроизведение автоматически */
  autoplay?: boolean
  /** Start muted / Запускать без звука */
  muted?: boolean
  /** Loop playback / Повторять воспроизведение */
  loop?: boolean
  /** Show native player controls / Показывать стандартные элементы управления */
  controls?: boolean
  /** Play inline on mobile browsers / Воспроизводить встроенно на мобильных устройствах */
  playsInline?: boolean
  /** Initial volume in [0, 1] / Начальная громкость в [0, 1] */
  volume?: number
  /** Initial playback rate multiplier / Начальная скорость воспроизведения */
  playbackRate?: number
  /** Start playback offset in seconds / Начальное время в секундах */
  startTime?: number
  /** Optional end time in seconds / Опциональное время окончания в секундах */
  endTime?: number
  /** Preload hint for direct HTML5 video / Режим предзагрузки для прямого видео */
  preload?: 'none' | 'metadata' | 'auto'
  /** Poster image URL for direct HTML5 video / URL обложки для прямого видео */
  poster?: string
  /** Preferred player UI language code / Код языка интерфейса плеера */
  language?: string
  /** Embed markup and attribute options / Опции генерации кода вставки */
  embed?: VideoEmbedOptions
  /** Provider-specific configuration blocks / Опции конкретных провайдеров */
  providerOptions?: VideoProviderSpecificOptions
  /** Polling interval in milliseconds for APIs without native timeupdate events / Интервал опроса времени в мс */
  timeUpdateIntervalMs?: number
}

/** Map of typed player events and payloads / Карта типизированных событий плеера */
export interface VideoEventMap {
  /** Fired when player is ready / Событие готовности плеера */
  ready: { readonly state: VideoStateSnapshot }
  /** Fired when playback starts / Событие начала воспроизведения */
  play: { readonly currentTime: number }
  /** Fired when playback pauses / Событие паузы */
  pause: { readonly currentTime: number }
  /** Fired when playback stops and resets / Событие остановки */
  stop: { readonly currentTime: number }
  /** Fired when playback finishes / Событие завершения */
  ended: { readonly currentTime: number }
  /** Fired when buffering state changes / Событие буферизации */
  buffering: { readonly active: boolean }
  /** Fired on playback progress updates / Событие обновления текущего времени */
  timeupdate: { readonly currentTime: number, readonly duration: number, readonly buffered: number }
  /** Fired when total duration changes / Событие изменения длительности */
  durationchange: { readonly duration: number }
  /** Fired when volume changes / Событие изменения громкости */
  volumechange: { readonly volume: number, readonly muted: boolean }
  /** Fired when mute state changes / Событие изменения беззвучного режима */
  mutechange: { readonly muted: boolean }
  /** Fired when playback rate changes / Событие изменения скорости */
  ratechange: { readonly playbackRate: number }
  /** Fired after seeking completes / Событие завершения перемотки */
  seeked: { readonly currentTime: number }
  /** Fired on lifecycle status change / Событие изменения статуса */
  statechange: { readonly status: VideoStatus, readonly previousStatus: VideoStatus }
  /** Fired when fullscreen mode changes / Событие изменения полноэкранного режима */
  fullscreenchange: { readonly fullscreen: boolean }
  /** Fired when an error occurs / Событие ошибки */
  error: { readonly error: unknown, readonly code: string }
  /** Fired when controller is destroyed / Событие уничтожения контроллера */
  destroy: undefined
}

/** Supported event name union / Имя поддерживаемого события */
export type VideoEventName = keyof VideoEventMap

/** Typed event listener callback / Типизированный обработчик события */
export type VideoEventListener<TName extends VideoEventName = VideoEventName> = (
  payload: VideoEventMap[TName]
) => void

/** Constructor signature for concrete video provider classes / Сигнатура конструктора класса видеопровайдера */
export interface VideoProviderConstructor {
  new (
    source: string,
    element?: HTMLElement,
    options?: VideoOptions,
    errorCenter?: ErrorCenterInstance
  ): VideoAbstract
  /** Checks whether the class supports the given source URL / Проверяет, поддерживается ли указанный URL */
  canHandleUrl(source: string): boolean
  /** Parses the source URL into provider metadata / Разбирает URL в метаданные провайдера */
  parseUrl(source: string): VideoParsedSource | undefined
}

/** Registry entry describing a video provider / Запись реестра видеопровайдера */
export interface VideoProviderRegistration {
  /** Unique canonical provider name / Уникальное каноническое имя провайдера */
  readonly name: VideoProviderName
  /** Regions where this provider is popular / Регионы популярности провайдера */
  readonly regions: readonly VideoRegion[]
  /** Detection priority (higher wins) / Приоритет автоопределения (выше — раньше) */
  readonly priority: number
  /** Checks whether provider handles the given URL / Проверяет поддержку URL */
  readonly canHandle: (source: string) => boolean
  /** Parses URL into structured metadata / Разбирает URL в структурированные метаданные */
  readonly parse: (source: string) => VideoParsedSource | undefined
  /** Instantiates the provider controller / Создаёт экземпляр контроллера провайдера */
  readonly create: (
    source: string,
    element?: HTMLElement,
    options?: VideoOptions,
    errorCenter?: ErrorCenterInstance
  ) => VideoAbstract
}

/** Dictionary of provider registrations keyed by name / Словарь регистраций провайдеров */
export type VideoProviderMap = Record<string, VideoProviderRegistration>

/** Result of automatic provider detection / Результат автоопределения провайдера */
export interface VideoProviderMatch {
  /** Matched provider identifier / Найденный идентификатор провайдера */
  readonly name: VideoProviderName
  /** Matched registration descriptor / Найденная запись реестра */
  readonly registration: VideoProviderRegistration
  /** Parsed source metadata / Разобранные метаданные источника */
  readonly parsed: VideoParsedSource
}
