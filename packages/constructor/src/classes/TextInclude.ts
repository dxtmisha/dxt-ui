import type { ShallowRef } from 'vue'
import {
  executeFunction,
  executeFunctionRef,
  GeoIntl,
  hasKey,
  type RefOrNormalOrFunction,
  ServerStorage,
  toCamelCase
} from '@dxtmisha/functional'

import { TextIncludeInstance } from './TextIncludeInstance'

import type {
  TextAllPropsInclude,
  TextIndex,
  TextList,
  TextValue
} from '../types/textTypes'

/**
 * TextInclude class for managing text-related properties.
 *
 * Класс TextInclude для управления свойствами, связанными с текстом.
 */
export class TextInclude {
  /** Global list of texts for all components / Глобальный список текстов для всех компонентов */
  static get list(): ShallowRef<TextList> {
    return this.getObject().list
  }

  /**
   * Returns a request-isolated instance of TextIncludeInstance.
   *
   * Возвращает изолированный в рамках запроса экземпляр TextIncludeInstance.
   * @returns TextIncludeInstance instance / экземпляр TextIncludeInstance
   */
  static getObject(): TextIncludeInstance {
    return ServerStorage.get('__ui:text-include-instance__', () => new TextIncludeInstance())
  }

  /**
   * Initialize global texts.
   *
   * Инициализация глобальных текстов.
   * @param texts List of texts / Список текстов
   */
  static initText(texts?: Readonly<Partial<TextList>>): void {
    this.getObject().initText(texts)
  }

  /**
   * Returns the `constructorItems` entry that lazily creates TextInclude.
   *
   * Возвращает запись `constructorItems` для ленивого создания TextInclude.
   * @param props component properties / свойства компонента
   * @returns dependency description / описание зависимости
   */
  static getConstrItem(
    props: Readonly<TextAllPropsInclude>
  ): {
    item: typeof TextInclude
    parameters: () => ConstructorParameters<typeof TextInclude>
  } {
    return {
      item: TextInclude,
      parameters: () => [props]
    }
  }

  /** Cached text getter functions / Кэшированные функции-геттеры для текстов */
  readonly texts: Record<string, () => (string | undefined)> = {}

  /**
   * Constructor for initializing TextInclude properties.
   *
   * Конструктор для инициализации свойств TextInclude.
   * @param props component properties, ref, or getter / свойства компонента, ref или геттер
   */
  constructor(
    protected readonly props?: RefOrNormalOrFunction<Readonly<TextAllPropsInclude> | undefined>
  ) {
  }

  /** Actions text / Текст действий */
  get actions(): string | undefined {
    return this.get('textActions')
  }

  /** Add reaction text / Текст добавления реакции */
  get addReaction(): string | undefined {
    return this.get('textAddReaction')
  }

  /** Add to cart text / Текст добавления в корзину */
  get addToCart(): string | undefined {
    return this.get('textAddToCart')
  }

  /** All day text / Текст "весь день" */
  get allDay(): string | undefined {
    return this.get('textAllDay')
  }

  /** AM text / Текст AM */
  get am(): string | undefined {
    return this.get('textAm')
  }

  /** Attach file text / Текст прикрепления файла */
  get attachFile(): string | undefined {
    return this.get('textAttachFile')
  }

  /** Breadcrumb navigation text / Текст навигации хлебных крошек */
  get breadcrumb(): string | undefined {
    return this.get('textBreadcrumb')
  }

  /** Calendar text / Текст календаря */
  get calendar(): string | undefined {
    return this.get('textCalendar')
  }

  /** Cancel text / Текст отмены */
  get cancel(): string | undefined {
    return this.get('textCancel')
  }

  /** Carousel text / Текст карусели */
  get carousel(): string | undefined {
    return this.get('textCarousel')
  }

  /** Change text / Текст изменения */
  get change(): string | undefined {
    return this.get('textChange')
  }

  /** Character limit exceeded text / Текст о превышении лимита символов */
  get characterLimit(): string | undefined {
    return this.get('textCharacterLimit')
  }

  /** Remaining characters text / Текст об оставшихся символах */
  get characterRemaining(): string | undefined {
    return this.get('textCharacterRemaining')
  }

  /** Plural forms of the word for characters / Формы множественного числа слова «символ» */
  get characterWords(): string | undefined {
    return this.get('textCharacterWords')
  }

