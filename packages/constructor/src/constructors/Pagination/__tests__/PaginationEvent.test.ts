// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { EventClickInclude } from '../../../classes/EventClickInclude'
import { ModelInclude } from '../../../classes/ModelInclude'
import { TextInclude } from '../../../classes/TextInclude'
import type { EventClickValue } from '../../../types/eventClickTypes'

import { PaginationEvent } from '../PaginationEvent'
import { PaginationPage } from '../PaginationPage'
import type { PaginationProps } from '../props'
import type { PaginationEmits } from '../types'

describe('PaginationEvent', () => {
  const createFixture = (initialProps: Partial<PaginationProps> = {}) => {
    const props = reactive<PaginationProps>({
      value: 1,
      rows: 10,
      count: 100,
      ...initialProps
    })
    const emits = vi.fn() as unknown as ConstrEmit<PaginationEmits>
    const eventClick = new EventClickInclude(props, undefined, emits)
    const modelRows = new ModelInclude<number>('rows', emits)
    const modelValue = new ModelInclude<number>('value', emits)
    const page = new PaginationPage(props, () => new TextInclude(props), () => new ModelInclude<number>('value'))

    const eventClickSpy = vi.spyOn(eventClick, 'onClick')
    const modelRowsSpy = vi.spyOn(modelRows, 'emit')
    const modelValueSpy = vi.spyOn(modelValue, 'emit')

    const handler = new PaginationEvent(
      () => eventClick,
      () => modelRows,
      () => modelValue,
      () => page,
      emits
    )

    return {
      props,
      emits,
      eventClick,
      modelRows,
      modelValue,
      page,
      eventClickSpy,
      modelRowsSpy,
      modelValueSpy,
      handler
    }
  }

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should update page value, emit modelValue, preserve detail, and delegate to EventClickInclude on default page click', () => {
      const { handler, emits, page, eventClickSpy, modelValueSpy, modelRowsSpy } = createFixture()
      const mouseEvent = new MouseEvent('click')
      const options: EventClickValue = { type: 'page', value: 3, detail: { source: 'toolbar' } }

      handler.onClick(mouseEvent, options)

      expect(page.value).toBe(3)
      expect(modelValueSpy).toHaveBeenCalledWith(3)
      expect(modelRowsSpy).not.toHaveBeenCalled()
      expect(eventClickSpy).toHaveBeenCalledWith(mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('update:value', 3)
      expect(emits).toHaveBeenCalledWith('update:modelValue', 3)
      expect(emits).toHaveBeenCalledWith('click', mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('clickLite', options)
    })

    it.each(['back', 'next', 'first', 'last', 'custom'] as const)(
      'should route navigation or fallback button type=%s to page value update and modelValue emit',
      (type) => {
        const { handler, page, modelValueSpy, modelRowsSpy, eventClickSpy } = createFixture()
        const mouseEvent = new MouseEvent('click')
        const options: EventClickValue = { type, value: 4, detail: undefined }

        handler.onClick(mouseEvent, options)

        expect(page.value).toBe(4)
        expect(modelValueSpy).toHaveBeenCalledWith(4)
        expect(modelRowsSpy).not.toHaveBeenCalled()
        expect(eventClickSpy).toHaveBeenCalledWith(mouseEvent, options)
      }
    )

    it('should emit more and moreLite without modifying page or emitting modelValue', () => {
      const { handler, emits, page, modelValueSpy, modelRowsSpy, eventClickSpy } = createFixture({ value: 2 })
      const mouseEvent = new MouseEvent('click')
      const options: EventClickValue = { type: 'more', value: 3, detail: undefined }

      handler.onClick(mouseEvent, options)

      expect(emits).toHaveBeenCalledWith('more', mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('moreLite', options)
      expect(emits).toHaveBeenCalledWith('click', mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('clickLite', options)
      expect(page.value).toBe(2)
      expect(modelValueSpy).not.toHaveBeenCalled()
      expect(modelRowsSpy).not.toHaveBeenCalled()
      expect(eventClickSpy).toHaveBeenCalledWith(mouseEvent, options)
    })

    it('should emit morePrev and morePrevLite without modifying page or emitting modelValue', () => {
      const { handler, emits, page, modelValueSpy, modelRowsSpy, eventClickSpy } = createFixture({ value: 3 })
      const mouseEvent = new MouseEvent('click')
      const options: EventClickValue = { type: 'morePrev', value: 2, detail: undefined }

      handler.onClick(mouseEvent, options)

      expect(emits).toHaveBeenCalledWith('morePrev', mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('morePrevLite', options)
      expect(emits).toHaveBeenCalledWith('click', mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('clickLite', options)
      expect(page.value).toBe(3)
      expect(modelValueSpy).not.toHaveBeenCalled()
      expect(modelRowsSpy).not.toHaveBeenCalled()
      expect(eventClickSpy).toHaveBeenCalledWith(mouseEvent, options)
    })

    it('should emit rows, rowsLite, update page rows, and emit modelRows on rows selection', () => {
      const { handler, emits, page, modelRowsSpy, modelValueSpy, eventClickSpy } = createFixture({ value: 2, rows: 10 })
      const mouseEvent = new MouseEvent('click')
      const options: EventClickValue = { type: 'rows', value: 25, detail: undefined }

      handler.onClick(mouseEvent, options)

      expect(emits).toHaveBeenCalledWith('rows', mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('rowsLite', options)
      expect(emits).toHaveBeenCalledWith('update:rows', 25)
      expect(emits).toHaveBeenCalledWith('update:modelRows', 25)
      expect(emits).toHaveBeenCalledWith('click', mouseEvent, options)
      expect(emits).toHaveBeenCalledWith('clickLite', options)
      expect(page.rows).toBe(25)
      expect(page.value).toBe(2)
      expect(modelRowsSpy).toHaveBeenCalledWith(25)
      expect(modelValueSpy).not.toHaveBeenCalled()
      expect(eventClickSpy).toHaveBeenCalledWith(mouseEvent, options)
    })

    it('should emit specialized events directly via onMore, onMorePrev, and onRows without side effects', () => {
      const { handler, emits, page, modelRowsSpy, modelValueSpy, eventClickSpy } = createFixture({ value: 2, rows: 10 })
      const mouseEvent = new MouseEvent('click')
      const moreOptions: EventClickValue = { type: 'more', value: 3, detail: undefined }
      const morePrevOptions: EventClickValue = { type: 'morePrev', value: 1, detail: undefined }
      const rowsOptions: EventClickValue = { type: 'rows', value: 50, detail: undefined }

      handler.onMore(mouseEvent, moreOptions)
      handler.onMorePrev(mouseEvent, morePrevOptions)
      handler.onRows(mouseEvent, rowsOptions)

      expect(emits).toHaveBeenCalledWith('more', mouseEvent, moreOptions)
      expect(emits).toHaveBeenCalledWith('moreLite', moreOptions)
      expect(emits).toHaveBeenCalledWith('morePrev', mouseEvent, morePrevOptions)
      expect(emits).toHaveBeenCalledWith('morePrevLite', morePrevOptions)
      expect(emits).toHaveBeenCalledWith('rows', mouseEvent, rowsOptions)
      expect(emits).toHaveBeenCalledWith('rowsLite', rowsOptions)
      expect(page.value).toBe(2)
      expect(page.rows).toBe(10)
      expect(modelValueSpy).not.toHaveBeenCalled()
      expect(modelRowsSpy).not.toHaveBeenCalled()
      expect(eventClickSpy).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, coercion, and nullish safety', () => {
    it('should parse numeric and whitespace-padded string values and floor positive decimals for page and rows', () => {
      const { handler, page, modelValueSpy, modelRowsSpy } = createFixture()
      const mouseEvent = new MouseEvent('click')

      handler.onClick(mouseEvent, { type: 'page', value: '6', detail: undefined })
      expect(page.value).toBe(6)
      expect(modelValueSpy).toHaveBeenCalledWith(6)

      handler.onClick(mouseEvent, { type: 'page', value: ' \t7.9\n ', detail: undefined })
      expect(page.value).toBe(7)
      expect(modelValueSpy).toHaveBeenCalledWith(7)

      handler.onClick(mouseEvent, { type: 'page', value: 4.8, detail: undefined })
      expect(page.value).toBe(4)
      expect(modelValueSpy).toHaveBeenCalledWith(4)

      handler.onClick(mouseEvent, { type: 'rows', value: ' 50 ', detail: undefined })
      expect(page.rows).toBe(50)
      expect(modelRowsSpy).toHaveBeenCalledWith(50)

      handler.onClick(mouseEvent, { type: 'rows', value: 25.7, detail: undefined })
      expect(page.rows).toBe(25)
      expect(modelRowsSpy).toHaveBeenCalledWith(25)
    })

    it('should safely fall back to 1 for page and rows when value is undefined, empty, 0, fractional < 1, negative, non-finite, boolean, object, or Symbol', () => {
      const invalidValues: unknown[] = [
        undefined,
        null,
        '',
        '   ',
        '\t\n',
        0,
        -0,
        0.9,
        '0.5',
        -5,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.NEGATIVE_INFINITY,
        'invalid',
        {},
        [],
        true,
        false,
        Symbol('invalid')
      ]

      invalidValues.forEach((invalidValue) => {
        const { handler, page, modelValueSpy, modelRowsSpy } = createFixture({ value: 5, rows: 20 })
        const mouseEvent = new MouseEvent('click')

        handler.onClick(mouseEvent, { type: 'page', value: invalidValue, detail: undefined })
        expect(page.value).toBe(1)
        expect(modelValueSpy).toHaveBeenCalledWith(1)

        handler.onClick(mouseEvent, { type: 'rows', value: invalidValue, detail: undefined })
        expect(page.rows).toBe(1)
        expect(modelRowsSpy).toHaveBeenCalledWith(1)
      })
    })

    it('should work safely when options and emits are omitted', () => {
      const props = reactive<PaginationProps>({ value: 3, rows: 10, count: 100 })
      const eventClick = new EventClickInclude(props)
      const modelRows = new ModelInclude<number>('rows')
      const modelValue = new ModelInclude<number>('value')
      const page = new PaginationPage(props, () => new TextInclude(props), () => new ModelInclude<number>('value'))
      const handler = new PaginationEvent(
        () => eventClick,
        () => modelRows,
        () => modelValue,
        () => page
      )
      const mouseEvent = new MouseEvent('click')

      expect(() => handler.onClick(mouseEvent)).not.toThrow()
      expect(page.value).toBe(1)

      expect(() => handler.onMore(mouseEvent)).not.toThrow()
      expect(() => handler.onMorePrev(mouseEvent)).not.toThrow()
      expect(() => handler.onRows(mouseEvent)).not.toThrow()
    })
  })

  describe('Lazy dependency instantiation, context binding, and extensibility', () => {
    it('should not invoke lazy getters during construction and should resolve only required dependencies per event type', () => {
      const props = reactive<PaginationProps>({ value: 1, rows: 10, count: 100 })
      const emits = vi.fn() as unknown as ConstrEmit<PaginationEmits>
      const eventClick = new EventClickInclude(props, undefined, emits)
      const modelRows = new ModelInclude<number>('rows', emits)
      const modelValue = new ModelInclude<number>('value', emits)
      const page = new PaginationPage(props, () => new TextInclude(props), () => new ModelInclude<number>('value'))

      const eventGetter = vi.fn(() => eventClick)
      const modelRowsGetter = vi.fn(() => modelRows)
      const modelValueGetter = vi.fn(() => modelValue)
      const pageGetter = vi.fn(() => page)

      const handler = new PaginationEvent(
        eventGetter,
        modelRowsGetter,
        modelValueGetter,
        pageGetter,
        emits
      )

      expect(eventGetter).not.toHaveBeenCalled()
      expect(modelRowsGetter).not.toHaveBeenCalled()
      expect(modelValueGetter).not.toHaveBeenCalled()
      expect(pageGetter).not.toHaveBeenCalled()

      const mouseEvent = new MouseEvent('click')

      // 'more' only needs eventClick
      handler.onClick(mouseEvent, { type: 'more', value: 2, detail: undefined })
      expect(eventGetter).toHaveBeenCalledTimes(1)
      expect(pageGetter).not.toHaveBeenCalled()
      expect(modelValueGetter).not.toHaveBeenCalled()
      expect(modelRowsGetter).not.toHaveBeenCalled()

      // 'rows' needs page, modelRows, and eventClick (not modelValue)
      handler.onClick(mouseEvent, { type: 'rows', value: 25, detail: undefined })
      expect(eventGetter).toHaveBeenCalledTimes(2)
      expect(pageGetter).toHaveBeenCalledTimes(1)
      expect(modelRowsGetter).toHaveBeenCalledTimes(1)
      expect(modelValueGetter).not.toHaveBeenCalled()

      // 'page' needs page, modelValue, and eventClick (not modelRows again)
      handler.onClick(mouseEvent, { type: 'page', value: 3, detail: undefined })
      expect(eventGetter).toHaveBeenCalledTimes(3)
      expect(pageGetter).toHaveBeenCalledTimes(2)
      expect(modelValueGetter).toHaveBeenCalledTimes(1)
      expect(modelRowsGetter).toHaveBeenCalledTimes(1)
    })

    it('should preserve bound this context when onClick is passed as a detached callback and support subclassing', () => {
      class CustomPaginationEvent extends PaginationEvent {
        normalize(value: unknown): number {
          return this.toPositiveNumber(value)
        }
      }

      const { eventClick, modelRows, modelValue, page, emits, modelValueSpy } = createFixture()
      const custom = new CustomPaginationEvent(
        () => eventClick,
        () => modelRows,
        () => modelValue,
        () => page,
        emits
      )

      const { onClick } = custom
      const mouseEvent = new MouseEvent('click')

      onClick(mouseEvent, { type: 'page', value: 5, detail: undefined })

      expect(page.value).toBe(5)
      expect(modelValueSpy).toHaveBeenCalledWith(5)
      expect(custom.normalize('12')).toBe(12)
      expect(custom.normalize(0)).toBe(1)
    })
  })
})
