// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { InputSearchQuery } from '../InputSearchQuery'
import type { FieldEventInclude } from '../../../classes/Field/FieldEventInclude'
import type { InputSearchProps } from '../props'

describe('InputSearchQuery', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const createQuery = (options: {
    initialValue?: string
    minQuery?: number
    delay?: number
    enabled?: boolean
    emits?: (...args: unknown[]) => void
  } = {}) => {
    const props = {
      minQuery: options.minQuery,
      delay: options.delay
    } as InputSearchProps

    const valueItem = ref(options.initialValue ?? '')
    const emits = options.emits ?? vi.fn()
    let isEnabledState = options.enabled ?? true

    const event = {
      isEnabled: vi.fn(() => isEnabledState),
      onInput: vi.fn((eventOrData: unknown, data?: { value?: string }) => {
        if (!isEnabledState) {
          return
        }

        const nextValue = String(
          data?.value
          ?? (eventOrData as { target?: { value?: string } })?.target?.value
          ?? ''
        )
        valueItem.value = nextValue
        emits('update:value', valueItem.value)
        emits('update:modelValue', valueItem.value)
        emits('inputLite', { value: valueItem.value })
      }),
      onChange: vi.fn(),
      onClear: vi.fn(() => {
        if (!isEnabledState) {
          return
        }

        valueItem.value = ''
        emits('update:value', '')
        emits('update:modelValue', '')
        emits('inputLite', { value: '' })
      })
    } as unknown as FieldEventInclude

    const searchQuery = new InputSearchQuery(
      props,
      () => event
    )

    return {
      searchQuery,
      valueItem,
      event,
      emits,
      setEnabled: (next: boolean) => {
        isEnabledState = next
      }
    }
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should initialize with loading false and draft undefined', () => {
      const { searchQuery } = createQuery({ delay: 320 })

      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
    })

    it('should debounce input, preserve draft while pending, and emit after delay', () => {
      const emits = vi.fn()
      const { searchQuery, valueItem, event } = createQuery({ delay: 300, emits })
      const inputEvent = { target: { value: 'search' } } as unknown as InputEvent

      searchQuery.onInput(inputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('search')
      expect(event.onInput).not.toHaveBeenCalled()
      expect(emits).not.toHaveBeenCalled()

      vi.advanceTimersByTime(299)
      expect(event.onInput).not.toHaveBeenCalled()
      expect(searchQuery.loading.value).toBe(true)

      vi.advanceTimersByTime(1)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
      expect(event.onInput).toHaveBeenCalledWith(inputEvent, undefined)
      expect(valueItem.value).toBe('search')
      expect(emits).toHaveBeenCalledWith('update:value', 'search')
      expect(emits).toHaveBeenCalledWith('update:modelValue', 'search')
    })

    it('should restart debounce timer on rapid consecutive inputs and only emit the latest', () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const { searchQuery, valueItem, event } = createQuery({ delay: 300 })

      searchQuery.onInput({ target: { value: 'v' } } as unknown as InputEvent)
      vi.advanceTimersByTime(200)
      expect(searchQuery.draft.value).toBe('v')

      searchQuery.onInput({ target: { value: 'vu' } } as unknown as InputEvent)
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)
      expect(searchQuery.draft.value).toBe('vu')

      vi.advanceTimersByTime(200)
      expect(event.onInput).not.toHaveBeenCalled()

      searchQuery.onInput({ target: { value: 'vue' } } as unknown as InputEvent)
      vi.advanceTimersByTime(300)

      expect(event.onInput).toHaveBeenCalledTimes(1)
      expect(valueItem.value).toBe('vue')
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
    })

    it('should support standard Event instances and forward data payload with priority over target.value', () => {
      const { searchQuery, valueItem, event } = createQuery({ delay: 200 })
      const rawEvent = new Event('input')
      const payload = { value: 'from-data', source: 'custom' }

      searchQuery.onInput(rawEvent, payload)
      expect(searchQuery.draft.value).toBe('from-data')

      vi.advanceTimersByTime(200)
      expect(event.onInput).toHaveBeenCalledWith(rawEvent, payload)
      expect(valueItem.value).toBe('from-data')
    })

    it('should flush pending debounce immediately on Enter keydown and ignore IME composition', () => {
      const emits = vi.fn()
      const { searchQuery, event } = createQuery({ delay: 500, emits })

      searchQuery.onInput({ target: { value: 'query' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('query')

      searchQuery.onKeydown(new KeyboardEvent('keydown', { key: 'a' }))
      expect(searchQuery.loading.value).toBe(true)
      expect(event.onInput).not.toHaveBeenCalled()

      searchQuery.onKeydown({ key: 'Enter', isComposing: true } as KeyboardEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(emits).not.toHaveBeenCalled()

      searchQuery.onKeydown({ key: 'Enter', isComposing: false } as KeyboardEvent)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
      expect(event.onInput).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('update:value', 'query')
      expect(emits).toHaveBeenCalledWith('update:modelValue', 'query')
      expect(emits).toHaveBeenCalledWith('inputLite', expect.objectContaining({ value: 'query' }))
    })

    it('should not emit input on Enter keydown when no timer is active', () => {
      const { searchQuery, event } = createQuery({ delay: 500 })

      searchQuery.onKeydown(new KeyboardEvent('keydown', { key: 'Enter' }))
      expect(event.onInput).not.toHaveBeenCalled()
    })

    it('should flush pending debounce before calling event.onChange on onChange', () => {
      const emits = vi.fn()
      const { searchQuery, event } = createQuery({ delay: 500, emits })
      const changeEvent = new Event('change')

      searchQuery.onInput({ target: { value: 'changed' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)

      searchQuery.onChange(changeEvent)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
      expect(event.onInput).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('update:value', 'changed')
      expect(event.onChange).toHaveBeenCalledWith(changeEvent)
    })

    it('should delegate directly to event.onChange when no debounce timer is active', () => {
      const { searchQuery, event } = createQuery({ delay: 500 })
      const changeEvent = new Event('change')

      searchQuery.onChange(changeEvent)
      expect(event.onInput).not.toHaveBeenCalled()
      expect(event.onChange).toHaveBeenCalledWith(changeEvent)
    })

    it('should stop timer, reset draft/loading, and delegate to event.onClear on onClear', () => {
      const emits = vi.fn()
      const { searchQuery, event } = createQuery({ delay: 300, emits })
      const clearEvent = new MouseEvent('click')

      searchQuery.onInput({ target: { value: 'test' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('test')

      searchQuery.onClear(clearEvent)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
      expect(event.onClear).toHaveBeenCalledWith(clearEvent)
      expect(emits).toHaveBeenCalledWith('update:value', '')
      expect(emits).toHaveBeenCalledWith('update:modelValue', '')
      expect(emits).toHaveBeenCalledWith('inputLite', expect.objectContaining({ value: '' }))

      vi.advanceTimersByTime(300)
      expect(event.onInput).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, minQuery thresholds, and delay edge cases', () => {
    it.each([
      { label: 'delay is 0', delay: 0 },
      { label: 'delay is omitted', delay: undefined },
      { label: 'delay is negative', delay: -100 },
      { label: 'delay is NaN', delay: Number.NaN },
      { label: 'delay is Infinity', delay: Number.POSITIVE_INFINITY }
    ])('should trigger immediately without loading state when $label', ({ delay }) => {
      const emits = vi.fn()
      const { searchQuery, valueItem, event } = createQuery({ delay, emits })

      searchQuery.onInput({ target: { value: 'instant' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
      expect(event.onInput).toHaveBeenCalledTimes(1)
      expect(valueItem.value).toBe('instant')
    })

    it('should not trigger input when length is strictly less than minQuery while preserving draft text', () => {
      const { searchQuery, event } = createQuery({ minQuery: 3, delay: 300 })
      searchQuery.onInput({ target: { value: 'ab' } } as unknown as InputEvent)

      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBe('ab')
      vi.advanceTimersByTime(300)
      expect(event.onInput).not.toHaveBeenCalled()
    })

    it('should cancel an active timer and keep draft text if subsequent input drops below minQuery', () => {
      const { searchQuery, event } = createQuery({ minQuery: 3, delay: 300 })

      searchQuery.onInput({ target: { value: 'abc' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('abc')

      searchQuery.onInput({ target: { value: 'ab' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBe('ab')

      vi.advanceTimersByTime(300)
      expect(event.onInput).not.toHaveBeenCalled()
    })

    it('should trigger input when length is greater than or equal to minQuery', () => {
      const { searchQuery, event, valueItem } = createQuery({ minQuery: 3, delay: 300 })
      searchQuery.onInput({ target: { value: 'abc' } } as unknown as InputEvent)

      expect(searchQuery.loading.value).toBe(true)
      vi.advanceTimersByTime(300)
      expect(event.onInput).toHaveBeenCalled()
      expect(valueItem.value).toBe('abc')
    })

    it('should trigger input when value is empty even if minQuery is set', () => {
      const { searchQuery, event, valueItem } = createQuery({
        initialValue: 'previous',
        minQuery: 3,
        delay: 300
      })

      searchQuery.onInput({ target: { value: '' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('')

      vi.advanceTimersByTime(300)
      expect(event.onInput).toHaveBeenCalled()
      expect(valueItem.value).toBe('')
    })

    it.each([
      { label: 'minQuery is 0', minQuery: 0 },
      { label: 'minQuery is negative', minQuery: -2 },
      { label: 'minQuery is NaN', minQuery: Number.NaN },
      { label: 'minQuery is Infinity', minQuery: Number.POSITIVE_INFINITY }
    ])('should fall back to 0 when $label', ({ minQuery }) => {
      const { searchQuery, event, valueItem } = createQuery({ minQuery, delay: 0 })

      searchQuery.onInput({ target: { value: 'x' } } as unknown as InputEvent)
      expect(event.onInput).toHaveBeenCalledTimes(1)
      expect(valueItem.value).toBe('x')
    })

    it('should preserve whitespace-only input without trimming when checking length and draft', () => {
      const { searchQuery, event, valueItem } = createQuery({ minQuery: 3, delay: 200 })

      searchQuery.onInput({ target: { value: '   ' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('   ')

      vi.advanceTimersByTime(200)
      expect(event.onInput).toHaveBeenCalledTimes(1)
      expect(valueItem.value).toBe('   ')
    })

    it('should handle numeric 0 and empty string in data.value without falsy fallback', () => {
      const { searchQuery, valueItem } = createQuery({ delay: 0 })

      searchQuery.onInput({ target: { value: 'ignored' } } as unknown as InputEvent, { value: 0 })
      expect(valueItem.value).toBe('0')

      searchQuery.onInput({ target: { value: 'ignored' } } as unknown as InputEvent, { value: '' })
      expect(valueItem.value).toBe('')
    })

    it('should ignore onInput and not set loading or draft when field is disabled or readonly', () => {
      const { searchQuery, event } = createQuery({ delay: 300, enabled: false })

      searchQuery.onInput({ target: { value: 'blocked' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()

      vi.advanceTimersByTime(300)
      expect(event.onInput).not.toHaveBeenCalled()
    })

    it('should cancel pending timer when field becomes disabled before onInput', () => {
      const { searchQuery, event, setEnabled } = createQuery({ delay: 300, enabled: true })

      searchQuery.onInput({ target: { value: 'active' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)

      setEnabled(false)
      searchQuery.onInput({ target: { value: 'disabled' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()

      vi.advanceTimersByTime(300)
      expect(event.onInput).not.toHaveBeenCalled()
    })
  })

  describe('Multilingual and Unicode handling', () => {
    it.each([
      'Привет Мир',
      'tiếng Việt',
      '日本語検索',
      '🚀🔥'
    ])('should preserve Unicode query string "%s" across debounce', (queryText) => {
      const { searchQuery, valueItem } = createQuery({ minQuery: 2, delay: 150 })

      searchQuery.onInput({ target: { value: queryText } } as unknown as InputEvent)
      expect(searchQuery.draft.value).toBe(queryText)

      vi.advanceTimersByTime(150)
      expect(valueItem.value).toBe(queryText)
      expect(searchQuery.draft.value).toBeUndefined()
    })
  })

  describe('Lifecycle, instance isolation, and resource cleanup', () => {
    it('should stop timer on onUnmounted and cancel pending search', () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const { searchQuery, event } = createQuery({ delay: 300 })

      searchQuery.onInput({ target: { value: 'test' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('test')

      searchQuery.onUnmounted()
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()

      vi.advanceTimersByTime(300)
      expect(event.onInput).not.toHaveBeenCalled()
    })

    it('should reset loading and draft when stopAll runs before onUnmounted (DesignLogicAbstract sequence)', () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const { searchQuery, event } = createQuery({ delay: 300 })

      searchQuery.onInput({ target: { value: 'queued' } } as unknown as InputEvent)
      expect(searchQuery.loading.value).toBe(true)
      expect(searchQuery.draft.value).toBe('queued')

      searchQuery.stopAll()
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)

      searchQuery.onUnmounted()
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()

      vi.advanceTimersByTime(300)
      expect(event.onInput).not.toHaveBeenCalled()
    })

    it('should treat stopTimer as an idempotent no-op when no timer is active', () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const { searchQuery } = createQuery({ delay: 300 })

      searchQuery.stopTimer()
      searchQuery.stopTimer()

      expect(clearTimeoutSpy).not.toHaveBeenCalled()
      expect(searchQuery.loading.value).toBe(false)
      expect(searchQuery.draft.value).toBeUndefined()
    })

    it('should isolate timers, loading, and draft state across multiple instances', () => {
      const first = createQuery({ delay: 200 })
      const second = createQuery({ delay: 400 })

      first.searchQuery.onInput({ target: { value: 'alpha' } } as unknown as InputEvent)
      second.searchQuery.onInput({ target: { value: 'beta' } } as unknown as InputEvent)

      expect(first.searchQuery.loading.value).toBe(true)
      expect(second.searchQuery.loading.value).toBe(true)
      expect(first.searchQuery.draft.value).toBe('alpha')
      expect(second.searchQuery.draft.value).toBe('beta')

      vi.advanceTimersByTime(200)
      expect(first.searchQuery.loading.value).toBe(false)
      expect(first.valueItem.value).toBe('alpha')
      expect(second.searchQuery.loading.value).toBe(true)
      expect(second.valueItem.value).toBe('')

      first.searchQuery.onUnmounted()
      expect(second.searchQuery.loading.value).toBe(true)

      vi.advanceTimersByTime(200)
      expect(second.searchQuery.loading.value).toBe(false)
      expect(second.valueItem.value).toBe('beta')
    })
  })
})