  /** Accessible chart name / Доступное имя графика */
  get chart(): string | undefined {
    return this.get('textChart')
  }

  /** Accessible chart legend name / Доступное имя легенды графика */
  get chartLegend(): string | undefined {
    return this.get('textChartLegend')
  }

  /** Accessible chat region name / Доступное имя области чата */
  get chat(): string | undefined {
    return this.get('textChat')
  }

  /** Empty conversation list text / Текст пустого списка диалогов */
  get chatEmpty(): string | undefined {
    return this.get('textChatEmpty')
  }

  /** Chat input placeholder and label / Плейсхолдер и подпись поля ввода чата */
  get chatInput(): string | undefined {
    return this.get('textChatInput')
  }

  /** Scroll to latest messages text / Текст прокрутки к последним сообщениям */
  get chatScrollBottom(): string | undefined {
    return this.get('textChatScrollBottom')
  }

  /** AI thinking status text / Текст состояния размышления ИИ */
  get chatThinking(): string | undefined {
    return this.get('textChatThinking')
  }

  /** Typing status text / Текст состояния набора сообщения */
  get chatTyping(): string | undefined {
    return this.get('textChatTyping')
  }

  /** Clock text / Текст часов */
  get clock(): string | undefined {
    return this.get('textClock')
  }

  /** Close text / Текст закрытия */
  get close(): string | undefined {
    return this.get('textClose')
  }

  /** Code sample text / Текст блока кода */
  get codeSample(): string | undefined {
    return this.get('textCodeSample')
  }

  /** Empty comment list text / Текст пустого списка комментариев */
  get commentEmpty(): string | undefined {
    return this.get('textCommentEmpty')
  }

  /** Completed status text / Текст завершённого состояния */
  get completed(): string | undefined {
    return this.get('textCompleted')
  }

  /** Confirm action text / Текст действия подтверждения */
  get confirm(): string | undefined {
    return this.get('textConfirm')
  }

  /** Copied to the clipboard text / Текст о копировании в буфер обмена */
  get copiedClipboard(): string | undefined {
    return this.get('textCopiedClipboard')
  }

  /** Copy text / Текст копирования */
  get copy(): string | undefined {
    return this.get('textCopy')
  }

  /** Copy link text / Текст копирования ссылки */
  get copyLink(): string | undefined {
    return this.get('textCopyLink')
  }

  /** Crop text / Текст кадрирования */
  get crop(): string | undefined {
    return this.get('textCrop')
  }

  /** Day text / Текст "день" */
  get day(): string | undefined {
    return this.get('textDay')
  }

  /** Text for decreasing value / Текст для уменьшения значения */
  get decrement(): string | undefined {
    return this.get('textDecrement')
  }

  /** Delete text / Текст удаления */
  get delete(): string | undefined {
    return this.get('textDelete')
  }

  /** Delete confirmation text / Текст подтверждения удаления */
  get deleteConfirm(): string | undefined {
    return this.get('textDeleteConfirm')
  }

  /** Dislike action text / Текст отрицательной оценки */
  get dislike(): string | undefined {
    return this.get('textDislike')
  }

  /** Download text / Текст скачивания */
  get download(): string | undefined {
    return this.get('textDownload')
  }

  /** Dropzone default text / Текст области загрузки по умолчанию */
  get dropzone(): string | undefined {
    return this.get('textDropzone')
  }

  /** Email text / Текст электронной почты */
  get email(): string | undefined {
    return this.get('textEmail')
  }

  /** Edit text / Текст редактирования */
  get edit(): string | undefined {
    return this.get('textEdit')
  }

  /** End date text / Текст конечной даты */
  get endDate(): string | undefined {
    return this.get('textEndDate')
  }

  /** Enter address text / Текст ввода адреса */
  get enterAddress(): string | undefined {
    return this.get('textEnterAddress')
  }

  /** Enter date text / Текст ввода даты */
  get enterDate(): string | undefined {
    return this.get('textEnterDate')
  }

  /** Enter time text / Текст ввода времени */
  get enterTime(): string | undefined {
    return this.get('textEnterTime')
  }

  /** Entries match text / Текст о несовпадении записей */
  get entriesMatch(): string | undefined {
    return this.get('textEntriesMatch')
  }

