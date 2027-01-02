/** Type for text value / Тип для текстового значения */
export type TextValue = string | (() => string) | undefined

/** List of available text indexes / Список доступных индексов текста */
export type TextIndex = 'actions'
  | 'addReaction'
  | 'addToCart'
  | 'allDay'
  | 'am'
  | 'attachFile'
  | 'breadcrumb'
  | 'calendar'
  | 'cancel'
  | 'carousel'
  | 'change'
  | 'characterLimit'
  | 'characterRemaining'
  | 'characterWords'
  | 'chart'
  | 'chartLegend'
  | 'chat'
  | 'chatEmpty'
  | 'chatInput'
  | 'chatScrollBottom'
  | 'chatThinking'
  | 'chatTyping'
  | 'clock'
  | 'close'
  | 'codeSample'
  | 'commentEmpty'
  | 'completed'
  | 'confirm'
  | 'copiedClipboard'
  | 'copy'
  | 'copyLink'
  | 'crop'
  | 'day'
  | 'decrement'
  | 'delete'
  | 'deleteConfirm'
  | 'dislike'
  | 'download'
  | 'dropzone'
  | 'edit'
  | 'email'
  | 'endDate'
  | 'enterAddress'
  | 'enterDate'
  | 'enterTime'
  | 'entriesMatch'
  | 'error'
  | 'favorite'
  | 'fileLimit'
  | 'fileWords'
  | 'first'
  | 'gallery'
  | 'galleryCounter'
  | 'hide'
  | 'hour'
  | 'increment'
  | 'info'
  | 'invalidPhone'
  | 'last'
  | 'like'
  | 'loading'
  | 'loadingFile'
  | 'map'
  | 'mapControls'
  | 'mapEmpty'
  | 'mapError'
  | 'mapFitMarkers'
  | 'mapFullscreen'
  | 'mapFullscreenExit'
  | 'mapGeolocation'
  | 'mapHybrid'
  | 'mapRoadmap'
  | 'mapSatellite'
  | 'mapScale'
  | 'mapSearch'
  | 'mapTerrain'
  | 'mapType'
  | 'markAllRead'
  | 'max'
  | 'min'
  | 'minute'
  | 'month'
  | 'more'
  | 'moreEvents'
  | 'morePrev'
  | 'navigation'
  | 'next'
  | 'nextMonth'
  | 'noData'
  | 'noEvents'
  | 'notFound'
  | 'notIncluded'
  | 'notificationEmpty'
  | 'notifications'
  | 'ok'
  | 'page'
  | 'pagination'
  | 'pause'
  | 'pdf'
  | 'play'
  | 'pm'
  | 'previous'
  | 'previousMonth'
  | 'priceOld'
  | 'quantity'
  | 'quote'
  | 'rating'
  | 'readingTime'
  | 'regenerate'
  | 'removeQuote'
  | 'reply'
  | 'retry'
  | 'rowsPerPage'
  | 'save'
  | 'search'
  | 'second'
  | 'selectDate'
  | 'selectItem'
  | 'selectMonth'
  | 'selectPlace'
  | 'selectRange'
  | 'selectTime'
  | 'selectYear'
  | 'send'
  | 'share'
  | 'show'
  | 'slide'
  | 'source'
  | 'startDate'
  | 'stop'
  | 'symbol'
  | 'tableOfContents'
  | 'thumbnails'
  | 'ticker'
  | 'today'
  | 'unavailable'
  | 'unread'
  | 'unreadMessages'
  | 'uploadSuccess'
  | 'video'
  | 'videoEmpty'
  | 'videoError'
  | 'videoFullscreen'
  | 'videoFullscreenExit'
  | 'videoLoop'
  | 'videoMute'
  | 'videoPictureInPicture'
  | 'videoPlaybackRate'
  | 'videoSeek'
  | 'videoUnmute'
  | 'videoVolume'
  | 'viewsCount'
  | 'week'
  | 'widgetHint'
  | 'widgetPosition'
  | 'widgetResize'
  | 'widgetResizeHint'
  | 'year'
  | 'zoomArea'
  | 'zoomIn'
  | 'zoomOut'
  | 'zoomReset'
  | string

/** List of text values/ Список текстовых значений */
export type TextList = Record<TextIndex, TextValue>

/** Interface for including actions text/ Интерфейс для включения текста действий */
export type TextActionsPropsInclude = {
  /** Actions text/ Текст действий */
  textActions?: TextValue
}

/** Interface for including add reaction text / Интерфейс для включения текста добавления реакции */
export type TextAddReactionPropsInclude = {
  /** Add reaction text / Текст добавления реакции */
  textAddReaction?: TextValue
}

/** Interface for including add-to-cart text / Интерфейс для включения текста добавления в корзину */
export type TextAddToCartPropsInclude = {
  /** Add to cart text / Текст добавления в корзину */
  textAddToCart?: TextValue
}

/** Interface for including all-day text/ Интерфейс для включения текста "весь день" */
export type TextAllDayPropsInclude = {
  /** All day text/ Текст "весь день" */
  textAllDay?: TextValue
}

/** Interface for including AM text/ Интерфейс для включения текста AM */
export type TextAmPropsInclude = {
  /** AM text/ Текст AM */
  textAm?: TextValue
}

/** Interface for including attach file text / Интерфейс для включения текста прикрепления файла */
export type TextAttachFilePropsInclude = {
  /** Attach file text / Текст прикрепления файла */
  textAttachFile?: TextValue
}

/** Interface for including breadcrumb text/ Интерфейс для включения текста хлебных крошек */
export type TextBreadcrumbPropsInclude = {
  /** Breadcrumb navigation text/ Текст навигации хлебных крошек */
  textBreadcrumb?: TextValue
}

