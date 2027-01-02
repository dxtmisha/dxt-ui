// md5:a05ecdb615749478d4e25bb9586398ee true
export type TextValue = string | (() => string) | undefined;
/** Text keys supported across components; open-ended with `string`. @keywords text keys i18n */
export type TextIndex = 'actions' | 'addReaction' | 'addToCart' | 'allDay' | 'am' | 'attachFile' | 'breadcrumb' | 'calendar' | 'cancel' | 'carousel' | 'change' | 'characterLimit' | 'characterRemaining' | 'characterWords' | 'chart' | 'chartLegend' | 'chat' | 'chatEmpty' | 'chatInput' | 'chatScrollBottom' | 'chatThinking' | 'chatTyping' | 'clock' | 'close' | 'codeSample' | 'commentEmpty' | 'completed' | 'confirm' | 'copiedClipboard' | 'copy' | 'copyLink' | 'crop' | 'day' | 'decrement' | 'delete' | 'deleteConfirm' | 'dislike' | 'download' | 'dropzone' | 'edit' | 'email' | 'endDate' | 'enterAddress' | 'enterDate' | 'enterTime' | 'entriesMatch' | 'error' | 'favorite' | 'fileLimit' | 'fileWords' | 'first' | 'gallery' | 'galleryCounter' | 'hide' | 'hour' | 'increment' | 'info' | 'invalidPhone' | 'last' | 'like' | 'loading' | 'loadingFile' | 'map' | 'mapControls' | 'mapEmpty' | 'mapError' | 'mapFitMarkers' | 'mapFullscreen' | 'mapFullscreenExit' | 'mapGeolocation' | 'mapHybrid' | 'mapRoadmap' | 'mapSatellite' | 'mapScale' | 'mapSearch' | 'mapTerrain' | 'mapType' | 'markAllRead' | 'max' | 'min' | 'minute' | 'month' | 'more' | 'moreEvents' | 'morePrev' | 'navigation' | 'next' | 'nextMonth' | 'noData' | 'noEvents' | 'notFound' | 'notIncluded' | 'notificationEmpty' | 'notifications' | 'ok' | 'page' | 'pagination' | 'pause' | 'pdf' | 'play' | 'pm' | 'previous' | 'previousMonth' | 'priceOld' | 'quantity' | 'quote' | 'rating' | 'readingTime' | 'regenerate' | 'removeQuote' | 'reply' | 'retry' | 'rowsPerPage' | 'save' | 'search' | 'second' | 'selectDate' | 'selectItem' | 'selectMonth' | 'selectPlace' | 'selectRange' | 'selectTime' | 'selectYear' | 'send' | 'share' | 'show' | 'slide' | 'source' | 'startDate' | 'stop' | 'symbol' | 'tableOfContents' | 'thumbnails' | 'ticker' | 'today' | 'unavailable' | 'unread' | 'unreadMessages' | 'uploadSuccess' | 'video' | 'videoEmpty' | 'videoError' | 'videoFullscreen' | 'videoFullscreenExit' | 'videoLoop' | 'videoMute' | 'videoPictureInPicture' | 'videoPlaybackRate' | 'videoSeek' | 'videoUnmute' | 'videoVolume' | 'viewsCount' | 'week' | 'widgetHint' | 'widgetPosition' | 'widgetResize' | 'widgetResizeHint' | 'year' | 'zoomArea' | 'zoomIn' | 'zoomOut' | 'zoomReset' | string;
/** Mapping of every text key to its text value. */
export type TextList = Record<TextIndex, TextValue>;
/** Props to include the actions text. */
export type TextActionsPropsInclude = { textActions?: TextValue };
/** Props to include the add-reaction text. */
export type TextAddReactionPropsInclude = { textAddReaction?: TextValue };
/** Props to include the add-to-cart text. */
export type TextAddToCartPropsInclude = { textAddToCart?: TextValue };
/** Props to include the all-day text. */
export type TextAllDayPropsInclude = { textAllDay?: TextValue };
/** Props to include the AM text. */
export type TextAmPropsInclude = { textAm?: TextValue };
/** Props to include the attach-file text. */
export type TextAttachFilePropsInclude = { textAttachFile?: TextValue };
/** Props to include the breadcrumb navigation text. */
export type TextBreadcrumbPropsInclude = { textBreadcrumb?: TextValue };
/** Props to include the calendar text. */
export type TextCalendarPropsInclude = { textCalendar?: TextValue };
/** Props to include the cancel text. */
export type TextCancelPropsInclude = { textCancel?: TextValue };
/** Props to include the carousel text. */
export type TextCarouselPropsInclude = { textCarousel?: TextValue };
/** Props to include the change text. */
export type TextChangePropsInclude = { textChange?: TextValue };
/** Props to include the character-limit-exceeded text. */
export type TextCharacterLimitPropsInclude = { textCharacterLimit?: TextValue };
/** Props to include the remaining-characters text. */
export type TextCharacterRemainingPropsInclude = { textCharacterRemaining?: TextValue };
/** Props to include plural forms of the character word. @remarks `GeoIntl.plural` format (`one|two|few|many|other|zero`). */
export type TextCharacterWordsPropsInclude = { textCharacterWords?: TextValue };
/** Props to include the accessible chart name text. */
export type TextChartPropsInclude = { textChart?: TextValue };
/** Props to include the accessible chart legend text. */
export type TextChartLegendPropsInclude = { textChartLegend?: TextValue };
/** Props to include the accessible chat region text. */
export type TextChatPropsInclude = { textChat?: TextValue };
/** Props to include the empty conversation list text. */
export type TextChatEmptyPropsInclude = { textChatEmpty?: TextValue };
/** Props to include the chat input placeholder and label text. */
export type TextChatInputPropsInclude = { textChatInput?: TextValue };
/** Props to include the scroll-to-latest-messages text. */
export type TextChatScrollBottomPropsInclude = { textChatScrollBottom?: TextValue };
/** Props to include the AI thinking status text. */
export type TextChatThinkingPropsInclude = { textChatThinking?: TextValue };
/** Props to include the typing status text. */
export type TextChatTypingPropsInclude = { textChatTyping?: TextValue };
/** Props to include the clock text. */
export type TextClockPropsInclude = { textClock?: TextValue };
/** Props to include the close text. */
export type TextClosePropsInclude = { textClose?: TextValue };
/** Props to include the accessible code block text. */
export type TextCodeSamplePropsInclude = { textCodeSample?: TextValue };
/** Props to include the empty comment list text. */
export type TextCommentEmptyPropsInclude = { textCommentEmpty?: TextValue };
/** Props to include the completed status text. */
export type TextCompletedPropsInclude = { textCompleted?: TextValue };
/** Props to include the confirm action text. */
export type TextConfirmPropsInclude = { textConfirm?: TextValue };
/** Props to include the copied-to-clipboard text. */
export type TextCopiedClipboardPropsInclude = { textCopiedClipboard?: TextValue };
/** Props to include the copy text. */
export type TextCopyPropsInclude = { textCopy?: TextValue };
/** Props to include the copy-link text. */
export type TextCopyLinkPropsInclude = { textCopyLink?: TextValue };
/** Props to include the email text. */
export type TextEmailPropsInclude = { textEmail?: TextValue };
/** Props to include the crop text. */
export type TextCropPropsInclude = { textCrop?: TextValue };
/** Props to include the day text. */
export type TextDayPropsInclude = { textDay?: TextValue };
/** Props to include the decrement-value text. */
export type TextDecrementPropsInclude = { textDecrement?: TextValue };
/** Props to include the delete text. */
export type TextDeletePropsInclude = { textDelete?: TextValue };
/** Props to include the delete-confirmation text. */
export type TextDeleteConfirmPropsInclude = { textDeleteConfirm?: TextValue };
/** Props to include the dislike action text. */
export type TextDislikePropsInclude = { textDislike?: TextValue };
/** Props to include the download text. */
export type TextDownloadPropsInclude = { textDownload?: TextValue };
/** Props to include the dropzone text. */
export type TextDropzonePropsInclude = { textDropzone?: TextValue };
/** Props to include the edit text. */
export type TextEditPropsInclude = { textEdit?: TextValue };
/** Props to include the end-date text. */
export type TextEndDatePropsInclude = { textEndDate?: TextValue };
/** Props to include the enter-address text. */
export type TextEnterAddressPropsInclude = { textEnterAddress?: TextValue };
/** Props to include the enter-date text. */
export type TextEnterDatePropsInclude = { textEnterDate?: TextValue };
/** Props to include the enter-time text. */
export type TextEnterTimePropsInclude = { textEnterTime?: TextValue };
/** Props to include the entries-mismatch text. */
export type TextEntriesMatchPropsInclude = { textEntriesMatch?: TextValue };
/** Props to include the error text. */
export type TextErrorPropsInclude = { textError?: TextValue };
/** Props to include the favorite action text. */
export type TextFavoritePropsInclude = { textFavorite?: TextValue };
/** Props to include the file-limit-reached text. */
export type TextFileLimitPropsInclude = { textFileLimit?: TextValue };
/** Props to include plural forms of the file word. @remarks `GeoIntl.plural` format (`one|two|few|many|other|zero`). */
export type TextFileWordsPropsInclude = { textFileWords?: TextValue };
/** Props to include the first-page text. */
export type TextFirstPropsInclude = { textFirst?: TextValue };
/** Props to include the gallery text. */
export type TextGalleryPropsInclude = { textGallery?: TextValue };
/** Props to include the gallery counter text. */
export type TextGalleryCounterPropsInclude = { textGalleryCounter?: TextValue };
/** Props to include the hide text. */
export type TextHidePropsInclude = { textHide?: TextValue };
/** Props to include the hour text. */
export type TextHourPropsInclude = { textHour?: TextValue };
/** Props to include the increment-value text. */
export type TextIncrementPropsInclude = { textIncrement?: TextValue };
/** Props to include the range-info text. */
export type TextInfoPropsInclude = { textInfo?: TextValue };
/** Props to include the invalid-phone text. */
export type TextInvalidPhonePropsInclude = { textInvalidPhone?: TextValue };
/** Props to include the last-page text. */
export type TextLastPropsInclude = { textLast?: TextValue };
/** Props to include the like action text. */
export type TextLikePropsInclude = { textLike?: TextValue };
/** Props to include the loading text. */
export type TextLoadingPropsInclude = { textLoading?: TextValue };
/** Props to include the loading-file text. */
export type TextLoadingFilePropsInclude = { textLoadingFile?: TextValue };
/** Props to include the accessible map label text. */
export type TextMapPropsInclude = { textMap?: TextValue };
/** Props to include the accessible map controls label text. */
export type TextMapControlsPropsInclude = { textMapControls?: TextValue };
/** Props to include the empty map state text. */
export type TextMapEmptyPropsInclude = { textMapEmpty?: TextValue };
/** Props to include the map loading-error text. */
export type TextMapErrorPropsInclude = { textMapError?: TextValue };
/** Props to include the fit-all-markers button text. */
export type TextMapFitMarkersPropsInclude = { textMapFitMarkers?: TextValue };
/** Props to include the enter map fullscreen text. */
export type TextMapFullscreenPropsInclude = { textMapFullscreen?: TextValue };
/** Props to include the exit map fullscreen text. */
export type TextMapFullscreenExitPropsInclude = { textMapFullscreenExit?: TextValue };
/** Props to include the geolocation button text. */
export type TextMapGeolocationPropsInclude = { textMapGeolocation?: TextValue };
/** Props to include the hybrid map layer label text. */
export type TextMapHybridPropsInclude = { textMapHybrid?: TextValue };
/** Props to include the roadmap layer label text. */
export type TextMapRoadmapPropsInclude = { textMapRoadmap?: TextValue };
/** Props to include the satellite layer label text. */
export type TextMapSatellitePropsInclude = { textMapSatellite?: TextValue };
/** Props to include the accessible map scale-bar label text. */
export type TextMapScalePropsInclude = { textMapScale?: TextValue };
/** Props to include the map search placeholder and label text. */
export type TextMapSearchPropsInclude = { textMapSearch?: TextValue };
/** Props to include the terrain layer label text. */
export type TextMapTerrainPropsInclude = { textMapTerrain?: TextValue };
/** Props to include the map type switcher label text. */
export type TextMapTypePropsInclude = { textMapType?: TextValue };
/** Props to include the mark-all-as-read text. */
export type TextMarkAllReadPropsInclude = { textMarkAllRead?: TextValue };
/** Props to include the maximum text. */
export type TextMaxPropsInclude = { textMax?: TextValue };
/** Props to include the minimum text. */
export type TextMinPropsInclude = { textMin?: TextValue };
/** Props to include the minute text. */
export type TextMinutePropsInclude = { textMinute?: TextValue };
/** Props to include the month text. */
export type TextMonthPropsInclude = { textMonth?: TextValue };
/** Props to include the "more" text. */
export type TextMorePropsInclude = { textMore?: TextValue };
/** Props to include the events overflow text. @remarks Supports `[count]` placeholder. */
export type TextMoreEventsPropsInclude = { textMoreEvents?: TextValue };
/** Props to include the "more previous" text. */
export type TextMorePrevPropsInclude = { textMorePrev?: TextValue };
/** Props to include the navigation landmark text. */
export type TextNavigationPropsInclude = { textNavigation?: TextValue };
/** Props to include the next text. */
export type TextNextPropsInclude = { textNext?: TextValue };
/** Props to include the next-month text. */
export type TextNextMonthPropsInclude = { textNextMonth?: TextValue };
/** Props to include the no-data text. */
export type TextNoDataPropsInclude = { textNoData?: TextValue };
/** Props to include the no-events text. */
export type TextNoEventsPropsInclude = { textNoEvents?: TextValue };
/** Props to include the nothing-found text. */
export type TextNotFoundPropsInclude = { textNotFound?: TextValue };
/** Props to include the "not included" screen reader text. */
export type TextNotIncludedPropsInclude = { textNotIncluded?: TextValue };
/** Props to include the empty notification list text. */
export type TextNotificationEmptyPropsInclude = { textNotificationEmpty?: TextValue };
/** Props to include the notifications text. */
export type TextNotificationsPropsInclude = { textNotifications?: TextValue };
/** Props to include the OK confirmation text. */
export type TextOkPropsInclude = { textOk?: TextValue };
/** Props to include the page text. */
export type TextPagePropsInclude = { textPage?: TextValue };
/** Props to include the pagination text. */
export type TextPaginationPropsInclude = { textPagination?: TextValue };
/** Props to include the pause text. */
export type TextPausePropsInclude = { textPause?: TextValue };
/** Props to include the PDF document text. */
export type TextPdfPropsInclude = { textPdf?: TextValue };
/** Props to include the play text. */
export type TextPlayPropsInclude = { textPlay?: TextValue };
/** Props to include the PM text. */
export type TextPmPropsInclude = { textPm?: TextValue };
/** Props to include the previous text. */
export type TextPreviousPropsInclude = { textPrevious?: TextValue };
/** Props to include the previous-month text. */
export type TextPreviousMonthPropsInclude = { textPreviousMonth?: TextValue };
/** Props to include the old-price screen reader text. */
export type TextPriceOldPropsInclude = { textPriceOld?: TextValue };
/** Props to include the quantity text. */
export type TextQuantityPropsInclude = { textQuantity?: TextValue };
/** Props to include the quote action text. */
export type TextQuotePropsInclude = { textQuote?: TextValue };
/** Props to include the rating text. @remarks Supports `[value]` and `[max]` placeholders. */
export type TextRatingPropsInclude = { textRating?: TextValue };
/** Props to include the reading-time text. */
export type TextReadingTimePropsInclude = { textReadingTime?: TextValue };
/** Props to include the regenerate-response action text. */
export type TextRegeneratePropsInclude = { textRegenerate?: TextValue };
/** Props to include the remove-quote action text. */
export type TextRemoveQuotePropsInclude = { textRemoveQuote?: TextValue };
/** Props to include the reply action text. */
export type TextReplyPropsInclude = { textReply?: TextValue };
/** Props to include the retry text. */
export type TextRetryPropsInclude = { textRetry?: TextValue };
/** Props to include the rows-per-page text. */
export type TextRowsPerPagePropsInclude = { textRowsPerPage?: TextValue };
/** Props to include the save text. */
export type TextSavePropsInclude = { textSave?: TextValue };
/** Props to include the search text. */
export type TextSearchPropsInclude = { textSearch?: TextValue };
/** Props to include the second text. */
export type TextSecondPropsInclude = { textSecond?: TextValue };
/** Props to include the select-date text. */
export type TextSelectDatePropsInclude = { textSelectDate?: TextValue };
/** Props to include the select-item text. */
export type TextSelectItemPropsInclude = { textSelectItem?: TextValue };
/** Props to include the select-month text. */
export type TextSelectMonthPropsInclude = { textSelectMonth?: TextValue };
/** Props to include the select-place text. */
export type TextSelectPlacePropsInclude = { textSelectPlace?: TextValue };
/** Props to include the select-range text. */
export type TextSelectRangePropsInclude = { textSelectRange?: TextValue };
/** Props to include the select-time text. */
export type TextSelectTimePropsInclude = { textSelectTime?: TextValue };
/** Props to include the select-year text. */
export type TextSelectYearPropsInclude = { textSelectYear?: TextValue };
/** Props to include the send action text. */
export type TextSendPropsInclude = { textSend?: TextValue };
/** Props to include the share button text. */
export type TextSharePropsInclude = { textShare?: TextValue };
/** Props to include the show text. */
export type TextShowPropsInclude = { textShow?: TextValue };
/** Props to include the slide text. */
export type TextSlidePropsInclude = { textSlide?: TextValue };
/** Props to include the source text. */
export type TextSourcePropsInclude = { textSource?: TextValue };
/** Props to include the start-date text. */
export type TextStartDatePropsInclude = { textStartDate?: TextValue };
/** Props to include the stop action text. */
export type TextStopPropsInclude = { textStop?: TextValue };
/** Props to include the symbol text. */
export type TextSymbolPropsInclude = { textSymbol?: TextValue };
/** Props to include the table-of-contents text. */
export type TextTableOfContentsPropsInclude = { textTableOfContents?: TextValue };
/** Props to include the thumbnails text. */
export type TextThumbnailsPropsInclude = { textThumbnails?: TextValue };
/** Props to include the ticker text. */
export type TextTickerPropsInclude = { textTicker?: TextValue };
/** Props to include the today text. */
export type TextTodayPropsInclude = { textToday?: TextValue };
/** Props to include the unavailable screen reader text. */
export type TextUnavailablePropsInclude = { textUnavailable?: TextValue };
/** Props to include the unread state text. */
export type TextUnreadPropsInclude = { textUnread?: TextValue };
/** Props to include the unread-messages text. */
export type TextUnreadMessagesPropsInclude = { textUnreadMessages?: TextValue };
/** Props to include the upload-success text. */
export type TextUploadSuccessPropsInclude = { textUploadSuccess?: TextValue };
/** Props to include the accessible video player label text. */
export type TextVideoPropsInclude = { textVideo?: TextValue };
/** Props to include the empty video source text. */
export type TextVideoEmptyPropsInclude = { textVideoEmpty?: TextValue };
/** Props to include the video loading-error text. */
export type TextVideoErrorPropsInclude = { textVideoError?: TextValue };
/** Props to include the enter fullscreen text. */
export type TextVideoFullscreenPropsInclude = { textVideoFullscreen?: TextValue };
/** Props to include the exit fullscreen text. */
export type TextVideoFullscreenExitPropsInclude = { textVideoFullscreenExit?: TextValue };
/** Props to include the loop-playback text. */
export type TextVideoLoopPropsInclude = { textVideoLoop?: TextValue };
/** Props to include the mute-audio text. */
export type TextVideoMutePropsInclude = { textVideoMute?: TextValue };
/** Props to include the picture-in-picture mode text. */
export type TextVideoPictureInPicturePropsInclude = { textVideoPictureInPicture?: TextValue };
/** Props to include the playback speed text. */
export type TextVideoPlaybackRatePropsInclude = { textVideoPlaybackRate?: TextValue };
/** Props to include the video seek timeline text. */
export type TextVideoSeekPropsInclude = { textVideoSeek?: TextValue };
/** Props to include the unmute-audio text. */
export type TextVideoUnmutePropsInclude = { textVideoUnmute?: TextValue };
/** Props to include the volume control text. */
export type TextVideoVolumePropsInclude = { textVideoVolume?: TextValue };
/** Props to include the view counter text. */
export type TextViewCountPropsInclude = { textViewsCount?: TextValue };
/** Props to include the week text. */
export type TextWeekPropsInclude = { textWeek?: TextValue };
/** Props to include the widget move instruction text. */
export type TextWidgetHintPropsInclude = { textWidgetHint?: TextValue };
/** Props to include the widget position message text. */
export type TextWidgetPositionPropsInclude = { textWidgetPosition?: TextValue };
/** Props to include the widget resize text. */
export type TextWidgetResizePropsInclude = { textWidgetResize?: TextValue };
/** Props to include the widget resize instruction text. */
export type TextWidgetResizeHintPropsInclude = { textWidgetResizeHint?: TextValue };
/** Props to include the year text. */
export type TextYearPropsInclude = { textYear?: TextValue };
/** Props to include the zoomable area text. */
export type TextZoomAreaPropsInclude = { textZoomArea?: TextValue };
/** Props to include the zoom-in text. */
export type TextZoomInPropsInclude = { textZoomIn?: TextValue };
/** Props to include the zoom-out text. */
export type TextZoomOutPropsInclude = { textZoomOut?: TextValue };
/** Props to include the zoom-reset text. */
export type TextZoomResetPropsInclude = { textZoomReset?: TextValue };
/** Aggregate of all text include props across components. @keywords all text props */
export type TextAllPropsInclude = TextActionsPropsInclude & TextAddReactionPropsInclude & TextAddToCartPropsInclude & TextAllDayPropsInclude & TextAmPropsInclude & TextAttachFilePropsInclude & TextBreadcrumbPropsInclude & TextCalendarPropsInclude & TextCancelPropsInclude & TextCarouselPropsInclude & TextChangePropsInclude & TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & TextCharacterWordsPropsInclude & TextChartLegendPropsInclude & TextChartPropsInclude & TextChatEmptyPropsInclude & TextChatInputPropsInclude & TextChatPropsInclude & TextChatScrollBottomPropsInclude & TextChatThinkingPropsInclude & TextChatTypingPropsInclude & TextClockPropsInclude & TextClosePropsInclude & TextCodeSamplePropsInclude & TextCommentEmptyPropsInclude & TextCompletedPropsInclude & TextConfirmPropsInclude & TextCopiedClipboardPropsInclude & TextCopyPropsInclude & TextCopyLinkPropsInclude & TextCropPropsInclude & TextDayPropsInclude & TextDecrementPropsInclude & TextEmailPropsInclude & TextDeletePropsInclude & TextDeleteConfirmPropsInclude & TextDislikePropsInclude & TextDownloadPropsInclude & TextDropzonePropsInclude & TextEditPropsInclude & TextEndDatePropsInclude & TextEnterAddressPropsInclude & TextEnterDatePropsInclude & TextEnterTimePropsInclude & TextEntriesMatchPropsInclude & TextErrorPropsInclude & TextFavoritePropsInclude & TextFileLimitPropsInclude & TextFileWordsPropsInclude & TextFirstPropsInclude & TextGalleryPropsInclude & TextGalleryCounterPropsInclude & TextHidePropsInclude & TextHourPropsInclude & TextIncrementPropsInclude & TextInfoPropsInclude & TextInvalidPhonePropsInclude & TextLastPropsInclude & TextLikePropsInclude & TextLoadingPropsInclude & TextLoadingFilePropsInclude & TextMapControlsPropsInclude & TextMapEmptyPropsInclude & TextMapErrorPropsInclude & TextMapFitMarkersPropsInclude & TextMapFullscreenExitPropsInclude & TextMapFullscreenPropsInclude & TextMapGeolocationPropsInclude & TextMapHybridPropsInclude & TextMapPropsInclude & TextMapRoadmapPropsInclude & TextMapSatellitePropsInclude & TextMapScalePropsInclude & TextMapSearchPropsInclude & TextMapTerrainPropsInclude & TextMapTypePropsInclude & TextMarkAllReadPropsInclude & TextMaxPropsInclude & TextMinPropsInclude & TextMinutePropsInclude & TextMonthPropsInclude & TextMorePropsInclude & TextMoreEventsPropsInclude & TextMorePrevPropsInclude & TextNavigationPropsInclude & TextNextPropsInclude & TextNextMonthPropsInclude & TextNoDataPropsInclude & TextNoEventsPropsInclude & TextNotFoundPropsInclude & TextNotIncludedPropsInclude & TextNotificationEmptyPropsInclude & TextNotificationsPropsInclude & TextOkPropsInclude & TextPagePropsInclude & TextPaginationPropsInclude & TextPausePropsInclude & TextPdfPropsInclude & TextPlayPropsInclude & TextPmPropsInclude & TextPreviousPropsInclude & TextPreviousMonthPropsInclude & TextPriceOldPropsInclude & TextQuantityPropsInclude & TextQuotePropsInclude & TextRatingPropsInclude & TextReadingTimePropsInclude & TextRegeneratePropsInclude & TextRemoveQuotePropsInclude & TextReplyPropsInclude & TextRetryPropsInclude & TextRowsPerPagePropsInclude & TextSavePropsInclude & TextSearchPropsInclude & TextSecondPropsInclude & TextSelectDatePropsInclude & TextSelectItemPropsInclude & TextSelectMonthPropsInclude & TextSelectPlacePropsInclude & TextSelectRangePropsInclude & TextSelectTimePropsInclude & TextSelectYearPropsInclude & TextSendPropsInclude & TextSharePropsInclude & TextShowPropsInclude & TextSlidePropsInclude & TextSourcePropsInclude & TextStartDatePropsInclude & TextStopPropsInclude & TextSymbolPropsInclude & TextTableOfContentsPropsInclude & TextThumbnailsPropsInclude & TextTickerPropsInclude & TextTodayPropsInclude & TextUnavailablePropsInclude & TextUnreadPropsInclude & TextUnreadMessagesPropsInclude & TextUploadSuccessPropsInclude & TextVideoEmptyPropsInclude & TextVideoErrorPropsInclude & TextVideoFullscreenExitPropsInclude & TextVideoFullscreenPropsInclude & TextVideoLoopPropsInclude & TextVideoMutePropsInclude & TextVideoPictureInPicturePropsInclude & TextVideoPlaybackRatePropsInclude & TextVideoPropsInclude & TextVideoSeekPropsInclude & TextVideoUnmutePropsInclude & TextVideoVolumePropsInclude & TextViewCountPropsInclude & TextWeekPropsInclude & TextWidgetHintPropsInclude & TextWidgetPositionPropsInclude & TextWidgetResizePropsInclude & TextWidgetResizeHintPropsInclude & TextYearPropsInclude & TextZoomAreaPropsInclude & TextZoomInPropsInclude & TextZoomOutPropsInclude & TextZoomResetPropsInclude;