  /** Error text / Текст ошибки */
  get error(): string | undefined {
    return this.get('textError')
  }

  /** Favorite text / Текст избранного */
  get favorite(): string | undefined {
    return this.get('textFavorite')
  }

  /** File limit reached text / Текст о достижении лимита файлов */
  get fileLimit(): string | undefined {
    return this.get('textFileLimit')
  }

  /** Plural forms of the word for files / Формы множественного числа слова «файл» */
  get fileWords(): string | undefined {
    return this.get('textFileWords')
  }

  /** First page text / Текст первой страницы */
  get first(): string | undefined {
    return this.get('textFirst')
  }

  /** Gallery text / Текст галереи */
  get gallery(): string | undefined {
    return this.get('textGallery')
  }

  /** Gallery counter text / Текст счётчика галереи */
  get galleryCounter(): string | undefined {
    return this.get('textGalleryCounter')
  }

  /** Hide text / Текст скрытия */
  get hide(): string | undefined {
    return this.get('textHide')
  }

  /** Hour text / Текст часа */
  get hour(): string | undefined {
    return this.get('textHour')
  }

  /** Text for increasing value / Текст для увеличения значения */
  get increment(): string | undefined {
    return this.get('textIncrement')
  }

  /** Info text / Текст информации о диапазоне */
  get info(): string | undefined {
    return this.get('textInfo')
  }

  /** Invalid phone text / Текст некорректного телефона */
  get invalidPhone(): string | undefined {
    return this.get('textInvalidPhone')
  }

  /** Last page text / Текст последней страницы */
  get last(): string | undefined {
    return this.get('textLast')
  }

  /** Like action text / Текст положительной оценки */
  get like(): string | undefined {
    return this.get('textLike')
  }

  /** Loading text / Текст загрузки */
  get loading(): string | undefined {
    return this.get('textLoading')
  }

  /** Loading file text / Текст загрузки файла */
  get loadingFile(): string | undefined {
    return this.get('textLoadingFile')
  }

  /** Accessible map label / Доступная подпись карты */
  get map(): string | undefined {
    return this.get('textMap')
  }

  /** Accessible map controls label / Доступная подпись панели управления картой */
  get mapControls(): string | undefined {
    return this.get('textMapControls')
  }

  /** Empty map text / Текст пустого состояния карты */
  get mapEmpty(): string | undefined {
    return this.get('textMapEmpty')
  }

  /** Map loading error text / Текст ошибки загрузки карты */
  get mapError(): string | undefined {
    return this.get('textMapError')
  }

  /** Fit all markers button text / Текст кнопки показа всех меток */
  get mapFitMarkers(): string | undefined {
    return this.get('textMapFitMarkers')
  }

  /** Enter map fullscreen text / Текст входа в полноэкранный режим карты */
  get mapFullscreen(): string | undefined {
    return this.get('textMapFullscreen')
  }

  /** Exit map fullscreen text / Текст выхода из полноэкранного режима карты */
  get mapFullscreenExit(): string | undefined {
    return this.get('textMapFullscreenExit')
  }

  /** Locate current user position text / Текст определения текущего местоположения */
  get mapGeolocation(): string | undefined {
    return this.get('textMapGeolocation')
  }

  /** Hybrid map layer label / Подпись гибридного слоя карты */
  get mapHybrid(): string | undefined {
    return this.get('textMapHybrid')
  }

  /** Roadmap layer label / Подпись слоя схемы карты */
  get mapRoadmap(): string | undefined {
    return this.get('textMapRoadmap')
  }

  /** Satellite layer label / Подпись спутникового слоя карты */
  get mapSatellite(): string | undefined {
    return this.get('textMapSatellite')
  }

  /** Accessible map scale bar label / Доступная подпись линейки масштаба карты */
  get mapScale(): string | undefined {
    return this.get('textMapScale')
  }

  /** Accessible map search placeholder and label / Плейсхолдер и доступная подпись поиска на карте */
  get mapSearch(): string | undefined {
    return this.get('textMapSearch')
  }

  /** Terrain layer label / Подпись рельефного слоя карты */
  get mapTerrain(): string | undefined {
    return this.get('textMapTerrain')
  }

  /** Map type switcher label / Подпись переключателя типа карты */
  get mapType(): string | undefined {
    return this.get('textMapType')
  }