/** Interface for including calendar text/ Интерфейс для включения текста календаря */
export type TextCalendarPropsInclude = {
  /** Calendar text/ Текст календаря */
  textCalendar?: TextValue
}

/** Interface for including cancel text/ Интерфейс для включения текста отмены */
export type TextCancelPropsInclude = {
  /** Cancel text/ Текст отмены */
  textCancel?: TextValue
}

/** Interface for including carousel text/ Интерфейс для включения текста карусели */
export type TextCarouselPropsInclude = {
  /** Carousel text/ Текст карусели */
  textCarousel?: TextValue
}

/** Interface for including change text/ Интерфейс для включения текста изменения */
export type TextChangePropsInclude = {
  /** Change text/ Текст изменения */
  textChange?: TextValue
}

/** Interface for including character limit text/ Интерфейс для включения текста лимита символов */
export type TextCharacterLimitPropsInclude = {
  /** Character limit exceeded text/ Текст о превышении лимита символов */
  textCharacterLimit?: TextValue
}

/** Interface for including character remaining text/ Интерфейс для включения текста оставшихся символов */
export type TextCharacterRemainingPropsInclude = {
  /** Remaining characters text/ Текст об оставшихся символах */
  textCharacterRemaining?: TextValue
}

/** Interface for including character word forms/ Интерфейс для включения форм слова «символ» */
export type TextCharacterWordsPropsInclude = {
  /**
   * Plural forms of the word for characters in the `GeoIntl.plural` format (`one|two|few|many|other|zero`)/
   * Формы множественного числа слова «символ» в формате `GeoIntl.plural`
   */
  textCharacterWords?: TextValue
}

/** Interface for including chart text / Интерфейс для включения текста графика */
export type TextChartPropsInclude = {
  /** Accessible chart name / Доступное имя графика */
  textChart?: TextValue
}

/** Interface for including chart legend text / Интерфейс для включения текста легенды графика */
export type TextChartLegendPropsInclude = {
  /** Accessible chart legend name / Доступное имя легенды графика */
  textChartLegend?: TextValue
}

/** Interface for including chat text / Интерфейс для включения текста чата */
export type TextChatPropsInclude = {
  /** Accessible chat region name / Доступное имя области чата */
  textChat?: TextValue
}

/** Interface for including empty conversation list text / Интерфейс для включения текста пустого списка диалогов */
export type TextChatEmptyPropsInclude = {
  /** Empty conversation list text / Текст пустого списка диалогов */
  textChatEmpty?: TextValue
}

/** Interface for including chat input text / Интерфейс для включения текста поля ввода чата */
export type TextChatInputPropsInclude = {
  /** Placeholder and accessible label of chat input / Плейсхолдер и доступная подпись поля ввода чата */
  textChatInput?: TextValue
}

/** Interface for including scroll to bottom text / Интерфейс для включения текста прокрутки к последним сообщениям */
export type TextChatScrollBottomPropsInclude = {
  /** Scroll to latest messages text / Текст прокрутки к последним сообщениям */
  textChatScrollBottom?: TextValue
}

/** Interface for including AI thinking status text / Интерфейс для включения текста состояния размышления ИИ */
export type TextChatThinkingPropsInclude = {
  /** Thinking status text / Текст состояния размышления */
  textChatThinking?: TextValue
}

/** Interface for including typing status text / Интерфейс для включения текста состояния набора сообщения */
export type TextChatTypingPropsInclude = {
  /** Typing status text / Текст состояния набора сообщения */
  textChatTyping?: TextValue
}

/** Interface for including clock text/ Интерфейс для включения текста часов */
export type TextClockPropsInclude = {
  /** Clock text/ Текст часов */
  textClock?: TextValue
}

/** Interface for including close text/ Интерфейс для включения текста закрытия */
export type TextClosePropsInclude = {
  /** Close text/ Текст закрытия */
  textClose?: TextValue
}

/** Interface for including code sample text/ Интерфейс для включения текста блока кода */
export type TextCodeSamplePropsInclude = {
  /** Accessible name of a code block/ Доступное имя блока кода */
  textCodeSample?: TextValue
}

/** Interface for including empty comment list text / Интерфейс для включения текста пустого списка комментариев */
export type TextCommentEmptyPropsInclude = {
  /** Empty comment list text / Текст пустого списка комментариев */
  textCommentEmpty?: TextValue
}

/** Interface for including completed status text/ Интерфейс для включения текста завершённого состояния */
export type TextCompletedPropsInclude = {
  /** Completed status text/ Текст завершённого состояния */
  textCompleted?: TextValue
}

/** Interface for including confirm text / Интерфейс для включения текста подтверждения */
export type TextConfirmPropsInclude = {
  /** Confirm action text / Текст действия подтверждения */
  textConfirm?: TextValue
}

/** Interface for including copied to clipboard text/ Интерфейс для включения текста копирования в буфер */
export type TextCopiedClipboardPropsInclude = {
  /** Copied to the clipboard text/ Текст о копировании в буфер обмена */
  textCopiedClipboard?: TextValue
}

/** Interface for including copy text/ Интерфейс для включения текста копирования */
export type TextCopyPropsInclude = {
  /** Copy text/ Текст копирования */
  textCopy?: TextValue
}

/** Interface for including copy link text / Интерфейс для включения текста копирования ссылки */
export type TextCopyLinkPropsInclude = {
  /** Copy link text / Текст копирования ссылки */
  textCopyLink?: TextValue
}

/** Interface for including email text/ Интерфейс для включения текста электронной почты */
export type TextEmailPropsInclude = {
  /** Email text / Текст электронной почты */
  textEmail?: TextValue
}

