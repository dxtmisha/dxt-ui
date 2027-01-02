import { shallowRef } from 'vue'
import { executeFunction, getObjectNoUndefined, hasKey } from '@dxtmisha/functional'
import type { TextIndex, TextList } from '../types/textTypes'

/**
 * TextIncludeInstance class for request-isolated text storage.
 *
 * Класс TextIncludeInstance для изолированного в рамках запроса хранения текстов.
 */
export class TextIncludeInstance {
  /** Global list of texts for all components / Глобальный список текстов для всех компонентов */
  readonly list = shallowRef<TextList>({
    actions: 'Actions',
    addReaction: 'Add reaction',
    addToCart: 'Add to cart',
    allDay: 'All day',
    am: 'AM',
    attachFile: 'Attach file',
    breadcrumb: 'Breadcrumb',
    calendar: 'Calendar',
    cancel: 'Cancel',
    carousel: 'Carousel',
    change: 'Change',
    characterLimit: 'Character limit exceeded',
    characterRemaining: 'Remaining [count]',
    characterWords: 'character|characters',
    chart: 'Chart',
    chartLegend: 'Chart legend',
    chat: 'Chat',
    chatEmpty: 'No conversations yet',
    chatInput: 'Type a message',
    chatScrollBottom: 'Scroll to latest messages',
    chatThinking: 'Thinking...',
    chatTyping: 'Typing...',
    clock: 'Clock',
    close: 'Close',
    codeSample: 'Code sample',
    commentEmpty: 'No comments yet',
    completed: 'Completed',
    confirm: 'Confirm',
    copiedClipboard: 'Copied to the clipboard',
    copy: 'Copy',
    copyLink: 'Copy link',
    crop: 'Crop',
    day: 'Day',
    decrement: 'Decrease',
    delete: 'Delete',
    deleteConfirm: 'Are you sure you want to delete this file?',
    dislike: 'Dislike',
    download: 'Download',
    dropzone: 'Drop files here or click to upload',
    edit: 'Edit',
    email: 'Email',
    endDate: 'End date',
    enterAddress: 'Enter address',
    enterDate: 'Enter date',
    enterTime: 'Enter time',
    entriesMatch: 'Entries do not match',
    error: 'Error',
    favorite: 'Favorite',
    fileLimit: 'File limit reached',
    fileWords: 'file|files',
    first: 'First',
    gallery: 'Image gallery',
    galleryCounter: '[index] / [count]',
    hide: 'Hide',
    hour: 'Hour',
    increment: 'Increase',
    info: '[item] of [count]',
    invalidPhone: 'Please enter a valid phone number',
    last: 'Last',
    like: 'Like',
    loading: 'Loading',
    loadingFile: 'Uploading your file',
    map: 'Map',
    mapControls: 'Map controls',
    mapEmpty: 'Map coordinates are not specified',
    mapError: 'Failed to load map',
    mapFitMarkers: 'Fit all markers',
    mapFullscreen: 'Fullscreen',
    mapFullscreenExit: 'Exit fullscreen',
    mapGeolocation: 'My location',
    mapHybrid: 'Hybrid',
    mapRoadmap: 'Map',
    mapSatellite: 'Satellite',
    mapScale: 'Map scale',
    mapSearch: 'Search on map',
    mapTerrain: 'Terrain',
    mapType: 'Map type',
    markAllRead: 'Mark all as read',
    max: 'Maximum',
    min: 'Minimum',
    minute: 'Minute',
    month: 'Month',
    more: 'Show more',
    moreEvents: '+[count] more',
    morePrev: 'Show previous',
    navigation: 'Navigation',
    next: 'Next',
    nextMonth: 'Next month',
    noData: 'No data',
    noEvents: 'No events',
    notFound: 'Nothing found',
    notIncluded: 'Not included',
    notificationEmpty: 'No notifications',
    notifications: 'Notifications',
    ok: 'OK',
    page: 'Page',
    pagination: 'Pagination',
    pause: 'Pause',
    pdf: 'PDF document',
    play: 'Play',
    pm: 'PM',
    previous: 'Previous',
    previousMonth: 'Previous month',
    priceOld: 'Old price',
    quantity: 'Quantity',
    quote: 'Quote',
    rating: 'Rating [value] out of [max]',
    readingTime: '[minutes] min read',
    regenerate: 'Regenerate',
    removeQuote: 'Remove quote',
    reply: 'Reply',
    retry: 'Retry',
    rowsPerPage: 'Rows per page',
    save: 'Save',
    search: 'Search',
    second: 'Second',
    selectDate: 'Select date',
    selectItem: 'Select item',
    selectMonth: 'Select month',
    selectPlace: 'Select place',
    selectRange: 'Select date range',
    selectTime: 'Select time',
    selectYear: 'Select year',
    send: 'Send',
    share: 'Share',
    show: 'Show',
    slide: 'Slide [index]',
    source: 'Source',
    startDate: 'Start date',
    stop: 'Stop',
    symbol: 'Symbol [index]',
    tableOfContents: 'Table of contents',
    thumbnails: 'Thumbnails',
    ticker: 'News ticker',
    today: 'Today',
    unavailable: 'Unavailable',
    unread: 'Unread',
    unreadMessages: 'New messages',
    uploadSuccess: 'File uploaded successfully',
    video: 'Video player',
    videoEmpty: 'No video source',
    videoError: 'Failed to load video',
    videoFullscreen: 'Fullscreen',
    videoFullscreenExit: 'Exit fullscreen',
    videoLoop: 'Loop',
    videoMute: 'Mute',
    videoPictureInPicture: 'Picture-in-Picture',
    videoPlaybackRate: 'Playback speed',
    videoSeek: 'Seek video',
    videoUnmute: 'Unmute',
    videoVolume: 'Volume',
    viewsCount: 'Views: [count]',
    week: 'Week',
    widgetHint: 'Use arrow keys to move the widget, Shift with arrow keys to resize it',
    widgetPosition: 'Column [column], row [row], width [width], height [height]',
    widgetResize: 'Resize widget',
    widgetResizeHint: 'Use arrow keys to change the size of the widget',
    year: 'Year',
    zoomArea: 'Zoomable image',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    zoomReset: 'Reset zoom'
  })

  /**
   * Get text from global list.
   *
   * Получение текста из глобального списка.
   * @param index Text index / Индекс текста
   * @returns global text string / глобальная строка текста
   */
  getGlobalText(
    index: TextIndex
  ): string | undefined {
    if (!hasKey(this.list.value, index)) {
      return undefined
    }

    const value = this.list.value[index]

    if (value) {
      return executeFunction(value)
    }

    return undefined
  }

  /**
   * Initialize global texts.
   *
   * Инициализация глобальных текстов.
   * @param texts List of texts / Список текстов
   */
  initText(texts?: Readonly<Partial<TextList>>): void {
    if (!texts) {
      return
    }

    this.list.value = {
      ...this.list.value,
      ...getObjectNoUndefined(texts)
    }
  }
}
