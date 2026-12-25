/** Type for text value / Тип для текстового значения */
export type TextValue = string | (() => string) | undefined

/** List of available text indexes / Список доступных индексов текста */
export type TextIndex = 'actions'
  | 'am'
  | 'breadcrumb'
  | 'cancel'
  | 'change'
  | 'characterLimit'
  | 'characterRemaining'
  | 'characterWords'
  | 'close'
  | 'copiedClipboard'
  | 'crop'
  | 'decrement'
  | 'delete'
  | 'deleteConfirm'
  | 'dropzone'
  | 'edit'
  | 'entriesMatch'
  | 'error'
  | 'first'
  | 'hide'
  | 'increment'
  | 'info'
  | 'invalidPhone'
  | 'last'
  | 'loading'
  | 'loadingFile'
  | 'max'
  | 'min'
  | 'more'
  | 'morePrev'
  | 'navigation'
  | 'next'
  | 'notFound'
  | 'notifications'
  | 'ok'
  | 'page'
  | 'pagination'
  | 'pdf'
  | 'pm'
  | 'previous'
  | 'retry'
  | 'rowsPerPage'
  | 'search'
  | 'show'
  | 'slide'
  | 'symbol'
  | 'uploadSuccess'
  | string

/** List of text values/ Список текстовых значений */
export type TextList = Record<TextIndex, TextValue>

/** Interface for including actions text/ Интерфейс для включения текста действий */
export type TextActionsPropsInclude = {
  /** Actions text/ Текст действий */
  textActions?: TextValue
}

/** Interface for including AM text/ Интерфейс для включения текста AM */
export type TextAmPropsInclude = {
  /** AM text/ Текст AM */
  textAm?: TextValue
}

/** Interface for including breadcrumb text/ Интерфейс для включения текста хлебных крошек */
export type TextBreadcrumbPropsInclude = {
  /** Breadcrumb navigation text/ Текст навигации хлебных крошек */
  textBreadcrumb?: TextValue
}

/** Interface for including cancel text/ Интерфейс для включения текста отмены */
export type TextCancelPropsInclude = {
  /** Cancel text/ Текст отмены */
  textCancel?: TextValue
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

/** Interface for including close text/ Интерфейс для включения текста закрытия */
export type TextClosePropsInclude = {
  /** Close text/ Текст закрытия */
  textClose?: TextValue
}

/** Interface for including copied to clipboard text/ Интерфейс для включения текста копирования в буфер */
export type TextCopiedClipboardPropsInclude = {
  /** Copied to the clipboard text/ Текст о копировании в буфер обмена */
  textCopiedClipboard?: TextValue
}

/** Interface for including crop text/ Интерфейс для включения текста кадрирования */
export type TextCropPropsInclude = {
  /** Crop text/ Текст кадрирования */
  textCrop?: TextValue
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

/** Interface for including first text/ Интерфейс для включения текста первой страницы */
export type TextFirstPropsInclude = {
  /** First text/ Текст первой страницы */
  textFirst?: TextValue
}

/** Interface for including hide text/ Интерфейс для включения текста скрытия */
export type TextHidePropsInclude = {
  /** Hide text/ Текст скрытия */
  textHide?: TextValue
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

/** Interface for including more text/ Интерфейс для включения текста "показать еще" */
export type TextMorePropsInclude = {
  /** More text/ Текст "показать еще" */
  textMore?: TextValue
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

/** Interface for including not found text/ Интерфейс для включения текста «ничего не найдено» */
export type TextNotFoundPropsInclude = {
  /** Nothing found text/ Текст о том, что ничего не найдено */
  textNotFound?: TextValue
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

/** Interface for including PDF document text/ Интерфейс для включения текста PDF-документа */
export type TextPdfPropsInclude = {
  /** PDF document text/ Текст PDF-документа */
  textPdf?: TextValue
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

/** Interface for including search text/ Интерфейс для включения текста поиска */
export type TextSearchPropsInclude = {
  /** Search text/ Текст поиска */
  textSearch?: TextValue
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

/** Interface for including symbol text/ Интерфейс для включения текста символа */
export type TextSymbolPropsInclude = {
  /** Symbol text/ Текст символа */
  textSymbol?: TextValue
}

/** Interface for including upload success text/ Интерфейс для включения текста успешной загрузки */
export type TextUploadSuccessPropsInclude = {
  /** Upload success text/ Текст успешной загрузки */
  textUploadSuccess?: TextValue
}

/** Type for including all text properties/ Тип для включения всех текстовых свойств */
export type TextAllPropsInclude = TextActionsPropsInclude
  & TextAmPropsInclude
  & TextBreadcrumbPropsInclude
  & TextCancelPropsInclude
  & TextChangePropsInclude
  & TextCharacterLimitPropsInclude
  & TextCharacterRemainingPropsInclude
  & TextCharacterWordsPropsInclude
  & TextClosePropsInclude
  & TextCopiedClipboardPropsInclude
  & TextCropPropsInclude
  & TextDecrementPropsInclude
  & TextDeletePropsInclude
  & TextDeleteConfirmPropsInclude
  & TextDropzonePropsInclude
  & TextEditPropsInclude
  & TextEntriesMatchPropsInclude
  & TextErrorPropsInclude
  & TextFirstPropsInclude
  & TextHidePropsInclude
  & TextIncrementPropsInclude
  & TextInfoPropsInclude
  & TextInvalidPhonePropsInclude
  & TextLastPropsInclude
  & TextLoadingPropsInclude
  & TextLoadingFilePropsInclude
  & TextMaxPropsInclude
  & TextMinPropsInclude
  & TextMorePropsInclude
  & TextMorePrevPropsInclude
  & TextNavigationPropsInclude
  & TextNextPropsInclude
  & TextNotFoundPropsInclude
  & TextNotificationsPropsInclude
  & TextOkPropsInclude
  & TextPagePropsInclude
  & TextPaginationPropsInclude
  & TextPdfPropsInclude
  & TextPmPropsInclude
  & TextPreviousPropsInclude
  & TextRetryPropsInclude
  & TextRowsPerPagePropsInclude
  & TextSearchPropsInclude
  & TextShowPropsInclude
  & TextSlidePropsInclude
  & TextSymbolPropsInclude
  & TextUploadSuccessPropsInclude