/** Interface for including crop text/ Интерфейс для включения текста кадрирования */
export type TextCropPropsInclude = {
  /** Crop text/ Текст кадрирования */
  textCrop?: TextValue
}

/** Interface for including day text/ Интерфейс для включения текста "день" */
export type TextDayPropsInclude = {
  /** Day text/ Текст "день" */
  textDay?: TextValue
}

/** Interface for including decrement text/ Интерфейс для включения текста уменьшения */
export type TextDecrementPropsInclude = {
  /** Text for decreasing value/ Текст для уменьшения значения */
  textDecrement?: TextValue
}

/** Interface for including delete text/ Интерфейс для включения текста удаления */
export type TextDeletePropsInclude = {
  /** Delete text/ Текст удаления */
  textDelete?: TextValue
}

/** Interface for including delete confirmation text/ Интерфейс для включения текста подтверждения удаления */
export type TextDeleteConfirmPropsInclude = {
  /** Delete confirmation text/ Текст подтверждения удаления */
  textDeleteConfirm?: TextValue
}

/** Interface for including dislike text / Интерфейс для включения текста отрицательной оценки */
export type TextDislikePropsInclude = {
  /** Dislike action text / Текст отрицательной оценки */
  textDislike?: TextValue
}

/** Download text properties / Свойства текста скачивания */
export type TextDownloadPropsInclude = {
  /** Download text / Текст скачивания */
  textDownload?: TextValue
}

/** Interface for including dropzone text/ Интерфейс для включения текста области загрузки */
export type TextDropzonePropsInclude = {
  /** Dropzone text/ Текст области загрузки */
  textDropzone?: TextValue
}

/** Interface for including edit text/ Интерфейс для включения текста редактирования */
export type TextEditPropsInclude = {
  /** Edit text/ Текст редактирования */
  textEdit?: TextValue
}

/** Interface for including end date text / Интерфейс для включения текста конечной даты */
export type TextEndDatePropsInclude = {
  /** End date text / Текст конечной даты */
  textEndDate?: TextValue
}

/** Interface for including enter address text / Интерфейс для включения текста ввода адреса */
export type TextEnterAddressPropsInclude = {
  /** Enter address text / Текст ввода адреса */
  textEnterAddress?: TextValue
}

/** Interface for including enter date text / Интерфейс для включения текста ввода даты */
export type TextEnterDatePropsInclude = {
  /** Enter date text / Текст ввода даты */
  textEnterDate?: TextValue
}

/** Interface for including enter time text/ Интерфейс для включения текста ввода времени */
export type TextEnterTimePropsInclude = {
  /** Enter time text/ Текст ввода времени */
  textEnterTime?: TextValue
}

/** Interface for including entries match text/ Интерфейс для включения текста совпадения записей */
export type TextEntriesMatchPropsInclude = {
  /** Text entries match/ Текст о несовпадении записей */
  textEntriesMatch?: TextValue
}

/** Interface for including error text/ Интерфейс для включения текста ошибки */
export type TextErrorPropsInclude = {
  /** Error text/ Текст ошибки */
  textError?: TextValue
}

/** Interface for including favorite text / Интерфейс для включения текста избранного */
export type TextFavoritePropsInclude = {
  /** Favorite action text / Текст действия избранного */
  textFavorite?: TextValue
}

/** Interface for including file limit text / Интерфейс для включения текста лимита файлов */
export type TextFileLimitPropsInclude = {
  /** File limit reached text / Текст о достижении лимита файлов */
  textFileLimit?: TextValue
}

/** Interface for including file word forms / Интерфейс для включения форм слова «файл» */
export type TextFileWordsPropsInclude = {
  /**
   * Plural forms of the word for files in the `GeoIntl.plural` format (`one|two|few|many|other|zero`) /
   * Формы множественного числа слова «файл» в формате `GeoIntl.plural`
   */
  textFileWords?: TextValue
}

/** Interface for including first text/ Интерфейс для включения текста первой страницы */
export type TextFirstPropsInclude = {
  /** First text/ Текст первой страницы */
  textFirst?: TextValue
}

/** Interface for including gallery text/ Интерфейс для включения текста галереи */
export type TextGalleryPropsInclude = {
  /** Gallery text/ Текст галереи */
  textGallery?: TextValue
}

/** Interface for including gallery counter text/ Интерфейс для включения текста счётчика галереи */
export type TextGalleryCounterPropsInclude = {
  /** Gallery counter text/ Текст счётчика галереи */
  textGalleryCounter?: TextValue
}

/** Interface for including hide text/ Интерфейс для включения текста скрытия */
export type TextHidePropsInclude = {
  /** Hide text/ Текст скрытия */
  textHide?: TextValue
}

/** Interface for including hour text/ Интерфейс для включения текста часа */
export type TextHourPropsInclude = {
  /** Hour text/ Текст часа */
  textHour?: TextValue
}

/** Interface for including increment text/ Интерфейс для включения текста увеличения */
export type TextIncrementPropsInclude = {
  /** Text for increasing value/ Текст для увеличения значения */
  textIncrement?: TextValue
}

/** Interface for including info text/ Интерфейс для включения текста информации о диапазоне */
export type TextInfoPropsInclude = {
  /** Info text/ Текст информации о диапазоне */
  textInfo?: TextValue
}

/** Interface for including invalid phone text/ Интерфейс для включения текста некорректного телефона */
export type TextInvalidPhonePropsInclude = {
  /** Invalid phone text/ Текст некорректного телефона */
  textInvalidPhone?: TextValue
}

/** Interface for including last text/ Интерфейс для включения текста последней страницы */
export type TextLastPropsInclude = {
  /** Last text/ Текст последней страницы */
  textLast?: TextValue
}

/** Interface for including like text / Интерфейс для включения текста положительной оценки */
export type TextLikePropsInclude = {
  /** Like action text / Текст положительной оценки */
  textLike?: TextValue
}

