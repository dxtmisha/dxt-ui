// @vitest-environment node
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { TextInclude } from '../TextInclude'
import type { TextAllPropsInclude } from '../../types/textTypes'

describe('TextInclude', () => {
  let currentRequest: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    currentRequest = {}
    ServerStorage.init(() => currentRequest)
  })

  afterEach(() => {
    ServerStorage.reset()
    vi.restoreAllMocks()
  })

  describe('constructorItems description', () => {
    it('should describe an unconditional dependency built from the given props', () => {
      const props = reactive<TextAllPropsInclude>({})
      const description = TextInclude.getConstrItem(props)

      expect(Object.keys(description)).toEqual(['item', 'parameters'])
      expect(description.item).toBe(TextInclude)
      expect(description.parameters()[0]).toBe(props)
    })
  })

  describe('Standard functional requirements (Happy path & All 45 getters)', () => {
    it.each<[keyof TextInclude, keyof TextAllPropsInclude, string]>([
      ['actions', 'textActions', 'Actions'],
      ['am', 'textAm', 'AM'],
      ['breadcrumb', 'textBreadcrumb', 'Breadcrumb'],
      ['calendar', 'textCalendar', 'Calendar'],
      ['cancel', 'textCancel', 'Cancel'],
      ['change', 'textChange', 'Change'],
      ['characterLimit', 'textCharacterLimit', 'Character limit exceeded'],
      ['characterRemaining', 'textCharacterRemaining', 'Remaining [count]'],
      ['characterWords', 'textCharacterWords', 'character|characters'],
      ['close', 'textClose', 'Close'],
      ['copiedClipboard', 'textCopiedClipboard', 'Copied to the clipboard'],
      ['crop', 'textCrop', 'Crop'],
      ['decrement', 'textDecrement', 'Decrease'],
      ['delete', 'textDelete', 'Delete'],
      ['deleteConfirm', 'textDeleteConfirm', 'Are you sure you want to delete this file?'],
      ['dropzone', 'textDropzone', 'Drop files here or click to upload'],
      ['edit', 'textEdit', 'Edit'],
      ['endDate', 'textEndDate', 'End date'],
      ['enterDate', 'textEnterDate', 'Enter date'],
      ['entriesMatch', 'textEntriesMatch', 'Entries do not match'],
      ['error', 'textError', 'Error'],
      ['first', 'textFirst', 'First'],
      ['hide', 'textHide', 'Hide'],
      ['increment', 'textIncrement', 'Increase'],
      ['info', 'textInfo', '[item] of [count]'],
      ['invalidPhone', 'textInvalidPhone', 'Please enter a valid phone number'],
      ['last', 'textLast', 'Last'],
      ['loading', 'textLoading', 'Loading'],
      ['loadingFile', 'textLoadingFile', 'Uploading your file'],
      ['max', 'textMax', 'Maximum'],
      ['min', 'textMin', 'Minimum'],
      ['more', 'textMore', 'Show more'],
      ['morePrev', 'textMorePrev', 'Show previous'],
      ['next', 'textNext', 'Next'],
      ['nextMonth', 'textNextMonth', 'Next month'],
      ['notFound', 'textNotFound', 'Nothing found'],
      ['notifications', 'textNotifications', 'Notifications'],
      ['ok', 'textOk', 'OK'],
      ['page', 'textPage', 'Page'],
      ['pdf', 'textPdf', 'PDF document'],
      ['pagination', 'textPagination', 'Pagination'],
      ['pm', 'textPm', 'PM'],
      ['previous', 'textPrevious', 'Previous'],
      ['previousMonth', 'textPreviousMonth', 'Previous month'],
      ['retry', 'textRetry', 'Retry'],
      ['rowsPerPage', 'textRowsPerPage', 'Rows per page'],
      ['save', 'textSave', 'Save'],
      ['search', 'textSearch', 'Search'],
      ['selectDate', 'textSelectDate', 'Select date'],
      ['clock', 'textClock', 'Clock'],
      ['enterTime', 'textEnterTime', 'Enter time'],
      ['hour', 'textHour', 'Hour'],
      ['minute', 'textMinute', 'Minute'],
      ['second', 'textSecond', 'Second'],
      ['selectTime', 'textSelectTime', 'Select time'],
      ['selectMonth', 'textSelectMonth', 'Select month'],
      ['selectRange', 'textSelectRange', 'Select date range'],
      ['selectYear', 'textSelectYear', 'Select year'],
      ['show', 'textShow', 'Show'],
      ['slide', 'textSlide', 'Slide [index]'],
      ['startDate', 'textStartDate', 'Start date'],
      ['symbol', 'textSymbol', 'Symbol [index]'],
      ['uploadSuccess', 'textUploadSuccess', 'File uploaded successfully']
    ])('should resolve getter "%s" from global fallback and local override "%s"', (getterName, propName, defaultText) => {
      const defaultInclude = new TextInclude()
      expect(defaultInclude[getterName]).toBe(defaultText)

      const customText = `Custom ${String(getterName)}`
      const customInclude = new TextInclude({ [propName]: customText })
      expect(customInclude[getterName]).toBe(customText)
    })

    it('should evaluate function property overrides dynamically and cache getter closures in texts', () => {
      let step = 0
      const textInclude = new TextInclude({
        textOk: () => `Confirm #${++step}`,
        textClose: 'Close Window'
      })

      expect(textInclude.ok).toBe('Confirm #1')
      expect(textInclude.ok).toBe('Confirm #2')
      expect(textInclude.close).toBe('Close Window')
      expect(textInclude.texts.textClose).toBeDefined()
      expect(textInclude.texts.textClose?.()).toBe('Close Window')
      expectTypeOf(textInclude.ok).toEqualTypeOf<string | undefined>()
    })

    it('should react to Vue ref and getter function props without mutating input objects', () => {
      const sourceProps: TextAllPropsInclude = { textOk: 'Initial OK' }
      const propsRef = ref<TextAllPropsInclude | undefined>(sourceProps)
      const refInclude = new TextInclude(propsRef)

      expect(refInclude.ok).toBe('Initial OK')
      propsRef.value = { textOk: 'Updated OK' }
      expect(refInclude.ok).toBe('Updated OK')
      expect(sourceProps).toEqual({ textOk: 'Initial OK' })

      propsRef.value = undefined
      expect(refInclude.ok).toBe('OK')

      const state = reactive({ label: 'Start' as string | undefined })
      const getterInclude = new TextInclude(() => ({ textSearch: state.label }))
      expect(getterInclude.search).toBe('Start')

      state.label = undefined
      expect(getterInclude.search).toBe('Search')
    })

    it('should expose static list and initText to update request-scoped global texts', () => {
      expect(TextInclude.list.value.ok).toBe('OK')

      TextInclude.initText({ ok: 'Globalized OK' } as const)
      const textInclude = new TextInclude({})
      expect(textInclude.ok).toBe('Globalized OK')

      TextInclude.initText(undefined)
      expect(textInclude.ok).toBe('Globalized OK')
    })

    it('should retain the loading label when an undefined override is provided', () => {
      TextInclude.initText({ loading: undefined })

      expect(new TextInclude().loading).toBe('Loading')
    })
  })

  describe('Boundary values, prototype safety, omitted props, and SSR request isolation', () => {
    it('should safely handle omitted props in constructor and fall back to global text on empty string', () => {
      const withoutProps = new TextInclude()
      expect(withoutProps.loading).toBe('Loading')

      const withEmptyString = new TextInclude({ textLoading: '' })
      expect(withEmptyString.loading).toBe('Loading')
    })

    it('should ignore inherited prototype keys in get() safely', () => {
      const textInclude = new TextInclude()

      expect(textInclude.get('toString' as keyof TextAllPropsInclude)).toBeUndefined()
      expect(textInclude.get('constructor' as keyof TextAllPropsInclude)).toBeUndefined()

      const withProps = new TextInclude({ textLoading: 'Custom Loading' })
      expect(withProps.get('toString' as keyof TextAllPropsInclude)).toBeUndefined()
      expect(withProps.get('constructor' as keyof TextAllPropsInclude)).toBeUndefined()
    })

    it('should isolate global text mutations across separate SSR request contexts and support Unicode', () => {
      const requestFirst: Record<string, unknown> = {}
      const requestSecond: Record<string, unknown> = {}

      currentRequest = requestFirst
      TextInclude.initText({
        loading: 'Загрузка (Запрос А)',
        search: 'Tìm kiếm Tiếng Việt 🔍'
      })
      expect(new TextInclude().loading).toBe('Загрузка (Запрос А)')
      expect(new TextInclude().search).toBe('Tìm kiếm Tiếng Việt 🔍')

      currentRequest = requestSecond
      expect(new TextInclude().loading).toBe('Loading')
      expect(new TextInclude().search).toBe('Search')
    })
  })
})
