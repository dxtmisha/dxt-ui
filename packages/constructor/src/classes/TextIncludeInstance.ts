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
    am: 'AM',
    breadcrumb: 'Breadcrumb',
    cancel: 'Cancel',
    change: 'Change',
    characterLimit: 'Character limit exceeded',
    characterRemaining: 'Remaining [count]',
    characterWords: 'character|characters',
    close: 'Close',
    copiedClipboard: 'Copied to the clipboard',
    crop: 'Crop',
    decrement: 'Decrease',
    delete: 'Delete',
    deleteConfirm: 'Are you sure you want to delete this file?',
    dropzone: 'Drop files here or click to upload',
    edit: 'Edit',
    entriesMatch: 'Entries do not match',
    error: 'Error',
    first: 'First',
    hide: 'Hide',
    increment: 'Increase',
    info: '[item] of [count]',
    invalidPhone: 'Please enter a valid phone number',
    last: 'Last',
    loading: 'Loading',
    loadingFile: 'Uploading your file',
    max: 'Maximum',
    min: 'Minimum',
    more: 'Show more',
    morePrev: 'Show previous',
    navigation: 'Navigation',
    next: 'Next',
    notFound: 'Nothing found',
    notifications: 'Notifications',
    ok: 'OK',
    page: 'Page',
    pagination: 'Pagination',
    pdf: 'PDF document',
    pm: 'PM',
    previous: 'Previous',
    retry: 'Retry',
    rowsPerPage: 'Rows per page',
    search: 'Search',
    show: 'Show',
    slide: 'Slide [index]',
    symbol: 'Symbol [index]',
    uploadSuccess: 'File uploaded successfully'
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