/** Interface for including loading text/ Интерфейс для включения текста загрузки */
export type TextLoadingPropsInclude = {
  /** Loading text/ Текст загрузки */
  textLoading?: TextValue
}

/** Interface for including loading file text/ Интерфейс для включения текста загрузки файла */
export type TextLoadingFilePropsInclude = {
  /** Loading file text/ Текст загрузки файла */
  textLoadingFile?: TextValue
}

/** Interface for including map accessible label text / Интерфейс для включения текста доступной подписи карты */
export type TextMapPropsInclude = {
  /** Accessible map label / Доступная подпись карты */
  textMap?: TextValue
}

/** Interface for including map controls label text / Интерфейс для включения текста панели управления картой */
export type TextMapControlsPropsInclude = {
  /** Accessible map controls label / Доступная подпись панели управления картой */
  textMapControls?: TextValue
}

/** Interface for including empty map text / Интерфейс для включения текста пустой карты */
export type TextMapEmptyPropsInclude = {
  /** Empty map text / Текст пустого состояния карты */
  textMapEmpty?: TextValue
}

/** Interface for including map loading error text / Интерфейс для включения текста ошибки загрузки карты */
export type TextMapErrorPropsInclude = {
  /** Map loading error text / Текст ошибки загрузки карты */
  textMapError?: TextValue
}

/** Interface for including fit markers text / Интерфейс для включения текста подгонки всех меток */
export type TextMapFitMarkersPropsInclude = {
  /** Fit all markers button text / Текст кнопки показа всех меток */
  textMapFitMarkers?: TextValue
}

/** Interface for including map fullscreen text / Интерфейс для включения текста полноэкранного режима карты */
export type TextMapFullscreenPropsInclude = {
  /** Enter map fullscreen text / Текст входа в полноэкранный режим карты */
  textMapFullscreen?: TextValue
}

/** Interface for including map exit fullscreen text / Интерфейс для включения текста выхода из полноэкранного режима карты */
export type TextMapFullscreenExitPropsInclude = {
  /** Exit map fullscreen text / Текст выхода из полноэкранного режима карты */
  textMapFullscreenExit?: TextValue
}

/** Interface for including geolocation button text / Интерфейс для включения текста кнопки геолокации */
export type TextMapGeolocationPropsInclude = {
  /** Locate current user position text / Текст определения текущего местоположения */
  textMapGeolocation?: TextValue
}

/** Interface for including hybrid map type text / Интерфейс для включения текста гибридного слоя карты */
export type TextMapHybridPropsInclude = {
  /** Hybrid map layer label / Подпись гибридного слоя карты */
  textMapHybrid?: TextValue
}

/** Interface for including roadmap layer text / Интерфейс для включения текста дорожного слоя карты */
export type TextMapRoadmapPropsInclude = {
  /** Roadmap layer label / Подпись слоя схемы карты */
  textMapRoadmap?: TextValue
}

/** Interface for including satellite layer text / Интерфейс для включения текста спутникового слоя карты */
export type TextMapSatellitePropsInclude = {
  /** Satellite layer label / Подпись спутникового слоя карты */
  textMapSatellite?: TextValue
}

/** Interface for including map scale bar label text / Интерфейс для включения текста линейки масштаба карты */
export type TextMapScalePropsInclude = {
  /** Accessible map scale bar label / Доступная подпись линейки масштаба карты */
  textMapScale?: TextValue
}

/** Interface for including map search input text / Интерфейс для включения текста поиска на карте */
export type TextMapSearchPropsInclude = {
  /** Accessible map search placeholder and label / Плейсхолдер и доступная подпись поиска на карте */
  textMapSearch?: TextValue
}

/** Interface for including terrain layer text / Интерфейс для включения текста рельефного слоя карты */
export type TextMapTerrainPropsInclude = {
  /** Terrain layer label / Подпись рельефного слоя карты */
  textMapTerrain?: TextValue
}

/** Interface for including map type switcher text / Интерфейс для включения текста переключателя типа карты */
export type TextMapTypePropsInclude = {
  /** Map type switcher label / Подпись переключателя типа карты */
  textMapType?: TextValue
}

/** Interface for including mark all as read text / Интерфейс для включения текста отметки всех как прочитанных */
export type TextMarkAllReadPropsInclude = {
  /** Mark all as read text / Текст отметки всех как прочитанных */
  textMarkAllRead?: TextValue
}

/** Interface for including maximum text / Интерфейс для включения текста максимума */
export type TextMaxPropsInclude = {
  /** Maximum text / Текст максимума */
  textMax?: TextValue
}

/** Interface for including minimum text / Интерфейс для включения текста минимума */
export type TextMinPropsInclude = {
  /** Minimum text / Текст минимума */
  textMin?: TextValue
}

/** Interface for including minute text/ Интерфейс для включения текста минут */
export type TextMinutePropsInclude = {
  /** Minute text/ Текст минут */
  textMinute?: TextValue
}

/** Interface for including month text/ Интерфейс для включения текста "месяц" */
export type TextMonthPropsInclude = {
  /** Month text/ Текст "месяц" */
  textMonth?: TextValue
}

/** Interface for including more text/ Интерфейс для включения текста "показать еще" */
export type TextMorePropsInclude = {
  /** More text/ Текст "показать еще" */
  textMore?: TextValue
}

/** Interface for including more events overflow text/ Интерфейс для включения текста переполнения событий */
export type TextMoreEventsPropsInclude = {
  /** More events text template with [count] placeholder/ Шаблон текста переполнения событий с подстановкой [count] */
  textMoreEvents?: TextValue
}

