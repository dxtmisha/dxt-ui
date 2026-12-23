// @vitest-environment node
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldArrowInclude } from '../FieldArrowInclude'
import { FieldTypeInclude } from '../FieldTypeInclude'
import type { FieldValueInclude } from '../FieldValueInclude'
import type { FieldAllProps, FieldArrowProps, FieldType } from '../../../types/fieldTypes'

describe('FieldArrowInclude', () => {
  let mockValue: {
    number: number
    set: ReturnType<typeof vi.fn>
    setFull: ReturnType<typeof vi.fn>
  }

  beforeEach(() => {
    mockValue = {
      number: 10,
      set: vi.fn((nextValue: string) => {
        mockValue.number = Number(nextValue)
      }),
      setFull: vi.fn()
    }
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should return a value from outside of the range into the range', () => {
      const arrow = new FieldArrowInclude(
        { arrow: 'stepper', min: 10, max: 20 },
        () => mockValue as unknown as FieldValueInclude
      )

      mockValue.number = 0
      arrow.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('10')

      mockValue.number = 150
      arrow.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('20')
    })

    it('should detect arrow enabled state, carousel/stepper modes, and preserve return types', () => {
      const arrowStepper = new FieldArrowInclude(
        { arrow: 'stepper', arrowAlign: 'right' },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(arrowStepper.is).toBe(true)
      expect(arrowStepper.get()).toBe('stepper')
      expect(arrowStepper.isStepper()).toBe(true)
      expect(arrowStepper.isCarousel()).toBe(false)
      expect(arrowStepper.align()).toBe('right')

      expectTypeOf(arrowStepper.is).toEqualTypeOf<boolean>()
      expectTypeOf(arrowStepper.disabledPrevious).toEqualTypeOf<boolean>()
      expectTypeOf(arrowStepper.disabledNext).toEqualTypeOf<boolean>()
      expectTypeOf(arrowStepper.get()).toEqualTypeOf<FieldArrowProps['arrow'] | undefined>()
      expectTypeOf(arrowStepper.align()).toEqualTypeOf<FieldArrowProps['arrowAlign']>()

      const arrowCarousel = new FieldArrowInclude(
        { arrow: 'carousel', arrowAlign: 'center' },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(arrowCarousel.is).toBe(true)
      expect(arrowCarousel.get()).toBe('carousel')
      expect(arrowCarousel.isStepper()).toBe(false)
      expect(arrowCarousel.isCarousel()).toBe(true)
      expect(arrowCarousel.align()).toBe('center')

      const arrowNone = new FieldArrowInclude(
        { arrow: 'none', arrowAlign: 'left' },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(arrowNone.is).toBe(false)
      expect(arrowNone.get()).toBe('none')
      expect(arrowNone.align()).toBe('left')

      const arrowUndefined = new FieldArrowInclude(
        {},
        () => mockValue as unknown as FieldValueInclude
      )
      expect(arrowUndefined.is).toBe(false)
      expect(arrowUndefined.get()).toBeUndefined()
      expect(arrowUndefined.align()).toBeUndefined()
    })

    it.each<FieldType>(['number', 'number-format'])(
      'should resolve arrow="auto" to stepper and enable is for type="%s"',
      (type) => {
        const typeInclude = new FieldTypeInclude({ type })
        const arrow = new FieldArrowInclude(
          { arrow: 'auto' },
          () => mockValue as unknown as FieldValueInclude,
          () => typeInclude
        )

        expect(arrow.get()).toBe('stepper')
        expect(arrow.isStepper()).toBe(true)
        expect(arrow.isCarousel()).toBe(false)
        expect(arrow.is).toBe(true)
      }
    )

    it.each<FieldType>(['text', 'search', 'currency', 'email', 'password', 'tel', 'url'])(
      'should keep arrow="auto" inactive (is === false) for non-number type="%s"',
      (type) => {
        const typeInclude = new FieldTypeInclude({ type })
        const arrow = new FieldArrowInclude(
          { arrow: 'auto' },
          () => mockValue as unknown as FieldValueInclude,
          () => typeInclude
        )

        expect(arrow.get()).toBe('auto')
        expect(arrow.isStepper()).toBe(false)
        expect(arrow.isCarousel()).toBe(false)
        expect(arrow.is).toBe(false)
      }
    )

    it('should handle omitted or undefined-returning type callback safely for arrow="auto"', () => {
      const arrowNoType = new FieldArrowInclude(
        { arrow: 'auto' },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(arrowNoType.get()).toBe('auto')
      expect(arrowNoType.is).toBe(false)

      const arrowUndefinedType = new FieldArrowInclude(
        { arrow: 'auto' },
        () => mockValue as unknown as FieldValueInclude,
        () => undefined
      )
      expect(() => arrowUndefinedType.get()).not.toThrow()
      expect(arrowUndefinedType.get()).toBe('auto')
      expect(arrowUndefinedType.is).toBe(false)
    })

    it('should step value with default step, step prop, and arrowStep priority', () => {
      const defaultArrow = new FieldArrowInclude(
        {},
        () => mockValue as unknown as FieldValueInclude
      )
      expect(defaultArrow.next()).toBe(defaultArrow)
      expect(mockValue.set).toHaveBeenLastCalledWith('11')
      expect(mockValue.setFull).toHaveBeenLastCalledWith(true)
      expect(mockValue.set.mock.invocationCallOrder.at(-1)).toBeLessThan(
        mockValue.setFull.mock.invocationCallOrder.at(-1) ?? 0
      )
      expect(defaultArrow.previous()).toBe(defaultArrow)
      expect(mockValue.set).toHaveBeenLastCalledWith('10')
      expect(mockValue.setFull).toHaveBeenLastCalledWith(true)

      const stepArrow = new FieldArrowInclude(
        { step: 2, min: 0, max: 20 },
        () => mockValue as unknown as FieldValueInclude
      )
      stepArrow.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('8')
      stepArrow.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('10')

      const priorityArrow = new FieldArrowInclude(
        { arrowStep: 3, step: 2, min: 0 },
        () => mockValue as unknown as FieldValueInclude
      )
      priorityArrow.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('7')
    })

    it('should cap value to min/max on overshoot and jump directly via toMin()/toMax()', () => {
      mockValue.number = 1
      const minArrow = new FieldArrowInclude(
        { step: 2, min: 0 },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(minArrow.disabledPrevious).toBe(false)
      minArrow.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('0')
      expect(minArrow.disabledPrevious).toBe(true)

      mockValue.set.mockClear()
      minArrow.previous()
      expect(mockValue.set).not.toHaveBeenCalled()

      mockValue.number = 19
      const maxArrow = new FieldArrowInclude(
        { step: 2, max: 20 },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(maxArrow.disabledNext).toBe(false)
      maxArrow.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('20')
      expect(maxArrow.disabledNext).toBe(true)

      mockValue.set.mockClear()
      maxArrow.next()
      expect(mockValue.set).not.toHaveBeenCalled()

      mockValue.number = 10
      const jumpArrow = new FieldArrowInclude(
        { min: 2, max: 25 },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(jumpArrow.toMin()).toBe(jumpArrow)
      expect(mockValue.number).toBe(2)
      expect(mockValue.setFull).toHaveBeenLastCalledWith(true)
      expect(jumpArrow.toMax()).toBe(jumpArrow)
      expect(mockValue.number).toBe(25)
      expect(mockValue.setFull).toHaveBeenLastCalledWith(true)

      const unboundedArrow = new FieldArrowInclude(
        {},
        () => mockValue as unknown as FieldValueInclude
      )
      mockValue.set.mockClear()
      unboundedArrow.toMin()
      unboundedArrow.toMax()
      expect(mockValue.set).not.toHaveBeenCalled()
    })
  })

  describe('Floating-point precision, step sanitization, and boundary edge cases', () => {
    it('should avoid IEEE-754 floating-point drift for decimal and scientific steps', () => {
      mockValue.number = 0.2
      const decimalArrow = new FieldArrowInclude(
        { step: 0.1 },
        () => mockValue as unknown as FieldValueInclude
      )
      decimalArrow.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('0.3')

      decimalArrow.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('0.2')

      mockValue.number = 0.1
      decimalArrow.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('0')

      mockValue.number = 0.1
      const twoDecimalsArrow = new FieldArrowInclude(
        { step: '0.05' },
        () => mockValue as unknown as FieldValueInclude
      )
      twoDecimalsArrow.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('0.15')

      mockValue.number = 1e-7
      const scientificArrow = new FieldArrowInclude(
        { step: 1e-7 },
        () => mockValue as unknown as FieldValueInclude
      )
      scientificArrow.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('2e-7')
    })

    it('should safely fallback step when arrowStep or step is "any", empty, zero, negative, or non-finite', () => {
      const anyStepArrow = new FieldArrowInclude(
        { step: 'any' },
        () => mockValue as unknown as FieldValueInclude
      )
      anyStepArrow.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('11')

      mockValue.number = 10
      const emptyArrowStep = new FieldArrowInclude(
        { arrowStep: '', step: 5 },
        () => mockValue as unknown as FieldValueInclude
      )
      emptyArrowStep.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('15')

      mockValue.number = 10
      const zeroArrowStep = new FieldArrowInclude(
        { arrowStep: 0, step: 4 },
        () => mockValue as unknown as FieldValueInclude
      )
      zeroArrowStep.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('6')

      mockValue.number = 10
      const negativeStep = new FieldArrowInclude(
        { step: -3, min: 0, max: 20 },
        () => mockValue as unknown as FieldValueInclude
      )
      negativeStep.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('11')

      mockValue.number = 10
      const nonFiniteStep = new FieldArrowInclude(
        { arrowStep: Number.NaN, step: Number.POSITIVE_INFINITY },
        () => mockValue as unknown as FieldValueInclude
      )
      nonFiniteStep.next()
      expect(mockValue.set).toHaveBeenLastCalledWith('11')
    })

    it('should handle numeric 0, negative, formatted string, and invalid/whitespace min and max boundaries', () => {
      mockValue.number = 0
      const zeroMaxArrow = new FieldArrowInclude(
        { step: 2, max: 0 },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(zeroMaxArrow.disabledPrevious).toBe(false)
      expect(zeroMaxArrow.disabledNext).toBe(true)
      zeroMaxArrow.previous()
      expect(mockValue.set).toHaveBeenLastCalledWith('-2')

      mockValue.number = -5
      const stringBoundsArrow = new FieldArrowInclude(
        { min: '-5', max: '1 000,5' },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(stringBoundsArrow.disabledPrevious).toBe(true)
      expect(stringBoundsArrow.isNext(1000)).toBe(true)
      expect(stringBoundsArrow.isNext(1000.5)).toBe(false)

      mockValue.number = -10
      const invalidBoundsArrow = new FieldArrowInclude(
        { min: '   ', max: '' },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(invalidBoundsArrow.disabledPrevious).toBe(false)
      expect(invalidBoundsArrow.disabledNext).toBe(false)

      const nanBoundsArrow = new FieldArrowInclude(
        { min: Number.NaN, max: 'abc' },
        () => mockValue as unknown as FieldValueInclude
      )
      expect(nanBoundsArrow.disabledPrevious).toBe(false)
      expect(nanBoundsArrow.disabledNext).toBe(false)
    })
  })

  describe('Immutability, reactivity, and SSR isomorphism', () => {
    it('should accept readonly frozen props without mutation and isolate instances', () => {
      const frozenProps = Object.freeze({ arrow: 'stepper', step: 2, min: 0, max: 10 } as const)
      const valueFirst = {
        number: 4,
        set: vi.fn((value: string) => {
          valueFirst.number = Number(value)
        }),
        setFull: vi.fn()
      }
      const valueSecond = {
        number: 8,
        set: vi.fn((value: string) => {
          valueSecond.number = Number(value)
        }),
        setFull: vi.fn()
      }

      const firstArrow = new FieldArrowInclude(frozenProps, () => valueFirst as unknown as FieldValueInclude)
      const secondArrow = new FieldArrowInclude(frozenProps, () => valueSecond as unknown as FieldValueInclude)

      firstArrow.next()
      secondArrow.previous()

      expect(valueFirst.number).toBe(6)
      expect(valueSecond.number).toBe(6)
      expect(frozenProps).toEqual({ arrow: 'stepper', step: 2, min: 0, max: 10 })
    })

    it('should react dynamically to reactive props changes', () => {
      const props = reactive<FieldAllProps>({ arrow: 'auto', type: 'text', min: 0, max: 20 })
      const typeInclude = new FieldTypeInclude(props)
      const arrow = new FieldArrowInclude(
        props,
        () => mockValue as unknown as FieldValueInclude,
        () => typeInclude
      )

      expect(arrow.is).toBe(false)
      expect(arrow.disabledNext).toBe(false)

      props.type = 'number'
      expect(arrow.is).toBe(true)
      expect(arrow.isStepper()).toBe(true)

      props.max = 10
      expect(arrow.disabledNext).toBe(true)

      props.arrow = 'carousel'
      expect(arrow.isCarousel()).toBe(true)
    })

    it('should render deterministically during SSR without browser DOM globals', async () => {
      const SsrFieldArrowComponent = defineComponent({
        setup() {
          const typeInclude = new FieldTypeInclude({ type: 'number' })
          const arrow = new FieldArrowInclude(
            { arrow: 'auto', min: 0, max: 10 },
            () => ({ number: 0, set: vi.fn(), setFull: vi.fn() } as unknown as FieldValueInclude),
            () => typeInclude
          )

          return () => h('div', {
            'data-mode': arrow.get(),
            'data-enabled': String(arrow.is),
            'data-disabled-prev': String(arrow.disabledPrevious),
            'data-disabled-next': String(arrow.disabledNext)
          })
        }
      })

      const html = await renderToString(createSSRApp(SsrFieldArrowComponent))
      expect(html).toBe('<div data-mode="stepper" data-enabled="true" data-disabled-prev="true" data-disabled-next="false"></div>')
    })
  })
})
