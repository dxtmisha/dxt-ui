// md5:9b0796ad7e06c39925b1553edc237e33 true
/** Text value as string, getter function, or undefined. @keywords text value */
export type TextValue = string | (() => string) | undefined;
/** Available text index keys. @keywords text index */
export type TextIndex = 'actions' | 'am' | 'breadcrumb' | 'cancel' | 'change' | 'characterLimit' | 'characterRemaining' | 'characterWords' | 'close' | 'copiedClipboard' | 'crop' | 'decrement' | 'delete' | 'deleteConfirm' | 'dropzone' | 'edit' | 'entriesMatch' | 'error' | 'first' | 'hide' | 'increment' | 'info' | 'invalidPhone' | 'last' | 'loading' | 'loadingFile' | 'max' | 'min' | 'more' | 'morePrev' | 'navigation' | 'next' | 'notFound' | 'notifications' | 'ok' | 'page' | 'pagination' | 'pdf' | 'pm' | 'previous' | 'retry' | 'rowsPerPage' | 'search' | 'show' | 'slide' | 'symbol' | 'uploadSuccess' | string;
/** Map of all text indexes to text values. @keywords text list */
export type TextList = Record<TextIndex, TextValue>;
export type TextActionsPropsInclude = { textActions?: TextValue; };
export type TextAmPropsInclude = { textAm?: TextValue; };
export type TextBreadcrumbPropsInclude = { textBreadcrumb?: TextValue; };
export type TextCancelPropsInclude = { textCancel?: TextValue; };
export type TextChangePropsInclude = { textChange?: TextValue; };
export type TextCharacterLimitPropsInclude = { textCharacterLimit?: TextValue; };
export type TextCharacterRemainingPropsInclude = { textCharacterRemaining?: TextValue; };
/** Props including plural forms of the character word in GeoIntl.plural format (`one|two|few|many|other|zero`). @keywords character words plural */
export type TextCharacterWordsPropsInclude = { textCharacterWords?: TextValue; };
export type TextClosePropsInclude = { textClose?: TextValue; };
export type TextCopiedClipboardPropsInclude = { textCopiedClipboard?: TextValue; };
export type TextCropPropsInclude = { textCrop?: TextValue; };
export type TextDecrementPropsInclude = { textDecrement?: TextValue; };
export type TextDeletePropsInclude = { textDelete?: TextValue; };
export type TextDeleteConfirmPropsInclude = { textDeleteConfirm?: TextValue; };
export type TextDropzonePropsInclude = { textDropzone?: TextValue; };
export type TextEditPropsInclude = { textEdit?: TextValue; };
export type TextEntriesMatchPropsInclude = { textEntriesMatch?: TextValue; };
export type TextErrorPropsInclude = { textError?: TextValue; };
export type TextFirstPropsInclude = { textFirst?: TextValue; };
export type TextHidePropsInclude = { textHide?: TextValue; };
export type TextIncrementPropsInclude = { textIncrement?: TextValue; };
export type TextInfoPropsInclude = { textInfo?: TextValue; };
export type TextInvalidPhonePropsInclude = { textInvalidPhone?: TextValue; };
export type TextLastPropsInclude = { textLast?: TextValue; };
export type TextLoadingPropsInclude = { textLoading?: TextValue; };
export type TextLoadingFilePropsInclude = { textLoadingFile?: TextValue; };
export type TextMaxPropsInclude = { textMax?: TextValue; };
export type TextMinPropsInclude = { textMin?: TextValue; };
export type TextMorePropsInclude = { textMore?: TextValue; };
export type TextMorePrevPropsInclude = { textMorePrev?: TextValue; };
export type TextNavigationPropsInclude = { textNavigation?: TextValue; };
export type TextNextPropsInclude = { textNext?: TextValue; };
export type TextNotFoundPropsInclude = { textNotFound?: TextValue; };
export type TextNotificationsPropsInclude = { textNotifications?: TextValue; };
export type TextOkPropsInclude = { textOk?: TextValue; };
export type TextPagePropsInclude = { textPage?: TextValue; };
export type TextPaginationPropsInclude = { textPagination?: TextValue; };
export type TextPdfPropsInclude = { textPdf?: TextValue; };
export type TextPmPropsInclude = { textPm?: TextValue; };
export type TextPreviousPropsInclude = { textPrevious?: TextValue; };
export type TextRetryPropsInclude = { textRetry?: TextValue; };
export type TextRowsPerPagePropsInclude = { textRowsPerPage?: TextValue; };
export type TextSearchPropsInclude = { textSearch?: TextValue; };
export type TextShowPropsInclude = { textShow?: TextValue; };
export type TextSlidePropsInclude = { textSlide?: TextValue; };
export type TextSymbolPropsInclude = { textSymbol?: TextValue; };
export type TextUploadSuccessPropsInclude = { textUploadSuccess?: TextValue; };
/** Combined props including all text properties. @keywords text all props include */
export type TextAllPropsInclude = TextActionsPropsInclude & TextAmPropsInclude & TextBreadcrumbPropsInclude & TextCancelPropsInclude & TextChangePropsInclude & TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & TextCharacterWordsPropsInclude & TextClosePropsInclude & TextCopiedClipboardPropsInclude & TextCropPropsInclude & TextDecrementPropsInclude & TextDeletePropsInclude & TextDeleteConfirmPropsInclude & TextDropzonePropsInclude & TextEditPropsInclude & TextEntriesMatchPropsInclude & TextErrorPropsInclude & TextFirstPropsInclude & TextHidePropsInclude & TextIncrementPropsInclude & TextInfoPropsInclude & TextInvalidPhonePropsInclude & TextLastPropsInclude & TextLoadingPropsInclude & TextLoadingFilePropsInclude & TextMaxPropsInclude & TextMinPropsInclude & TextMorePropsInclude & TextMorePrevPropsInclude & TextNavigationPropsInclude & TextNextPropsInclude & TextNotFoundPropsInclude & TextNotificationsPropsInclude & TextOkPropsInclude & TextPagePropsInclude & TextPaginationPropsInclude & TextPdfPropsInclude & TextPmPropsInclude & TextPreviousPropsInclude & TextRetryPropsInclude & TextRowsPerPagePropsInclude & TextSearchPropsInclude & TextShowPropsInclude & TextSlidePropsInclude & TextSymbolPropsInclude & TextUploadSuccessPropsInclude;