/** Interface for including more previous text/ Интерфейс для включения текста "показать предыдущие" */
export type TextMorePrevPropsInclude = {
  /** More previous text/ Текст "показать предыдущие" */
  textMorePrev?: TextValue
}

/** Interface for including navigation text/ Интерфейс для включения текста навигации */
export type TextNavigationPropsInclude = {
  /** Navigation landmark text/ Текст навигационной области */
  textNavigation?: TextValue
}

/** Interface for including next text/ Интерфейс для включения текста следующего */
export type TextNextPropsInclude = {
  /** Next text/ Текст следующего */
  textNext?: TextValue
}

/** Interface for including next month text / Интерфейс для включения текста следующего месяца */
export type TextNextMonthPropsInclude = {
  /** Next month text / Текст следующего месяца */
  textNextMonth?: TextValue
}

/** Interface for including no data text / Интерфейс для включения текста "нет данных" */
export type TextNoDataPropsInclude = {
  /** No data text / Текст "нет данных" */
  textNoData?: TextValue
}

/** Interface for including no events text / Интерфейс для включения текста "нет событий" */
export type TextNoEventsPropsInclude = {
  /** No events text / Текст "нет событий" */
  textNoEvents?: TextValue
}

/** Interface for including not found text/ Интерфейс для включения текста «ничего не найдено» */
export type TextNotFoundPropsInclude = {
  /** Nothing found text/ Текст о том, что ничего не найдено */
  textNotFound?: TextValue
}

/** Interface for including not included text/ Интерфейс для включения текста «не входит» */
export type TextNotIncludedPropsInclude = {
  /** Not included text for screen readers/ Текст «не входит» для программ чтения с экрана */
  textNotIncluded?: TextValue
}

/** Interface for including empty notification list text / Интерфейс для включения текста пустого списка уведомлений */
export type TextNotificationEmptyPropsInclude = {
  /** Empty notification list text / Текст пустого списка уведомлений */
  textNotificationEmpty?: TextValue
}

/** Interface for including notifications text/ Интерфейс для включения текста уведомлений */
export type TextNotificationsPropsInclude = {
  /** Notifications text/ Текст уведомлений */
  textNotifications?: TextValue
}

/** Interface for including OK text/ Интерфейс для включения текста подтверждения */
export type TextOkPropsInclude = {
  /** OK text/ Текст подтверждения */
  textOk?: TextValue
}

/** Interface for including page text/ Интерфейс для включения текста страницы */
export type TextPagePropsInclude = {
  /** Page text/ Текст страницы */
  textPage?: TextValue
}

/** Interface for including pagination text/ Интерфейс для включения текста пагинации */
export type TextPaginationPropsInclude = {
  /** Pagination text/ Текст пагинации */
  textPagination?: TextValue
}

/** Interface for including pause text/ Интерфейс для включения текста паузы */
export type TextPausePropsInclude = {
  /** Pause text/ Текст паузы */
  textPause?: TextValue
}

/** Interface for including PDF document text/ Интерфейс для включения текста PDF-документа */
export type TextPdfPropsInclude = {
  /** PDF document text/ Текст PDF-документа */
  textPdf?: TextValue
}

/** Interface for including play text/ Интерфейс для включения текста воспроизведения */
export type TextPlayPropsInclude = {
  /** Play text/ Текст воспроизведения */
  textPlay?: TextValue
}

/** Interface for including PM text/ Интерфейс для включения текста PM */
export type TextPmPropsInclude = {
  /** PM text/ Текст PM */
  textPm?: TextValue
}

/** Interface for including previous text/ Интерфейс для включения текста предыдущего */
export type TextPreviousPropsInclude = {
  /** Previous text/ Текст предыдущего */
  textPrevious?: TextValue
}

/** Interface for including previous month text / Интерфейс для включения текста предыдущего месяца */
export type TextPreviousMonthPropsInclude = {
  /** Previous month text / Текст предыдущего месяца */
  textPreviousMonth?: TextValue
}

/** Interface for including old price text/ Интерфейс для включения текста старой цены */
export type TextPriceOldPropsInclude = {
  /** Old price text for screen readers/ Текст старой цены для программ чтения с экрана */
  textPriceOld?: TextValue
}

/** Interface for including quantity text / Интерфейс для включения текста количества */
export type TextQuantityPropsInclude = {
  /** Quantity text / Текст количества */
  textQuantity?: TextValue
}

/** Interface for including quote text / Интерфейс для включения текста цитирования */
export type TextQuotePropsInclude = {
  /** Quote action text / Текст действия цитирования */
  textQuote?: TextValue
}

/** Interface for including rating text/ Интерфейс для включения текста рейтинга */
export type TextRatingPropsInclude = {
  /** Rating text with [value] and [max] placeholders/ Текст рейтинга с плейсхолдерами [value] и [max] */
  textRating?: TextValue
}

/** Interface for including reading time text / Интерфейс для включения текста времени чтения */
export type TextReadingTimePropsInclude = {
  /** Reading time text / Текст времени чтения */
  textReadingTime?: TextValue
}

/** Interface for including regenerate text / Интерфейс для включения текста повторной генерации */
export type TextRegeneratePropsInclude = {
  /** Regenerate response action text / Текст действия повторной генерации ответа */
  textRegenerate?: TextValue
}

/** Interface for including remove quote text / Интерфейс для включения текста удаления цитаты */
export type TextRemoveQuotePropsInclude = {
  /** Remove quote action text / Текст действия удаления цитаты */
  textRemoveQuote?: TextValue
}

/** Interface for including reply text / Интерфейс для включения текста ответа */
export type TextReplyPropsInclude = {
  /** Reply action text / Текст действия ответа */
  textReply?: TextValue
}