  /** Mark all as read text / Текст отметки всех как прочитанных */
  get markAllRead(): string | undefined {
    return this.get('textMarkAllRead')
  }

  /** Maximum text / Текст максимума */
  get max(): string | undefined {
    return this.get('textMax')
  }

  /** Minimum text / Текст минимума */
  get min(): string | undefined {
    return this.get('textMin')
  }

  /** Minute text / Текст минут */
  get minute(): string | undefined {
    return this.get('textMinute')
  }

  /** Month text / Текст "месяц" */
  get month(): string | undefined {
    return this.get('textMonth')
  }

  /** More text / Текст "показать еще" */
  get more(): string | undefined {
    return this.get('textMore')
  }

  /** More events overflow text / Текст переполнения событий */
  get moreEvents(): string | undefined {
    return this.get('textMoreEvents')
  }

  /** More previous text / Текст "показать предыдущие" */
  get morePrev(): string | undefined {
    return this.get('textMorePrev')
  }

  /** Navigation landmark text / Текст навигационной области */
  get navigation(): string | undefined {
    return this.get('textNavigation')
  }

  /** Next text / Текст следующего */
  get next(): string | undefined {
    return this.get('textNext')
  }

  /** Next month text / Текст следующего месяца */
  get nextMonth(): string | undefined {
    return this.get('textNextMonth')
  }

  /** No data text / Текст "нет данных" */
  get noData(): string | undefined {
    return this.get('textNoData')
  }

  /** No events text / Текст "нет событий" */
  get noEvents(): string | undefined {
    return this.get('textNoEvents')
  }

  /** Not included text / Текст «не входит» */
  get notIncluded(): string | undefined {
    return this.get('textNotIncluded')
  }

  /** Nothing found text / Текст о том, что ничего не найдено */
  get notFound(): string | undefined {
    return this.get('textNotFound')
  }

  /** Empty notification list text / Текст пустого списка уведомлений */
  get notificationEmpty(): string | undefined {
    return this.get('textNotificationEmpty')
  }

  /** Notifications text / Текст уведомлений */
  get notifications(): string | undefined {
    return this.get('textNotifications')
  }

  /** OK text / Текст подтверждения */
  get ok(): string | undefined {
    return this.get('textOk')
  }

  /** Page text / Текст страницы */
  get page(): string | undefined {
    return this.get('textPage')
  }

  /** Pagination text / Текст пагинации */
  get pagination(): string | undefined {
    return this.get('textPagination')
  }

  /** Pause text / Текст паузы */
  get pause(): string | undefined {
    return this.get('textPause')
  }

  /** PDF document text / Текст PDF-документа */
  get pdf(): string | undefined {
    return this.get('textPdf')
  }

  /** Play text / Текст воспроизведения */
  get play(): string | undefined {
    return this.get('textPlay')
  }

  /** PM text / Текст PM */
  get pm(): string | undefined {
    return this.get('textPm')
  }

  /** Previous text / Текст предыдущего */
  get previous(): string | undefined {
    return this.get('textPrevious')
  }

  /** Previous month text / Текст предыдущего месяца */
  get previousMonth(): string | undefined {
    return this.get('textPreviousMonth')
  }

  /** Old price text / Текст старой цены */
  get priceOld(): string | undefined {
    return this.get('textPriceOld')
  }

  /** Quantity text / Текст количества */
  get quantity(): string | undefined {
    return this.get('textQuantity')
  }

  /** Quote action text / Текст действия цитирования */
  get quote(): string | undefined {
    return this.get('textQuote')
  }

  get rating(): string | undefined {
    return this.get('textRating')
  }

  /** Reading time text / Текст времени чтения */
  get readingTime(): string | undefined {
    return this.get('textReadingTime')
  }

  /** Regenerate response action text / Текст действия повторной генерации ответа */
  get regenerate(): string | undefined {
    return this.get('textRegenerate')
  }

  /** Remove quote action text / Текст действия удаления цитаты */
  get removeQuote(): string | undefined {
    return this.get('textRemoveQuote')
  }

  /** Reply action text / Текст действия ответа */
  get reply(): string | undefined {
    return this.get('textReply')
  }

  /** Retry text / Текст повтора */
  get retry(): string | undefined {
    return this.get('textRetry')
  }

