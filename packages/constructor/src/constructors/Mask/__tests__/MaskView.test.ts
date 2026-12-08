import { describe, it, expect, expectTypeOf, vi, beforeEach } from 'vitest'
import { computed, reactive, ref, type ComputedRef } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { MaskView } from '../MaskView'
import { MASK_CHAR_DELETE, MASK_VIEW_DEFAULT, type MaskViewList } from '../basicTypes'
import type { MaskDate } from '../MaskDate'
import type { MaskFormat } from '../MaskFormat'
import type { MaskItem } from '../MaskItem'
import type { MaskRubber } from '../MaskRubber'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskType } from '../MaskType'
import type { MaskValidation } from '../MaskValidation'
import type { MaskValueBasic } from '../MaskValueBasic'
import type { MaskProps } from '../props'

const createHarness = (
  initialOptions: {
    props?: MaskProps
    isDate?: boolean
    isCurrencyOrNumber?: boolean
    dateView?: Record<string, string | undefined>
    formatView?: string
    specialChars?: string[]
    specialViews?: Record<string, string | undefined>
    transitionChars?: string[]
    errorGroups?: string[]
    maskChars?: string[]
    valueBasic?: string
  } = {}
) => {
  const props = reactive<MaskProps>({ view: '_', ...(initialOptions.props ?? {}) })
  const isDate = ref(initialOptions.isDate ?? false)
  const isCurrencyOrNumber = ref(initialOptions.isCurrencyOrNumber ?? false)
  const formatView = ref(initialOptions.formatView ?? '0')
  const maskChars = ref<string[]>(initialOptions.maskChars ?? ['+', '*', '*'])
  const valueBasic = ref<string>(initialOptions.valueBasic ?? '+5')

  const specialSet = new Set(initialOptions.specialChars ?? ['*'])
  const specialViews = initialOptions.specialViews ?? {}
  const dateView = initialOptions.dateView ?? {}
  const transitionSet = ref(new Set(initialOptions.transitionChars ?? []))
  const errorSet = ref(new Set(initialOptions.errorGroups ?? []))

  const dateMock = {
    getView: vi.fn((group: string) => dateView[group])
  } as unknown as MaskDate

  const formatMock = {
    get view() {
      return formatView.value
    }
  } as unknown as MaskFormat

  const maskMock = {
    item: computed(() => maskChars.value)
  } as unknown as MaskItem

  const rubberMock = {
    isTransition: vi.fn((char: string) => transitionSet.value.has(char))
  } as unknown as MaskRubber

  const specialMock = {
    isSpecial: vi.fn((char: string) => specialSet.has(char)),
    getView: vi.fn((char: string) => specialViews[char])
  } as unknown as MaskSpecial

  const typeMock = {
    isDate: () => isDate.value,
    isCurrencyOrNumber: () => isCurrencyOrNumber.value
  } as unknown as MaskType

  const validationMock = {
    isError: vi.fn((group: string) => errorSet.value.has(group))
  } as unknown as MaskValidation

  const valueBasicMock = {
    chars: computed(() => Array.from(valueBasic.value)),
    item: computed(() => valueBasic.value)
  } as unknown as MaskValueBasic

  const instance = new MaskView(
    props,
    new DesignName('d1.mask'),
    () => dateMock,
    () => formatMock,
    () => maskMock,
    () => rubberMock,
    () => specialMock,
    () => typeMock,
    () => validationMock,
    () => valueBasicMock
  )

  return {
    instance,
    props,
    isDate,
    isCurrencyOrNumber,
    formatView,
    maskChars,
    valueBasic,
    transitionSet,
    errorSet
  }
}