/** Interface for including retry text/ Интерфейс для включения текста повтора */
export type TextRetryPropsInclude = {
  /** Retry text/ Текст повтора */
  textRetry?: TextValue
}

/** Interface for including rows per page text/ Интерфейс для включения текста "строк на странице" */
export type TextRowsPerPagePropsInclude = {
  /** Rows per page text/ Текст "строк на странице" */
  textRowsPerPage?: TextValue
}

/** Interface for including save text / Интерфейс для включения текста сохранения */
export type TextSavePropsInclude = {
  /** Save text / Текст сохранения */
  textSave?: TextValue
}

/** Interface for including search text/ Интерфейс для включения текста поиска */
export type TextSearchPropsInclude = {
  /** Search text/ Текст поиска */
  textSearch?: TextValue
}

/** Interface for including second text/ Интерфейс для включения текста секунд */
export type TextSecondPropsInclude = {
  /** Second text/ Текст секунд */
  textSecond?: TextValue
}

/** Interface for including select date text / Интерфейс для включения текста выбора даты */
export type TextSelectDatePropsInclude = {
  /** Select date text / Текст выбора даты */
  textSelectDate?: TextValue
}

/** Interface for including select item text / Интерфейс для включения текста выбора позиции */
export type TextSelectItemPropsInclude = {
  /** Select item text / Текст выбора позиции */
  textSelectItem?: TextValue
}

/** Interface for including select month text / Интерфейс для включения текста выбора месяца */
export type TextSelectMonthPropsInclude = {
  /** Select month text / Текст выбора месяца */
  textSelectMonth?: TextValue
}

/** Interface for including select place text / Интерфейс для включения текста выбора места */
export type TextSelectPlacePropsInclude = {
  /** Select place text / Текст выбора места */
  textSelectPlace?: TextValue
}

/** Interface for including select range text / Интерфейс для включения текста выбора диапазона дат */
export type TextSelectRangePropsInclude = {
  /** Select range text / Текст выбора диапазона дат */
  textSelectRange?: TextValue
}

/** Interface for including select time text/ Интерфейс для включения текста выбора времени */
export type TextSelectTimePropsInclude = {
  /** Select time text/ Текст выбора времени */
  textSelectTime?: TextValue
}

/** Interface for including select year text / Интерфейс для включения текста выбора года */
export type TextSelectYearPropsInclude = {
  /** Select year text / Текст выбора года */
  textSelectYear?: TextValue
}

/** Interface for including send text / Интерфейс для включения текста отправки */
export type TextSendPropsInclude = {
  /** Send action text / Текст действия отправки */
  textSend?: TextValue
}

/** Interface for including share text / Интерфейс для включения текста кнопки «Поделиться» */
export type TextSharePropsInclude = {
  /** Share text / Текст кнопки «Поделиться» */
  textShare?: TextValue
}

/** Interface for including show text/ Интерфейс для включения текста показа */
export type TextShowPropsInclude = {
  /** Show text/ Текст показа */
  textShow?: TextValue
}

/** Interface for including slide text/ Интерфейс для включения текста слайда */
export type TextSlidePropsInclude = {
  /** Slide text/ Текст слайда */
  textSlide?: TextValue
}

/** Interface for including source text / Интерфейс для включения текста источника */
export type TextSourcePropsInclude = {
  /** Source text / Текст источника */
  textSource?: TextValue
}

/** Interface for including start date text / Интерфейс для включения текста начальной даты */
export type TextStartDatePropsInclude = {
  /** Start date text / Текст начальной даты */
  textStartDate?: TextValue
}

/** Interface for including stop text / Интерфейс для включения текста остановки */
export type TextStopPropsInclude = {
  /** Stop action text / Текст действия остановки */
  textStop?: TextValue
}

/** Interface for including symbol text/ Интерфейс для включения текста символа */
export type TextSymbolPropsInclude = {
  /** Symbol text/ Текст символа */
  textSymbol?: TextValue
}

/** Interface for including table of contents text / Интерфейс для включения текста оглавления */
export type TextTableOfContentsPropsInclude = {
  /** Table of contents text / Текст оглавления */
  textTableOfContents?: TextValue
}

/** Interface for including thumbnails text/ Интерфейс для включения текста миниатюр */
export type TextThumbnailsPropsInclude = {
  /** Thumbnails text/ Текст миниатюр */
  textThumbnails?: TextValue
}

/** Interface for including ticker text / Интерфейс для включения текста бегущей строки */
export type TextTickerPropsInclude = {
  /** Ticker text / Текст бегущей строки */
  textTicker?: TextValue
}

/** Interface for including today text/ Интерфейс для включения текста "сегодня" */
export type TextTodayPropsInclude = {
  /** Today text/ Текст "сегодня" */
  textToday?: TextValue
}

/** Interface for including unavailable text/ Интерфейс для включения текста недоступности */
export type TextUnavailablePropsInclude = {
  /** Unavailable text for screen readers/ Текст недоступности для программ чтения с экрана */
  textUnavailable?: TextValue
}

/** Interface for including unread state text / Интерфейс для включения текста непрочитанного состояния */
export type TextUnreadPropsInclude = {
  /** Unread state text / Текст непрочитанного состояния */
  textUnread?: TextValue
}

/** Interface for including unread messages text / Интерфейс для включения текста новых сообщений */
export type TextUnreadMessagesPropsInclude = {
  /** Unread messages text / Текст новых сообщений */
  textUnreadMessages?: TextValue
}

/** Interface for including upload success text/ Интерфейс для включения текста успешной загрузки */
export type TextUploadSuccessPropsInclude = {
  /** Upload success text/ Текст успешной загрузки */
  textUploadSuccess?: TextValue
}