  /** Rows per page text / Текст "строк на странице" */
  get rowsPerPage(): string | undefined {
    return this.get('textRowsPerPage')
  }

  /** Save text / Текст сохранения */
  get save(): string | undefined {
    return this.get('textSave')
  }

  /** Search text / Текст поиска */
  get search(): string | undefined {
    return this.get('textSearch')
  }

  /** Second text / Текст секунд */
  get second(): string | undefined {
    return this.get('textSecond')
  }

  /** Select date text / Текст выбора даты */
  get selectDate(): string | undefined {
    return this.get('textSelectDate')
  }

  /** Select item text / Текст выбора позиции */
  get selectItem(): string | undefined {
    return this.get('textSelectItem')
  }

  /** Select month text / Текст выбора месяца */
  get selectMonth(): string | undefined {
    return this.get('textSelectMonth')
  }

  /** Select place text / Текст выбора места */
  get selectPlace(): string | undefined {
    return this.get('textSelectPlace')
  }

  /** Select range text / Текст выбора диапазона дат */
  get selectRange(): string | undefined {
    return this.get('textSelectRange')
  }

  /** Select time text / Текст выбора времени */
  get selectTime(): string | undefined {
    return this.get('textSelectTime')
  }

  /** Select year text / Текст выбора года */
  get selectYear(): string | undefined {
    return this.get('textSelectYear')
  }

  /** Send action text / Текст действия отправки */
  get send(): string | undefined {
    return this.get('textSend')
  }

  /** Share text / Текст кнопки «Поделиться» */
  get share(): string | undefined {
    return this.get('textShare')
  }

  /** Show text / Текст показа */
  get show(): string | undefined {
    return this.get('textShow')
  }

  /** Slide text / Текст слайда */
  get slide(): string | undefined {
    return this.get('textSlide')
  }

  /** Source text / Текст источника */
  get source(): string | undefined {
    return this.get('textSource')
  }

  /** Start date text / Текст начальной даты */
  get startDate(): string | undefined {
    return this.get('textStartDate')
  }

  /** Stop action text / Текст действия остановки */
  get stop(): string | undefined {
    return this.get('textStop')
  }

  /** Symbol text / Текст символа */
  get symbol(): string | undefined {
    return this.get('textSymbol')
  }

  /** Table of contents text / Текст оглавления */
  get tableOfContents(): string | undefined {
    return this.get('textTableOfContents')
  }

  /** Thumbnails text / Текст миниатюр */
  get thumbnails(): string | undefined {
    return this.get('textThumbnails')
  }

  /** Ticker text / Текст бегущей строки */
  get ticker(): string | undefined {
    return this.get('textTicker')
  }

  /** Today text / Текст "сегодня" */
  get today(): string | undefined {
    return this.get('textToday')
  }

  get unavailable(): string | undefined {
    return this.get('textUnavailable')
  }

  /** Unread state text / Текст непрочитанного состояния */
  get unread(): string | undefined {
    return this.get('textUnread')
  }

  /** Unread messages text / Текст новых сообщений */
  get unreadMessages(): string | undefined {
    return this.get('textUnreadMessages')
  }

  /** Upload success text / Текст успешной загрузки */
  get uploadSuccess(): string | undefined {
    return this.get('textUploadSuccess')
  }

  /** Accessible video player label / Доступная подпись видеоплеера */
  get video(): string | undefined {
    return this.get('textVideo')
  }

  /** Empty video source text / Текст при отсутствии источника видео */
  get videoEmpty(): string | undefined {
    return this.get('textVideoEmpty')
  }

  /** Video loading error text / Текст ошибки загрузки видео */
  get videoError(): string | undefined {
    return this.get('textVideoError')
  }

  /** Enter fullscreen text / Текст входа в полноэкранный режим */
  get videoFullscreen(): string | undefined {
    return this.get('textVideoFullscreen')
  }

  /** Exit fullscreen text / Текст выхода из полноэкранного режима */
  get videoFullscreenExit(): string | undefined {
    return this.get('textVideoFullscreenExit')
  }

  /** Loop playback text / Текст зацикливания воспроизведения */
  get videoLoop(): string | undefined {
    return this.get('textVideoLoop')
  }

  /** Mute audio text / Текст отключения звука */
  get videoMute(): string | undefined {
    return this.get('textVideoMute')
  }

