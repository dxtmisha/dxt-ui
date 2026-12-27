import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { TextIncludeInstance } from '../TextIncludeInstance'
import type { TextIndex } from '../../types/textTypes'

describe('TextIncludeInstance', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it.each<[TextIndex, string]>([
      ['actions', 'Actions'],
      ['am', 'AM'],
      ['breadcrumb', 'Breadcrumb'],
      ['calendar', 'Calendar'],
      ['cancel', 'Cancel'],
      ['change', 'Change'],
      ['characterLimit', 'Character limit exceeded'],
      ['characterRemaining', 'Remaining [count]'],
      ['characterWords', 'character|characters'],
      ['close', 'Close'],
      ['copiedClipboard', 'Copied to the clipboard'],
      ['crop', 'Crop'],
      ['decrement', 'Decrease'],
      ['delete', 'Delete'],
      ['deleteConfirm', 'Are you sure you want to delete this file?'],
      ['dropzone', 'Drop files here or click to upload'],
      ['edit', 'Edit'],
      ['endDate', 'End date'],
      ['enterDate', 'Enter date'],
      ['entriesMatch', 'Entries do not match'],
      ['error', 'Error'],
      ['first', 'First'],
      ['hide', 'Hide'],
      ['increment', 'Increase'],
      ['info', '[item] of [count]'],
      ['invalidPhone', 'Please enter a valid phone number'],
      ['last', 'Last'],
      ['loading', 'Loading'],
      ['loadingFile', 'Uploading your file'],
      ['max', 'Maximum'],
      ['min', 'Minimum'],
      ['more', 'Show more'],
      ['morePrev', 'Show previous'],
      ['next', 'Next'],
      ['nextMonth', 'Next month'],
      ['notFound', 'Nothing found'],
      ['notifications', 'Notifications'],
      ['ok', 'OK'],
      ['page', 'Page'],
      ['pdf', 'PDF document'],
      ['pagination', 'Pagination'],
      ['pm', 'PM'],
      ['previous', 'Previous'],
      ['previousMonth', 'Previous month'],
      ['retry', 'Retry'],
      ['rowsPerPage', 'Rows per page'],
      ['save', 'Save'],
      ['search', 'Search'],
      ['selectDate', 'Select date'],
      ['clock', 'Clock'],
      ['enterTime', 'Enter time'],
      ['hour', 'Hour'],
      ['minute', 'Minute'],
      ['second', 'Second'],
      ['selectTime', 'Select time'],
      ['selectMonth', 'Select month'],
      ['selectRange', 'Select date range'],
      ['selectYear', 'Select year'],
      ['show', 'Show'],
      ['slide', 'Slide [index]'],
      ['startDate', 'Start date'],
      ['symbol', 'Symbol [index]'],
      ['uploadSuccess', 'File uploaded successfully']
    ])('should resolve default English text for "%s" as "%s"', (key, expected) => {
      const instance = new TextIncludeInstance()
      const result = instance.getGlobalText(key)

      expect(result).toBe(expected)
      expectTypeOf(result).toEqualTypeOf<string | undefined>()
    })

    it('should merge partial and readonly text overrides via initText without losing existing keys', () => {
      const instance = new TextIncludeInstance()
      const readonlyOverrides = {
        cancel: 'Abort',
        customKey: 'Custom Label'
      } as const

      instance.initText(readonlyOverrides)

      expect(instance.getGlobalText('cancel')).toBe('Abort')
      expect(instance.getGlobalText('customKey')).toBe('Custom Label')
      expect(instance.getGlobalText('ok')).toBe('OK')
      expect(instance.getGlobalText('loading')).toBe('Loading')
    })

    it('should evaluate function text resolvers dynamically in getGlobalText', () => {
      const instance = new TextIncludeInstance()
      let counter = 0
      instance.initText({
        ok: () => `Dynamic OK #${++counter}`
      })

      expect(instance.getGlobalText('ok')).toBe('Dynamic OK #1')
      expect(instance.getGlobalText('ok')).toBe('Dynamic OK #2')
    })
  })

  describe('Boundary values, prototype safety, empty inputs, and instance isolation', () => {
    it('should preserve existing texts and list reference when initText receives undefined', () => {
      const instance = new TextIncludeInstance()
      const initialList = instance.list.value

      instance.initText(undefined)
      expect(instance.list.value).toBe(initialList)

      instance.initText({ customKey: 'Custom Label' })
      instance.initText({ loading: undefined, customKey: undefined, cancel: 'Abort' })

      expect(instance.getGlobalText('loading')).toBe('Loading')
      expect(instance.getGlobalText('customKey')).toBe('Custom Label')
      expect(instance.getGlobalText('cancel')).toBe('Abort')
    })

    it('should return undefined for non-existent, empty, and inherited prototype keys', () => {
      const instance = new TextIncludeInstance()
      instance.initText({
        emptyString: '',
        undefinedValue: undefined
      })

      expect(instance.getGlobalText('unknownKey')).toBeUndefined()
      expect(instance.getGlobalText('emptyString')).toBeUndefined()
      expect(instance.getGlobalText('undefinedValue')).toBeUndefined()
      expect(instance.getGlobalText('toString')).toBeUndefined()
      expect(instance.getGlobalText('constructor')).toBeUndefined()
      expect(instance.getGlobalText('valueOf')).toBeUndefined()
    })

    it('should block prototype pollution keys in initText', () => {
      const instance = new TextIncludeInstance()
      const maliciousPayload = JSON.parse('{"__proto__":{"polluted":"yes"},"constructor":"bad","prototype":"bad","ok":"Safe OK"}')

      instance.initText(maliciousPayload)

      expect(instance.getGlobalText('ok')).toBe('Safe OK')
      expect(instance.getGlobalText('constructor')).toBeUndefined()
      expect(instance.getGlobalText('prototype')).toBeUndefined()
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })

    it('should keep separate TextIncludeInstance instances completely isolated', () => {
      const instanceFirst = new TextIncludeInstance()
      const instanceSecond = new TextIncludeInstance()

      instanceFirst.initText({ cancel: 'Отмена' })

      expect(instanceFirst.getGlobalText('cancel')).toBe('Отмена')
      expect(instanceSecond.getGlobalText('cancel')).toBe('Cancel')
    })
  })

  describe('Multilingual and Unicode support', () => {
    it('should support Cyrillic, Vietnamese diacritics, CJK, and Emoji strings', () => {
      const instance = new TextIncludeInstance()
      instance.initText({
        cancel: 'Отменить действие',
        loading: 'Đang tải dữ liệu...',
        search: '搜索内容 🔍'
      })

      expect(instance.getGlobalText('cancel')).toBe('Отменить действие')
      expect(instance.getGlobalText('loading')).toBe('Đang tải dữ liệu...')
      expect(instance.getGlobalText('search')).toBe('搜索内容 🔍')
    })
  })
})