/** Interface for including video player text/ Интерфейс для включения текста видеоплеера */
export type TextVideoPropsInclude = {
  /** Accessible video player label/ Доступная подпись видеоплеера */
  textVideo?: TextValue
}

/** Interface for including empty video text/ Интерфейс для включения текста пустого видео */
export type TextVideoEmptyPropsInclude = {
  /** Empty video source text/ Текст при отсутствии источника видео */
  textVideoEmpty?: TextValue
}

/** Interface for including video error text/ Интерфейс для включения текста ошибки видео */
export type TextVideoErrorPropsInclude = {
  /** Video loading error text/ Текст ошибки загрузки видео */
  textVideoError?: TextValue
}

/** Interface for including fullscreen text/ Интерфейс для включения текста полноэкранного режима */
export type TextVideoFullscreenPropsInclude = {
  /** Enter fullscreen text/ Текст входа в полноэкранный режим */
  textVideoFullscreen?: TextValue
}

/** Interface for including exit fullscreen text/ Интерфейс для включения текста выхода из полноэкранного режима */
export type TextVideoFullscreenExitPropsInclude = {
  /** Exit fullscreen text/ Текст выхода из полноэкранного режима */
  textVideoFullscreenExit?: TextValue
}

/** Interface for including video loop text/ Интерфейс для включения текста зацикливания видео */
export type TextVideoLoopPropsInclude = {
  /** Loop playback text/ Текст зацикливания воспроизведения */
  textVideoLoop?: TextValue
}

/** Interface for including video mute text/ Интерфейс для включения текста отключения звука */
export type TextVideoMutePropsInclude = {
  /** Mute audio text/ Текст отключения звука */
  textVideoMute?: TextValue
}

/** Interface for including Picture-in-Picture text/ Интерфейс для включения текста режима картинка-в-картинке */
export type TextVideoPictureInPicturePropsInclude = {
  /** Picture-in-Picture mode text/ Текст режима картинка-в-картинке */
  textVideoPictureInPicture?: TextValue
}

/** Interface for including playback speed text/ Интерфейс для включения текста скорости воспроизведения */
export type TextVideoPlaybackRatePropsInclude = {
  /** Playback speed text/ Текст скорости воспроизведения */
  textVideoPlaybackRate?: TextValue
}

/** Interface for including video seek text/ Интерфейс для включения текста перемотки видео */
export type TextVideoSeekPropsInclude = {
  /** Seek video timeline text/ Текст перемотки шкалы видео */
  textVideoSeek?: TextValue
}

/** Interface for including video unmute text/ Интерфейс для включения текста включения звука */
export type TextVideoUnmutePropsInclude = {
  /** Unmute audio text/ Текст включения звука */
  textVideoUnmute?: TextValue
}

/** Interface for including video volume text/ Интерфейс для включения текста громкости видео */
export type TextVideoVolumePropsInclude = {
  /** Volume control text/ Текст управления громкостью */
  textVideoVolume?: TextValue
}

/** Interface for including view counter text / Интерфейс для включения текста счётчика просмотров */
export type TextViewsCountPropsInclude = {
  /** View counter text / Текст счётчика просмотров */
  textViewsCount?: TextValue
}

/** Interface for including week text/ Интерфейс для включения текста "неделя" */
export type TextWeekPropsInclude = {
  /** Week text/ Текст "неделя" */
  textWeek?: TextValue
}

export type TextWidgetHintPropsInclude = {
  /** Instruction for moving a widget/ Инструкция по перемещению виджета */
  textWidgetHint?: TextValue
}

export type TextWidgetPositionPropsInclude = {
  /** Widget position message/ Сообщение о положении виджета */
  textWidgetPosition?: TextValue
}

export type TextWidgetResizePropsInclude = {
  /** Widget resize text/ Текст изменения размера виджета */
  textWidgetResize?: TextValue
}

export type TextWidgetResizeHintPropsInclude = {
  /** Instruction for changing the size of a widget/ Инструкция по изменению размера виджета */
  textWidgetResizeHint?: TextValue
}

/** Interface for including year text/ Интерфейс для включения текста "год" */
export type TextYearPropsInclude = {
  /** Year text/ Текст "год" */
  textYear?: TextValue
}

/** Interface for including zoomable area text/ Интерфейс для включения текста масштабируемой области */
export type TextZoomAreaPropsInclude = {
  /** Zoomable area text/ Текст масштабируемой области */
  textZoomArea?: TextValue
}

/** Interface for including zoom in text/ Интерфейс для включения текста увеличения */
export type TextZoomInPropsInclude = {
  /** Zoom in text/ Текст увеличения */
  textZoomIn?: TextValue
}

/** Interface for including zoom out text/ Интерфейс для включения текста уменьшения */
export type TextZoomOutPropsInclude = {
  /** Zoom out text/ Текст уменьшения */
  textZoomOut?: TextValue
}

/** Interface for including zoom reset text/ Интерфейс для включения текста сброса масштаба */
export type TextZoomResetPropsInclude = {
  /** Zoom reset text/ Текст сброса масштаба */
  textZoomReset?: TextValue
}