describe('MaskView', () => {
  let harness: ReturnType<typeof createHarness>

  beforeEach(() => {
    harness = createHarness()
  })

  it('should generate view list items with standard, special, and placeholder statuses', () => {
    const items = harness.instance.item.value

    expect(items).toEqual([
      {
        className: 'd1-mask__character__item d1-mask__character__item--standard',
        value: '+'
      },
      {
        className: 'd1-mask__character__item d1-mask__character__item--special',
        value: '5'
      },
      {
        className: 'd1-mask__character__item d1-mask__character__item--placeholder',
        value: '_'
      }
    ])
  })

  it('should assign error class when validation reports an error for a filled special group', () => {
    harness.errorSet.value = new Set(['*'])

    const items = harness.instance.item.value
    expect(items[0].className).toBe('d1-mask__character__item d1-mask__character__item--standard')
    expect(items[1].className).toBe('d1-mask__character__item d1-mask__character__item--error')
    expect(items[2].className).toBe('d1-mask__character__item d1-mask__character__item--placeholder')
  })

  it('should assign transition class for unfilled rubber transition delimiters', () => {
    const currencyHarness = createHarness({
      maskChars: ['n', '.', 'f'],
      valueBasic: '1',
      specialChars: ['n', 'f'],
      transitionChars: ['.']
    })

    const items = currencyHarness.instance.item.value
    expect(items[1].className).toBe('d1-mask__character__item d1-mask__character__item--transition')
    expect(items[1].value).toBe('.')
    expect(items[2].className).toBe('d1-mask__character__item d1-mask__character__item--placeholder')
  })

  it('should return valueBasic directly on input when no deleted placeholders exist and replace MASK_CHAR_DELETE otherwise', () => {
    expect(harness.instance.input.value).toBe('+5')

    harness.valueBasic.value = `+${MASK_CHAR_DELETE}9`
    expect(harness.instance.input.value).toBe('+_9')

    const items = harness.instance.item.value
    expect(items[1].className).toBe('d1-mask__character__item d1-mask__character__item--placeholder')
    expect(items[1].value).toBe('_')
    expect(items[2].className).toBe('d1-mask__character__item d1-mask__character__item--special')
    expect(items[2].value).toBe('9')
  })

  it('should safely handle MASK_CHAR_DELETE beyond mask length in input', () => {
    harness.maskChars.value = ['+']
    harness.valueBasic.value = `+${MASK_CHAR_DELETE}`

    expect(harness.instance.input.value).toBe('+')
  })

  it('should prioritize date, currency/number, special, props.view, and MASK_VIEW_DEFAULT placeholders', () => {
    const dateHarness = createHarness({
      isDate: true,
      dateView: { Y: 'y' },
      specialChars: ['Y', 'M'],
      specialViews: { M: 'm' },
      maskChars: ['Y', 'M'],
      valueBasic: '',
      props: { view: '#' }
    })

    expect(dateHarness.instance.item.value[0].value).toBe('y')
    expect(dateHarness.instance.item.value[1].value).toBe('m')

    const numberHarness = createHarness({
      isCurrencyOrNumber: true,
      formatView: '0',
      specialChars: ['n'],
      maskChars: ['n'],
      valueBasic: '',
      props: { view: '#' }
    })
    expect(numberHarness.instance.item.value[0].value).toBe('0')

    harness.props.view = undefined
    expect(harness.instance.item.value[2].value).toBe(MASK_VIEW_DEFAULT)
  })

  it('should preserve 4-byte emoji characters per mask slot without surrogate splitting', () => {
    const emojiHarness = createHarness({
      maskChars: ['*', '*', '*', '*'],
      valueBasic: `🚀${MASK_CHAR_DELETE}🔥✨`
    })

    expect(emojiHarness.instance.item.value.map(entry => entry.value)).toEqual(['🚀', '_', '🔥', '✨'])
    expect(emojiHarness.instance.input.value).toBe('🚀_🔥✨')
  })

  it('should keep state isolated across separate instances', () => {
    const first = createHarness({ valueBasic: '+1' })
    const second = createHarness({ valueBasic: '+9' })

    expect(first.instance.input.value).toBe('+1')
    expect(second.instance.input.value).toBe('+9')
  })

  it('should match public TypeScript property signatures', () => {
    expectTypeOf(harness.instance.item).toEqualTypeOf<ComputedRef<MaskViewList>>()
    expectTypeOf(harness.instance.input).toEqualTypeOf<ComputedRef<string>>()
  })
})