  /** Picture-in-Picture mode text / Текст режима картинка-в-картинке */
  get videoPictureInPicture(): string | undefined {
    return this.get('textVideoPictureInPicture')
  }

  /** Playback speed text / Текст скорости воспроизведения */
  get videoPlaybackRate(): string | undefined {
    return this.get('textVideoPlaybackRate')
  }

  /** Seek video timeline text / Текст перемотки шкалы видео */
  get videoSeek(): string | undefined {
    return this.get('textVideoSeek')
  }

  /** Unmute audio text / Текст включения звука */
  get videoUnmute(): string | undefined {
    return this.get('textVideoUnmute')
  }

  /** Volume control text / Текст управления громкостью */
  get videoVolume(): string | undefined {
    return this.get('textVideoVolume')
  }

  /** View counter text / Текст счётчика просмотров */
  get viewsCount(): string | undefined {
    return this.get('textViewsCount')
  }

  /** Week text / Текст "неделя" */
  get week(): string | undefined {
    return this.get('textWeek')
  }

  /** Instruction for moving a widget / Инструкция по перемещению виджета */
  get widgetHint(): string | undefined {
    return this.get('textWidgetHint')
  }

  /** Widget position message / Сообщение о положении виджета */
  get widgetPosition(): string | undefined {
    return this.get('textWidgetPosition')
  }

  /** Widget resize text / Текст изменения размера виджета */
  get widgetResize(): string | undefined {
    return this.get('textWidgetResize')
  }

  /** Instruction for changing the size of a widget / Инструкция по изменению размера виджета */
  get widgetResizeHint(): string | undefined {
    return this.get('textWidgetResizeHint')
  }

  /** Year text / Текст "год" */
  get year(): string | undefined {
    return this.get('textYear')
  }

  /** Zoomable area text / Текст масштабируемой области */
  get zoomArea(): string | undefined {
    return this.get('textZoomArea')
  }

  /** Zoom in text / Текст увеличения */
  get zoomIn(): string | undefined {
    return this.get('textZoomIn')
  }

  /** Zoom out text / Текст уменьшения */
  get zoomOut(): string | undefined {
    return this.get('textZoomOut')
  }

  /** Zoom reset text / Текст сброса масштаба */
  get zoomReset(): string | undefined {
    return this.get('textZoomReset')
  }

  /**
   * Get the text by its name.
   *
   * Получить текст по его названию.
   * @param name property name / название свойства
   * @returns resolved text value / полученное текстовое значение
   */
  get(name: keyof TextAllPropsInclude): string | undefined {
    let getter = hasKey(this.texts, name)
      ? this.texts[name]
      : undefined

    if (!getter) {
      const code = toCamelCase(
        String(name).replace(/^text/, '')
      )

      getter = () => {
        const props = this.getProps()

        return this.getText(
          code,
          props && hasKey(props, name) ? props[name] : undefined
        )
      }
      this.texts[name] = getter
    }

    return getter()
  }

  /**
   * Returns the number with the word form matching the plural rules of the current locale.
   *
   * Возвращает число со словом в форме, соответствующей правилам множественного числа текущей локали.
   * @param value number that defines the word form / число, определяющее форму слова
   * @param name property name with pipe-separated word forms / название свойства с формами слова через вертикальную черту
   * @returns number with the word or undefined / число со словом или undefined
   */
  getPlural(value: number, name: keyof TextAllPropsInclude): string | undefined {
    const words = this.get(name)

    if (words) {
      return GeoIntl.getInstance().plural(value, words)
    }

    return undefined
  }

  /**
   * Returns properties resolving functions or refs if needed.
   *
   * Возвращает свойства, разрешая функции или ссылки при необходимости.
   * @returns resolved text properties / разрешённые текстовые свойства
   */
  protected getProps(): Readonly<TextAllPropsInclude> | undefined {
    return executeFunctionRef(this.props)
  }

  /**
   * Get text by index, with priority to local value.
   *
   * Получение текста по индексу с приоритетом локального значения.
   * @param index Text index / Индекс текста
   * @param value Local text value / Локальное значение текста
   * @returns resolved text string / полученная строка текста
   */
  protected getText(
    index: TextIndex,
    value: TextValue
  ): string | undefined {
    if (value) {
      return executeFunction(value)
    }

    return TextInclude.getObject().getGlobalText(index)
  }
}