/** Type for including all text properties/ Тип для включения всех текстовых свойств */
export type TextAllPropsInclude = TextActionsPropsInclude
  & TextAddReactionPropsInclude
  & TextAddToCartPropsInclude
  & TextAllDayPropsInclude
  & TextAmPropsInclude
  & TextAttachFilePropsInclude
  & TextBreadcrumbPropsInclude
  & TextCalendarPropsInclude
  & TextCancelPropsInclude
  & TextCarouselPropsInclude
  & TextChangePropsInclude
  & TextCharacterLimitPropsInclude
  & TextCharacterRemainingPropsInclude
  & TextCharacterWordsPropsInclude
  & TextChartLegendPropsInclude
  & TextChartPropsInclude
  & TextChatEmptyPropsInclude
  & TextChatInputPropsInclude
  & TextChatPropsInclude
  & TextChatScrollBottomPropsInclude
  & TextChatThinkingPropsInclude
  & TextChatTypingPropsInclude
  & TextClockPropsInclude
  & TextClosePropsInclude
  & TextCodeSamplePropsInclude
  & TextCommentEmptyPropsInclude
  & TextCompletedPropsInclude
  & TextConfirmPropsInclude
  & TextCopiedClipboardPropsInclude
  & TextCopyPropsInclude
  & TextCopyLinkPropsInclude
  & TextCropPropsInclude
  & TextDayPropsInclude
  & TextDecrementPropsInclude
  & TextEmailPropsInclude
  & TextDeletePropsInclude
  & TextDeleteConfirmPropsInclude
  & TextDislikePropsInclude
  & TextDownloadPropsInclude
  & TextDropzonePropsInclude
  & TextEditPropsInclude
  & TextEndDatePropsInclude
  & TextEnterAddressPropsInclude
  & TextEnterDatePropsInclude
  & TextEnterTimePropsInclude
  & TextEntriesMatchPropsInclude
  & TextErrorPropsInclude
  & TextFavoritePropsInclude
  & TextFileLimitPropsInclude
  & TextFileWordsPropsInclude
  & TextFirstPropsInclude
  & TextGalleryPropsInclude
  & TextGalleryCounterPropsInclude
  & TextHidePropsInclude
  & TextHourPropsInclude
  & TextIncrementPropsInclude
  & TextInfoPropsInclude
  & TextInvalidPhonePropsInclude
  & TextLastPropsInclude
  & TextLikePropsInclude
  & TextLoadingPropsInclude
  & TextLoadingFilePropsInclude
  & TextMapControlsPropsInclude
  & TextMapEmptyPropsInclude
  & TextMapErrorPropsInclude
  & TextMapFitMarkersPropsInclude
  & TextMapFullscreenExitPropsInclude
  & TextMapFullscreenPropsInclude
  & TextMapGeolocationPropsInclude
  & TextMapHybridPropsInclude
  & TextMapPropsInclude
  & TextMapRoadmapPropsInclude
  & TextMapSatellitePropsInclude
  & TextMapScalePropsInclude
  & TextMapSearchPropsInclude
  & TextMapTerrainPropsInclude
  & TextMapTypePropsInclude
  & TextMarkAllReadPropsInclude
  & TextMaxPropsInclude
  & TextMinPropsInclude
  & TextMinutePropsInclude
  & TextMonthPropsInclude
  & TextMorePropsInclude
  & TextMoreEventsPropsInclude
  & TextMorePrevPropsInclude
  & TextNavigationPropsInclude
  & TextNextPropsInclude
  & TextNextMonthPropsInclude
  & TextNoDataPropsInclude
  & TextNoEventsPropsInclude
  & TextNotFoundPropsInclude
  & TextNotIncludedPropsInclude
  & TextNotificationEmptyPropsInclude
  & TextNotificationsPropsInclude
  & TextOkPropsInclude
  & TextPagePropsInclude
  & TextPaginationPropsInclude
  & TextPausePropsInclude
  & TextPdfPropsInclude
  & TextPlayPropsInclude
  & TextPmPropsInclude
  & TextPreviousPropsInclude
  & TextPreviousMonthPropsInclude
  & TextPriceOldPropsInclude
  & TextQuantityPropsInclude
  & TextQuotePropsInclude
  & TextRatingPropsInclude
  & TextReadingTimePropsInclude
  & TextRegeneratePropsInclude
  & TextRemoveQuotePropsInclude
  & TextReplyPropsInclude
  & TextRetryPropsInclude
  & TextRowsPerPagePropsInclude
  & TextSavePropsInclude
  & TextSearchPropsInclude
  & TextSecondPropsInclude
  & TextSelectDatePropsInclude
  & TextSelectItemPropsInclude
  & TextSelectMonthPropsInclude
  & TextSelectPlacePropsInclude
  & TextSelectRangePropsInclude
  & TextSelectTimePropsInclude
  & TextSelectYearPropsInclude
  & TextSendPropsInclude
  & TextSharePropsInclude
  & TextShowPropsInclude
  & TextSlidePropsInclude
  & TextSourcePropsInclude
  & TextStartDatePropsInclude
  & TextStopPropsInclude
  & TextSymbolPropsInclude
  & TextTableOfContentsPropsInclude
  & TextThumbnailsPropsInclude
  & TextTickerPropsInclude
  & TextTodayPropsInclude
  & TextUnavailablePropsInclude
  & TextUnreadPropsInclude
  & TextUnreadMessagesPropsInclude
  & TextUploadSuccessPropsInclude
  & TextVideoEmptyPropsInclude
  & TextVideoErrorPropsInclude
  & TextVideoFullscreenExitPropsInclude
  & TextVideoFullscreenPropsInclude
  & TextVideoLoopPropsInclude
  & TextVideoMutePropsInclude
  & TextVideoPictureInPicturePropsInclude
  & TextVideoPlaybackRatePropsInclude
  & TextVideoPropsInclude
  & TextVideoSeekPropsInclude
  & TextVideoUnmutePropsInclude
  & TextVideoVolumePropsInclude
  & TextViewsCountPropsInclude
  & TextWeekPropsInclude
  & TextWidgetHintPropsInclude
  & TextWidgetPositionPropsInclude
  & TextWidgetResizePropsInclude
  & TextWidgetResizeHintPropsInclude
  & TextYearPropsInclude
  & TextZoomAreaPropsInclude
  & TextZoomInPropsInclude
  & TextZoomOutPropsInclude
  & TextZoomResetPropsInclude