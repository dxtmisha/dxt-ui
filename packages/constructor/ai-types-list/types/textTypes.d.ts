// md5:f4aea8a201d9f1f33a710ba697c0cd5b true
/** Text value: string, lazy getter function, or undefined. @keywords text value string function undefined */
export type TextValue = string | (() => string) | undefined;
/** Available text index keys. @keywords text index key list locale */
export type TextIndex = 'actions' | 'addReaction' | 'addToCart' | 'allDay' | 'am' | 'attachFile' | 'breadcrumb' | 'calendar' | 'cancel' | 'carousel' | 'change' | 'characterLimit' | 'characterRemaining' | 'characterWords' | 'chart' | 'chartLegend' | 'chat' | 'chatEmpty' | 'chatInput' | 'chatScrollBottom' | 'chatThinking' | 'chatTyping' | 'clock' | 'close' | 'codeSample' | 'commentEmpty' | 'completed' | 'confirm' | 'copiedClipboard' | 'copy' | 'crop' | 'day' | 'decrement' | 'delete' | 'deleteConfirm' | 'dislike' | 'download' | 'dropzone' | 'edit' | 'endDate' | 'enterAddress' | 'enterDate' | 'enterTime' | 'entriesMatch' | 'error' | 'favorite' | 'fileLimit' | 'fileWords' | 'first' | 'gallery' | 'galleryCounter' | 'hide' | 'hour' | 'increment' | 'info' | 'invalidPhone' | 'last' | 'like' | 'loading' | 'loadingFile' | 'map' | 'mapControls' | 'mapEmpty' | 'mapError' | 'mapFitMarkers' | 'mapFullscreen' | 'mapFullscreenExit' | 'mapGeolocation' | 'mapHybrid' | 'mapRoadmap' | 'mapSatellite' | 'mapScale' | 'mapSearch' | 'mapTerrain' | 'mapType' | 'markAllRead' | 'max' | 'min' | 'minute' | 'month' | 'more' | 'moreEvents' | 'morePrev' | 'navigation' | 'next' | 'nextMonth' | 'noData' | 'noEvents' | 'notFound' | 'notificationEmpty' | 'notifications' | 'ok' | 'page' | 'pagination' | 'pause' | 'pdf' | 'play' | 'pm' | 'previous' | 'previousMonth' | 'priceOld' | 'quantity' | 'quote' | 'rating' | 'regenerate' | 'removeQuote' | 'reply' | 'retry' | 'rowsPerPage' | 'save' | 'search' | 'second' | 'selectDate' | 'selectItem' | 'selectMonth' | 'selectPlace' | 'selectRange' | 'selectTime' | 'selectYear' | 'send' | 'show' | 'slide' | 'startDate' | 'stop' | 'symbol' | 'thumbnails' | 'today' | 'unavailable' | 'unread' | 'unreadMessages' | 'uploadSuccess' | 'video' | 'videoEmpty' | 'videoError' | 'videoFullscreen' | 'videoFullscreenExit' | 'videoLoop' | 'videoMute' | 'videoPictureInPicture' | 'videoPlaybackRate' | 'videoSeek' | 'videoUnmute' | 'videoVolume' | 'week' | 'widgetHint' | 'widgetPosition' | 'widgetResize' | 'widgetResizeHint' | 'year' | 'zoomArea' | 'zoomIn' | 'zoomOut' | 'zoomReset' | string;
/** Map of every text index to its text value. @keywords text list record map */
export type TextList = Record<TextIndex, TextValue>;
/** Actions text override. @keywords text actions */
export type TextActionsPropsInclude = {
    /** Actions button text. @keywords text actions */
    textActions?: TextValue;
};
/** Add-reaction text override. @keywords text addReaction reaction */
export type TextAddReactionPropsInclude = {
    /** Add reaction text. @keywords text addReaction reaction */
    textAddReaction?: TextValue;
};
/** Add-to-cart text override. @keywords text addToCart cart */
export type TextAddToCartPropsInclude = {
    /** Add to cart text. @keywords text addToCart cart */
    textAddToCart?: TextValue;
};
/** All-day text override. @keywords text allDay */
export type TextAllDayPropsInclude = {
    /** All-day text. @keywords text allDay */
    textAllDay?: TextValue;
};
/** AM text override. @keywords text am */
export type TextAmPropsInclude = {
    /** AM text. @keywords text am */
    textAm?: TextValue;
};
/** Attach-file text override. @keywords text attachFile file */
export type TextAttachFilePropsInclude = {
    /** Attach file text. @keywords text attachFile file */
    textAttachFile?: TextValue;
};
/** Breadcrumb text override. @keywords text breadcrumb navigation */
export type TextBreadcrumbPropsInclude = {
    /** Breadcrumb navigation text. @keywords text breadcrumb navigation */
    textBreadcrumb?: TextValue;
};
/** Calendar text override. @keywords text calendar */
export type TextCalendarPropsInclude = {
    /** Calendar text. @keywords text calendar */
    textCalendar?: TextValue;
};
/** Cancel text override. @keywords text cancel */
export type TextCancelPropsInclude = {
    /** Cancel text. @keywords text cancel */
    textCancel?: TextValue;
};
/** Carousel text override. @keywords text carousel */
export type TextCarouselPropsInclude = {
    /** Carousel text. @keywords text carousel */
    textCarousel?: TextValue;
};
/** Change text override. @keywords text change */
export type TextChangePropsInclude = {
    /** Change text. @keywords text change */
    textChange?: TextValue;
};
/** Character-limit text override. @keywords text characterLimit */
export type TextCharacterLimitPropsInclude = {
    /** Character limit exceeded text. @keywords text characterLimit */
    textCharacterLimit?: TextValue;
};
/** Remaining-characters text override. @keywords text characterRemaining */
export type TextCharacterRemainingPropsInclude = {
    /** Remaining characters text. @keywords text characterRemaining */
    textCharacterRemaining?: TextValue;
};
/** Plural forms of the word "character" in the `GeoIntl.plural` format (`one|two|few|many|other|zero`). @keywords text characterWords plural */
export type TextCharacterWordsPropsInclude = {
    /** Plural forms of "character" in `GeoIntl.plural` format (`one|two|few|many|other|zero`). @keywords text characterWords plural */
    textCharacterWords?: TextValue;
};
/** Accessible chart name override. @keywords text chart */
export type TextChartPropsInclude = {
    /** Accessible chart name. @keywords text chart */
    textChart?: TextValue;
};
/** Accessible chart legend name override. @keywords text chartLegend legend */
export type TextChartLegendPropsInclude = {
    /** Accessible chart legend name. @keywords text chartLegend legend */
    textChartLegend?: TextValue;
};
/** Accessible chat region name override. @keywords text chat */
export type TextChatPropsInclude = {
    /** Accessible chat region name. @keywords text chat */
    textChat?: TextValue;
};
/** Empty conversation list text override. @keywords text chatEmpty conversation */
export type TextChatEmptyPropsInclude = {
    /** Empty conversation list text. @keywords text chatEmpty conversation */
    textChatEmpty?: TextValue;
};
/** Chat input placeholder and accessible label override. @keywords text chatInput input */
export type TextChatInputPropsInclude = {
    /** Placeholder and accessible label of chat input. @keywords text chatInput input */
    textChatInput?: TextValue;
};
/** Scroll-to-latest-messages text override. @keywords text chatScrollBottom scroll */
export type TextChatScrollBottomPropsInclude = {
    /** Scroll to latest messages text. @keywords text chatScrollBottom scroll */
    textChatScrollBottom?: TextValue;
};
/** AI thinking status text override. @keywords text chatThinking ai thinking */
export type TextChatThinkingPropsInclude = {
    /** Thinking status text. @keywords text chatThinking ai thinking */
    textChatThinking?: TextValue;
};
/** Typing status text override. @keywords text chatTyping typing */
export type TextChatTypingPropsInclude = {
    /** Typing status text. @keywords text chatTyping typing */
    textChatTyping?: TextValue;
};
/** Clock text override. @keywords text clock */
export type TextClockPropsInclude = {
    /** Clock text. @keywords text clock */
    textClock?: TextValue;
};
/** Close text override. @keywords text close */
export type TextClosePropsInclude = {
    /** Close text. @keywords text close */
    textClose?: TextValue;
};
/** Accessible code block name override. @keywords text codeSample code */
export type TextCodeSamplePropsInclude = {
    /** Accessible name of a code block. @keywords text codeSample code */
    textCodeSample?: TextValue;
};
/** Empty comment list text override. @keywords text commentEmpty comment */
export type TextCommentEmptyPropsInclude = {
    /** Empty comment list text. @keywords text commentEmpty comment */
    textCommentEmpty?: TextValue;
};
/** Completed status text override. @keywords text completed status */
export type TextCompletedPropsInclude = {
    /** Completed status text. @keywords text completed status */
    textCompleted?: TextValue;
};
/** Confirm action text override. @keywords text confirm */
export type TextConfirmPropsInclude = {
    /** Confirm action text. @keywords text confirm */
    textConfirm?: TextValue;
};
/** Copied-to-clipboard text override. @keywords text copiedClipboard clipboard */
export type TextCopiedClipboardPropsInclude = {
    /** Copied to the clipboard text. @keywords text copiedClipboard clipboard */
    textCopiedClipboard?: TextValue;
};
/** Copy text override. @keywords text copy */
export type TextCopyPropsInclude = {
    /** Copy text. @keywords text copy */
    textCopy?: TextValue;
};
/** Crop text override. @keywords text crop */
export type TextCropPropsInclude = {
    /** Crop text. @keywords text crop */
    textCrop?: TextValue;
};
/** Day text override. @keywords text day */
export type TextDayPropsInclude = {
    /** Day text. @keywords text day */
    textDay?: TextValue;
};
/** Decrement text override. @keywords text decrement */
export type TextDecrementPropsInclude = {
    /** Text for decreasing value. @keywords text decrement */
    textDecrement?: TextValue;
};
/** Delete text override. @keywords text delete */
export type TextDeletePropsInclude = {
    /** Delete text. @keywords text delete */
    textDelete?: TextValue;
};
/** Delete confirmation text override. @keywords text deleteConfirm */
export type TextDeleteConfirmPropsInclude = {
    /** Delete confirmation text. @keywords text deleteConfirm */
    textDeleteConfirm?: TextValue;
};
/** Dislike action text override. @keywords text dislike */
export type TextDislikePropsInclude = {
    /** Dislike action text. @keywords text dislike */
    textDislike?: TextValue;
};
/** Download text override. @keywords text download */
export type TextDownloadPropsInclude = {
    /** Download text. @keywords text download */
    textDownload?: TextValue;
};
/** Dropzone text override. @keywords text dropzone upload */
export type TextDropzonePropsInclude = {
    /** Dropzone text. @keywords text dropzone upload */
    textDropzone?: TextValue;
};
/** Edit text override. @keywords text edit */
export type TextEditPropsInclude = {
    /** Edit text. @keywords text edit */
    textEdit?: TextValue;
};
/** End date text override. @keywords text endDate date */
export type TextEndDatePropsInclude = {
    /** End date text. @keywords text endDate date */
    textEndDate?: TextValue;
};
/** Enter address text override. @keywords text enterAddress address */
export type TextEnterAddressPropsInclude = {
    /** Enter address text. @keywords text enterAddress address */
    textEnterAddress?: TextValue;
};
/** Enter date text override. @keywords text enterDate date */
export type TextEnterDatePropsInclude = {
    /** Enter date text. @keywords text enterDate date */
    textEnterDate?: TextValue;
};
/** Enter time text override. @keywords text enterTime time */
export type TextEnterTimePropsInclude = {
    /** Enter time text. @keywords text enterTime time */
    textEnterTime?: TextValue;
};
/** Entries match/mismatch text override. @keywords text entriesMatch match */
export type TextEntriesMatchPropsInclude = {
    /** Entries match/mismatch text. @keywords text entriesMatch match */
    textEntriesMatch?: TextValue;
};
/** Error text override. @keywords text error */
export type TextErrorPropsInclude = {
    /** Error text. @keywords text error */
    textError?: TextValue;
};
/** Favorite action text override. @keywords text favorite */
export type TextFavoritePropsInclude = {
    /** Favorite action text. @keywords text favorite */
    textFavorite?: TextValue;
};
/** File limit reached text override. @keywords text fileLimit file */
export type TextFileLimitPropsInclude = {
    /** File limit reached text. @keywords text fileLimit file */
    textFileLimit?: TextValue;
};
/** Plural forms of the word "file" in the `GeoIntl.plural` format (`one|two|few|many|other|zero`). @keywords text fileWords plural */
export type TextFileWordsPropsInclude = {
    /** Plural forms of "file" in `GeoIntl.plural` format (`one|two|few|many|other|zero`). @keywords text fileWords plural */
    textFileWords?: TextValue;
};
/** First-page text override. @keywords text first page */
export type TextFirstPropsInclude = {
    /** First page text. @keywords text first page */
    textFirst?: TextValue;
};
/** Gallery text override. @keywords text gallery */
export type TextGalleryPropsInclude = {
    /** Gallery text. @keywords text gallery */
    textGallery?: TextValue;
};
/** Gallery counter text override. @keywords text galleryCounter */
export type TextGalleryCounterPropsInclude = {
    /** Gallery counter text. @keywords text galleryCounter */
    textGalleryCounter?: TextValue;
};
/** Hide text override. @keywords text hide */
export type TextHidePropsInclude = {
    /** Hide text. @keywords text hide */
    textHide?: TextValue;
};
/** Hour text override. @keywords text hour */
export type TextHourPropsInclude = {
    /** Hour text. @keywords text hour */
    textHour?: TextValue;
};
/** Increment text override. @keywords text increment */
export type TextIncrementPropsInclude = {
    /** Text for increasing value. @keywords text increment */
    textIncrement?: TextValue;
};
/** Range info text override. @keywords text info */
export type TextInfoPropsInclude = {
    /** Range info text. @keywords text info */
    textInfo?: TextValue;
};
/** Invalid phone text override. @keywords text invalidPhone phone */
export type TextInvalidPhonePropsInclude = {
    /** Invalid phone text. @keywords text invalidPhone phone */
    textInvalidPhone?: TextValue;
};
/** Last-page text override. @keywords text last page */
export type TextLastPropsInclude = {
    /** Last page text. @keywords text last page */
    textLast?: TextValue;
};
/** Like action text override. @keywords text like */
export type TextLikePropsInclude = {
    /** Like action text. @keywords text like */
    textLike?: TextValue;
};
/** Loading text override. @keywords text loading */
export type TextLoadingPropsInclude = {
    /** Loading text. @keywords text loading */
    textLoading?: TextValue;
};
/** Loading file text override. @keywords text loadingFile */
export type TextLoadingFilePropsInclude = {
    /** Loading file text. @keywords text loadingFile */
    textLoadingFile?: TextValue;
};
/** Accessible map label override. @keywords text map */
export type TextMapPropsInclude = {
    /** Accessible map label. @keywords text map */
    textMap?: TextValue;
};
/** Accessible map controls label override. @keywords text mapControls */
export type TextMapControlsPropsInclude = {
    /** Accessible map controls label. @keywords text mapControls */
    textMapControls?: TextValue;
};
/** Empty map text override. @keywords text mapEmpty */
export type TextMapEmptyPropsInclude = {
    /** Empty map state text. @keywords text mapEmpty */
    textMapEmpty?: TextValue;
};
/** Map loading error text override. @keywords text mapError */
export type TextMapErrorPropsInclude = {
    /** Map loading error text. @keywords text mapError */
    textMapError?: TextValue;
};
/** Fit-all-markers button text override. @keywords text mapFitMarkers */
export type TextMapFitMarkersPropsInclude = {
    /** Fit all markers button text. @keywords text mapFitMarkers */
    textMapFitMarkers?: TextValue;
};
/** Enter map fullscreen text override. @keywords text mapFullscreen */
export type TextMapFullscreenPropsInclude = {
    /** Enter map fullscreen text. @keywords text mapFullscreen */
    textMapFullscreen?: TextValue;
};
/** Exit map fullscreen text override. @keywords text mapFullscreenExit */
export type TextMapFullscreenExitPropsInclude = {
    /** Exit map fullscreen text. @keywords text mapFullscreenExit */
    textMapFullscreenExit?: TextValue;
};
/** Geolocation button text override. @keywords text mapGeolocation */
export type TextMapGeolocationPropsInclude = {
    /** Locate current user position text. @keywords text mapGeolocation */
    textMapGeolocation?: TextValue;
};
/** Hybrid map layer label override. @keywords text mapHybrid */
export type TextMapHybridPropsInclude = {
    /** Hybrid map layer label. @keywords text mapHybrid */
    textMapHybrid?: TextValue;
};
/** Roadmap layer label override. @keywords text mapRoadmap */
export type TextMapRoadmapPropsInclude = {
    /** Roadmap layer label. @keywords text mapRoadmap */
    textMapRoadmap?: TextValue;
};
/** Satellite layer label override. @keywords text mapSatellite */
export type TextMapSatellitePropsInclude = {
    /** Satellite layer label. @keywords text mapSatellite */
    textMapSatellite?: TextValue;
};
/** Accessible map scale bar label override. @keywords text mapScale */
export type TextMapScalePropsInclude = {
    /** Accessible map scale bar label. @keywords text mapScale */
    textMapScale?: TextValue;
};
/** Map search placeholder and label override. @keywords text mapSearch */
export type TextMapSearchPropsInclude = {
    /** Accessible map search placeholder and label. @keywords text mapSearch */
    textMapSearch?: TextValue;
};
/** Terrain layer label override. @keywords text mapTerrain */
export type TextMapTerrainPropsInclude = {
    /** Terrain layer label. @keywords text mapTerrain */
    textMapTerrain?: TextValue;
};
/** Map type switcher label override. @keywords text mapType */
export type TextMapTypePropsInclude = {
    /** Map type switcher label. @keywords text mapType */
    textMapType?: TextValue;
};
/** Mark-all-as-read text override. @keywords text markAllRead */
export type TextMarkAllReadPropsInclude = {
    /** Mark all as read text. @keywords text markAllRead */
    textMarkAllRead?: TextValue;
};
/** Maximum text override. @keywords text max */
export type TextMaxPropsInclude = {
    /** Maximum text. @keywords text max */
    textMax?: TextValue;
};
/** Minimum text override. @keywords text min */
export type TextMinPropsInclude = {
    /** Minimum text. @keywords text min */
    textMin?: TextValue;
};
/** Minute text override. @keywords text minute */
export type TextMinutePropsInclude = {
    /** Minute text. @keywords text minute */
    textMinute?: TextValue;
};
/** Month text override. @keywords text month */
export type TextMonthPropsInclude = {
    /** Month text. @keywords text month */
    textMonth?: TextValue;
};
/** "More" text override. @keywords text more */
export type TextMorePropsInclude = {
    /** "More" text. @keywords text more */
    textMore?: TextValue;
};
/** Overflow events text template with `[count]` placeholder. @keywords text moreEvents count */
export type TextMoreEventsPropsInclude = {
    /** More events text template with `[count]` placeholder. @keywords text moreEvents count */
    textMoreEvents?: TextValue;
};
/** More-previous text override. @keywords text morePrev */
export type TextMorePrevPropsInclude = {
    /** More previous text. @keywords text morePrev */
    textMorePrev?: TextValue;
};
/** Navigation landmark text override. @keywords text navigation */
export type TextNavigationPropsInclude = {
    /** Navigation landmark text. @keywords text navigation */
    textNavigation?: TextValue;
};
/** Next text override. @keywords text next */
export type TextNextPropsInclude = {
    /** Next text. @keywords text next */
    textNext?: TextValue;
};
/** Next-month text override. @keywords text nextMonth */
export type TextNextMonthPropsInclude = {
    /** Next month text. @keywords text nextMonth */
    textNextMonth?: TextValue;
};
/** "No data" text override. @keywords text noData */
export type TextNoDataPropsInclude = {
    /** "No data" text. @keywords text noData */
    textNoData?: TextValue;
};
/** "No events" text override. @keywords text noEvents */
export type TextNoEventsPropsInclude = {
    /** "No events" text. @keywords text noEvents */
    textNoEvents?: TextValue;
};
/** "Nothing found" text override. @keywords text notFound */
export type TextNotFoundPropsInclude = {
    /** Nothing found text. @keywords text notFound */
    textNotFound?: TextValue;
};
/** Empty notification list text override. @keywords text notificationEmpty */
export type TextNotificationEmptyPropsInclude = {
    /** Empty notification list text. @keywords text notificationEmpty */
    textNotificationEmpty?: TextValue;
};
/** Notifications text override. @keywords text notifications */
export type TextNotificationsPropsInclude = {
    /** Notifications text. @keywords text notifications */
    textNotifications?: TextValue;
};
/** OK text override. @keywords text ok */
export type TextOkPropsInclude = {
    /** OK text. @keywords text ok */
    textOk?: TextValue;
};
/** Page text override. @keywords text page */
export type TextPagePropsInclude = {
    /** Page text. @keywords text page */
    textPage?: TextValue;
};
/** Pagination text override. @keywords text pagination */
export type TextPaginationPropsInclude = {
    /** Pagination text. @keywords text pagination */
    textPagination?: TextValue;
};
/** Pause text override. @keywords text pause */
export type TextPausePropsInclude = {
    /** Pause text. @keywords text pause */
    textPause?: TextValue;
};
/** PDF document text override. @keywords text pdf */
export type TextPdfPropsInclude = {
    /** PDF document text. @keywords text pdf */
    textPdf?: TextValue;
};
/** Play text override. @keywords text play */
export type TextPlayPropsInclude = {
    /** Play text. @keywords text play */
    textPlay?: TextValue;
};
/** PM text override. @keywords text pm */
export type TextPmPropsInclude = {
    /** PM text. @keywords text pm */
    textPm?: TextValue;
};
/** Previous text override. @keywords text previous */
export type TextPreviousPropsInclude = {
    /** Previous text. @keywords text previous */
    textPrevious?: TextValue;
};
/** Previous-month text override. @keywords text previousMonth */
export type TextPreviousMonthPropsInclude = {
    /** Previous month text. @keywords text previousMonth */
    textPreviousMonth?: TextValue;
};
/** Old price text for screen readers override. @keywords text priceOld */
export type TextPriceOldPropsInclude = {
    /** Old price text for screen readers. @keywords text priceOld */
    textPriceOld?: TextValue;
};
/** Quantity text override. @keywords text quantity */
export type TextQuantityPropsInclude = {
    /** Quantity text. @keywords text quantity */
    textQuantity?: TextValue;
};
/** Quote action text override. @keywords text quote */
export type TextQuotePropsInclude = {
    /** Quote action text. @keywords text quote */
    textQuote?: TextValue;
};
/** Rating text template with `[value]` and `[max]` placeholders. @keywords text rating value max */
export type TextRatingPropsInclude = {
    /** Rating text with `[value]` and `[max]` placeholders. @keywords text rating value max */
    textRating?: TextValue;
};
/** Regenerate-response action text override. @keywords text regenerate */
export type TextRegeneratePropsInclude = {
    /** Regenerate response action text. @keywords text regenerate */
    textRegenerate?: TextValue;
};
/** Remove-quote action text override. @keywords text removeQuote */
export type TextRemoveQuotePropsInclude = {
    /** Remove quote action text. @keywords text removeQuote */
    textRemoveQuote?: TextValue;
};
/** Reply action text override. @keywords text reply */
export type TextReplyPropsInclude = {
    /** Reply action text. @keywords text reply */
    textReply?: TextValue;
};
/** Retry text override. @keywords text retry */
export type TextRetryPropsInclude = {
    /** Retry text. @keywords text retry */
    textRetry?: TextValue;
};
/** Rows-per-page text override. @keywords text rowsPerPage */
export type TextRowsPerPagePropsInclude = {
    /** Rows per page text. @keywords text rowsPerPage */
    textRowsPerPage?: TextValue;
};
/** Save text override. @keywords text save */
export type TextSavePropsInclude = {
    /** Save text. @keywords text save */
    textSave?: TextValue;
};
/** Search text override. @keywords text search */
export type TextSearchPropsInclude = {
    /** Search text. @keywords text search */
    textSearch?: TextValue;
};
/** Second text override. @keywords text second */
export type TextSecondPropsInclude = {
    /** Second text. @keywords text second */
    textSecond?: TextValue;
};
/** Select-date text override. @keywords text selectDate */
export type TextSelectDatePropsInclude = {
    /** Select date text. @keywords text selectDate */
    textSelectDate?: TextValue;
};
/** Select-item text override. @keywords text selectItem */
export type TextSelectItemPropsInclude = {
    /** Select item text. @keywords text selectItem */
    textSelectItem?: TextValue;
};
/** Select-month text override. @keywords text selectMonth */
export type TextSelectMonthPropsInclude = {
    /** Select month text. @keywords text selectMonth */
    textSelectMonth?: TextValue;
};
/** Select-place text override. @keywords text selectPlace */
export type TextSelectPlacePropsInclude = {
    /** Select place text. @keywords text selectPlace */
    textSelectPlace?: TextValue;
};
/** Select-range text override. @keywords text selectRange */
export type TextSelectRangePropsInclude = {
    /** Select range text. @keywords text selectRange */
    textSelectRange?: TextValue;
};
/** Select-time text override. @keywords text selectTime */
export type TextSelectTimePropsInclude = {
    /** Select time text. @keywords text selectTime */
    textSelectTime?: TextValue;
};
/** Select-year text override. @keywords text selectYear */
export type TextSelectYearPropsInclude = {
    /** Select year text. @keywords text selectYear */
    textSelectYear?: TextValue;
};
/** Send action text override. @keywords text send */
export type TextSendPropsInclude = {
    /** Send action text. @keywords text send */
    textSend?: TextValue;
};
/** Show text override. @keywords text show */
export type TextShowPropsInclude = {
    /** Show text. @keywords text show */
    textShow?: TextValue;
};
/** Slide text override. @keywords text slide */
export type TextSlidePropsInclude = {
    /** Slide text. @keywords text slide */
    textSlide?: TextValue;
};
/** Start date text override. @keywords text startDate */
export type TextStartDatePropsInclude = {
    /** Start date text. @keywords text startDate */
    textStartDate?: TextValue;
};
/** Stop action text override. @keywords text stop */
export type TextStopPropsInclude = {
    /** Stop action text. @keywords text stop */
    textStop?: TextValue;
};
/** Symbol text override. @keywords text symbol */
export type TextSymbolPropsInclude = {
    /** Symbol text. @keywords text symbol */
    textSymbol?: TextValue;
};
/** Thumbnails text override. @keywords text thumbnails */
export type TextThumbnailsPropsInclude = {
    /** Thumbnails text. @keywords text thumbnails */
    textThumbnails?: TextValue;
};
/** "Today" text override. @keywords text today */
export type TextTodayPropsInclude = {
    /** Today text. @keywords text today */
    textToday?: TextValue;
};
/** Unavailable text for screen readers override. @keywords text unavailable */
export type TextUnavailablePropsInclude = {
    /** Unavailable text for screen readers. @keywords text unavailable */
    textUnavailable?: TextValue;
};
/** Unread state text override. @keywords text unread */
export type TextUnreadPropsInclude = {
    /** Unread state text. @keywords text unread */
    textUnread?: TextValue;
};
/** Unread messages text override. @keywords text unreadMessages */
export type TextUnreadMessagesPropsInclude = {
    /** Unread messages text. @keywords text unreadMessages */
    textUnreadMessages?: TextValue;
};
/** Upload success text override. @keywords text uploadSuccess */
export type TextUploadSuccessPropsInclude = {
    /** Upload success text. @keywords text uploadSuccess */
    textUploadSuccess?: TextValue;
};
/** Accessible video player label override. @keywords text video */
export type TextVideoPropsInclude = {
    /** Accessible video player label. @keywords text video */
    textVideo?: TextValue;
};
/** Empty video source text override. @keywords text videoEmpty */
export type TextVideoEmptyPropsInclude = {
    /** Empty video source text. @keywords text videoEmpty */
    textVideoEmpty?: TextValue;
};
/** Video loading error text override. @keywords text videoError */
export type TextVideoErrorPropsInclude = {
    /** Video loading error text. @keywords text videoError */
    textVideoError?: TextValue;
};
/** Enter video fullscreen text override. @keywords text videoFullscreen */
export type TextVideoFullscreenPropsInclude = {
    /** Enter fullscreen text. @keywords text videoFullscreen */
    textVideoFullscreen?: TextValue;
};
/** Exit video fullscreen text override. @keywords text videoFullscreenExit */
export type TextVideoFullscreenExitPropsInclude = {
    /** Exit fullscreen text. @keywords text videoFullscreenExit */
    textVideoFullscreenExit?: TextValue;
};
/** Video loop playback text override. @keywords text videoLoop */
export type TextVideoLoopPropsInclude = {
    /** Loop playback text. @keywords text videoLoop */
    textVideoLoop?: TextValue;
};
/** Video mute audio text override. @keywords text videoMute */
export type TextVideoMutePropsInclude = {
    /** Mute audio text. @keywords text videoMute */
    textVideoMute?: TextValue;
};
/** Picture-in-Picture mode text override. @keywords text videoPictureInPicture */
export type TextVideoPictureInPicturePropsInclude = {
    /** Picture-in-Picture mode text. @keywords text videoPictureInPicture */
    textVideoPictureInPicture?: TextValue;
};
/** Playback speed text override. @keywords text videoPlaybackRate */
export type TextVideoPlaybackRatePropsInclude = {
    /** Playback speed text. @keywords text videoPlaybackRate */
    textVideoPlaybackRate?: TextValue;
};
/** Video timeline seek text override. @keywords text videoSeek */
export type TextVideoSeekPropsInclude = {
    /** Seek video timeline text. @keywords text videoSeek */
    textVideoSeek?: TextValue;
};
/** Video unmute audio text override. @keywords text videoUnmute */
export type TextVideoUnmutePropsInclude = {
    /** Unmute audio text. @keywords text videoUnmute */
    textVideoUnmute?: TextValue;
};
/** Video volume control text override. @keywords text videoVolume */
export type TextVideoVolumePropsInclude = {
    /** Volume control text. @keywords text videoVolume */
    textVideoVolume?: TextValue;
};
/** Week text override. @keywords text week */
export type TextWeekPropsInclude = {
    /** Week text. @keywords text week */
    textWeek?: TextValue;
};
/** Instruction for moving a widget. @keywords text widgetHint */
export type TextWidgetHintPropsInclude = {
    /** Instruction for moving a widget. @keywords text widgetHint */
    textWidgetHint?: TextValue;
};
/** Widget position message. @keywords text widgetPosition */
export type TextWidgetPositionPropsInclude = {
    /** Widget position message. @keywords text widgetPosition */
    textWidgetPosition?: TextValue;
};
/** Widget resize text. @keywords text widgetResize */
export type TextWidgetResizePropsInclude = {
    /** Widget resize text. @keywords text widgetResize */
    textWidgetResize?: TextValue;
};
/** Instruction for changing a widget's size. @keywords text widgetResizeHint */
export type TextWidgetResizeHintPropsInclude = {
    /** Instruction for changing the size of a widget. @keywords text widgetResizeHint */
    textWidgetResizeHint?: TextValue;
};
/** Year text override. @keywords text year */
export type TextYearPropsInclude = {
    /** Year text. @keywords text year */
    textYear?: TextValue;
};
/** Zoomable area text override. @keywords text zoomArea */
export type TextZoomAreaPropsInclude = {
    /** Zoomable area text. @keywords text zoomArea */
    textZoomArea?: TextValue;
};
/** Zoom-in text override. @keywords text zoomIn */
export type TextZoomInPropsInclude = {
    /** Zoom in text. @keywords text zoomIn */
    textZoomIn?: TextValue;
};
/** Zoom-out text override. @keywords text zoomOut */
export type TextZoomOutPropsInclude = {
    /** Zoom out text. @keywords text zoomOut */
    textZoomOut?: TextValue;
};
/** Zoom-reset text override. @keywords text zoomReset */
export type TextZoomResetPropsInclude = {
    /** Zoom reset text. @keywords text zoomReset */
    textZoomReset?: TextValue;
};
/** Combined intersection of every text override props type. @keywords text all props include */
export type TextAllPropsInclude = TextActionsPropsInclude & TextAddReactionPropsInclude & TextAddToCartPropsInclude & TextAllDayPropsInclude & TextAmPropsInclude & TextAttachFilePropsInclude & TextBreadcrumbPropsInclude & TextCalendarPropsInclude & TextCancelPropsInclude & TextCarouselPropsInclude & TextChangePropsInclude & TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & TextCharacterWordsPropsInclude & TextChartLegendPropsInclude & TextChartPropsInclude & TextChatEmptyPropsInclude & TextChatInputPropsInclude & TextChatPropsInclude & TextChatScrollBottomPropsInclude & TextChatThinkingPropsInclude & TextChatTypingPropsInclude & TextClockPropsInclude & TextClosePropsInclude & TextCodeSamplePropsInclude & TextCommentEmptyPropsInclude & TextCompletedPropsInclude & TextConfirmPropsInclude & TextCopiedClipboardPropsInclude & TextCopyPropsInclude & TextCropPropsInclude & TextDayPropsInclude & TextDecrementPropsInclude & TextDeletePropsInclude & TextDeleteConfirmPropsInclude & TextDislikePropsInclude & TextDownloadPropsInclude & TextDropzonePropsInclude & TextEditPropsInclude & TextEndDatePropsInclude & TextEnterAddressPropsInclude & TextEnterDatePropsInclude & TextEnterTimePropsInclude & TextEntriesMatchPropsInclude & TextErrorPropsInclude & TextFavoritePropsInclude & TextFileLimitPropsInclude & TextFileWordsPropsInclude & TextFirstPropsInclude & TextGalleryPropsInclude & TextGalleryCounterPropsInclude & TextHidePropsInclude & TextHourPropsInclude & TextIncrementPropsInclude & TextInfoPropsInclude & TextInvalidPhonePropsInclude & TextLastPropsInclude & TextLikePropsInclude & TextLoadingPropsInclude & TextLoadingFilePropsInclude & TextMapControlsPropsInclude & TextMapEmptyPropsInclude & TextMapErrorPropsInclude & TextMapFitMarkersPropsInclude & TextMapFullscreenExitPropsInclude & TextMapFullscreenPropsInclude & TextMapGeolocationPropsInclude & TextMapHybridPropsInclude & TextMapPropsInclude & TextMapRoadmapPropsInclude & TextMapSatellitePropsInclude & TextMapScalePropsInclude & TextMapSearchPropsInclude & TextMapTerrainPropsInclude & TextMapTypePropsInclude & TextMarkAllReadPropsInclude & TextMaxPropsInclude & TextMinPropsInclude & TextMinutePropsInclude & TextMonthPropsInclude & TextMorePropsInclude & TextMoreEventsPropsInclude & TextMorePrevPropsInclude & TextNavigationPropsInclude & TextNextPropsInclude & TextNextMonthPropsInclude & TextNoDataPropsInclude & TextNoEventsPropsInclude & TextNotFoundPropsInclude & TextNotificationEmptyPropsInclude & TextNotificationsPropsInclude & TextOkPropsInclude & TextPagePropsInclude & TextPaginationPropsInclude & TextPausePropsInclude & TextPdfPropsInclude & TextPlayPropsInclude & TextPmPropsInclude & TextPreviousPropsInclude & TextPreviousMonthPropsInclude & TextPriceOldPropsInclude & TextQuantityPropsInclude & TextQuotePropsInclude & TextRatingPropsInclude & TextRegeneratePropsInclude & TextRemoveQuotePropsInclude & TextReplyPropsInclude & TextRetryPropsInclude & TextRowsPerPagePropsInclude & TextSavePropsInclude & TextSearchPropsInclude & TextSecondPropsInclude & TextSelectDatePropsInclude & TextSelectItemPropsInclude & TextSelectMonthPropsInclude & TextSelectPlacePropsInclude & TextSelectRangePropsInclude & TextSelectTimePropsInclude & TextSelectYearPropsInclude & TextSendPropsInclude & TextShowPropsInclude & TextSlidePropsInclude & TextStartDatePropsInclude & TextStopPropsInclude & TextSymbolPropsInclude & TextThumbnailsPropsInclude & TextTodayPropsInclude & TextUnavailablePropsInclude & TextUnreadPropsInclude & TextUnreadMessagesPropsInclude & TextUploadSuccessPropsInclude & TextVideoEmptyPropsInclude & TextVideoErrorPropsInclude & TextVideoFullscreenExitPropsInclude & TextVideoFullscreenPropsInclude & TextVideoLoopPropsInclude & TextVideoMutePropsInclude & TextVideoPictureInPicturePropsInclude & TextVideoPlaybackRatePropsInclude & TextVideoPropsInclude & TextVideoSeekPropsInclude & TextVideoUnmutePropsInclude & TextVideoVolumePropsInclude & TextWeekPropsInclude & TextWidgetHintPropsInclude & TextWidgetPositionPropsInclude & TextWidgetResizePropsInclude & TextWidgetResizeHintPropsInclude & TextYearPropsInclude & TextZoomAreaPropsInclude & TextZoomInPropsInclude & TextZoomOutPropsInclude & TextZoomResetPropsInclude;