import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { nextTick, ref, type ComputedRef, type Ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { MaskInclude } from '../MaskInclude'
import type { MaskPropsInclude } from '../basicTypes'
import type { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import type { FieldTypeInclude } from '../../../classes/Field/FieldTypeInclude'
import type { FieldType } from '../../../types/fieldTypes'

describe('MaskInclude', () => {
  let mockPropsRef: Ref<MaskPropsInclude>
  let mockValue: FieldValueInclude
  let mockTypeValue: Ref<FieldType | undefined>
  let mockType: FieldTypeInclude
  let maskInclude: MaskInclude

  beforeEach(() => {
    mockPropsRef = ref<MaskPropsInclude>({
      mask: '+1 (___) ___-____',
      maskNone: false,
      name: 'phoneInput',
      currency: 'USD',
      fraction: 2,
      fullOnly: true,
      language: 'ru-RU',
      modelValue: '123'
    })

    mockValue = {
      setFull: vi.fn()
    } as unknown as FieldValueInclude

    mockTypeValue = ref<FieldType | undefined>('text')
    mockType = {
      get item() {
        return mockTypeValue.value
      }
    } as unknown as FieldTypeInclude

    maskInclude = new MaskInclude(
      () => mockPropsRef.value,
      new DesignName('d1.mask'),
      undefined,
      undefined,
      undefined,
      () => mockValue,
      '',
      () => mockType
    )
    maskInclude.onMounted()
  })

  afterEach(() => {
    maskInclude.stopWatch()
    vi.restoreAllMocks()
  })

  it('should be active when mask string is provided and inactive when maskNone is true or non-mask type without mask', () => {
    expect(maskInclude.is).toBe(true)
    expect(maskInclude.active.value).toBe(true)

    mockPropsRef.value = {
      ...mockPropsRef.value,
      maskNone: true
    }
    expect(maskInclude.is).toBe(false)

    mockPropsRef.value = {
      ...mockPropsRef.value,
      mask: undefined,
      maskNone: false
    }
    expect(maskInclude.is).toBe(false)
  })

  it.each([
    'number',
    'number-format',
    'currency',
    'datetime',
    'date',
    'year-month',
    'time',
    'hour-minute'
  ] as const)('should be active when type is "%s" even without explicit mask prop', (type) => {
    mockPropsRef.value = {
      ...mockPropsRef.value,
      mask: undefined
    }
    mockTypeValue.value = type

    expect(maskInclude.is).toBe(true)
  })

  it('should assemble binds correctly for string/object masks, falsy values (0), and reactive valueDefault', () => {
    const stringBindings = maskInclude.binds.value
    expect(stringBindings.name).toBe('phoneInput')
    expect(stringBindings.currency).toBe('USD')
    expect(stringBindings.fraction).toBe(2)
    expect(stringBindings.fullOnly).toBe(true)
    expect(stringBindings.language).toBe('ru-RU')
    expect(stringBindings.value).toBe('123')
    expect(stringBindings.mask).toBe('+1 (___) ___-____')

    mockPropsRef.value = {
      ...mockPropsRef.value,
      mask: { mask: '****', view: '0' },
      modelValue: '',
      value: 'fallback'
    }

    const emptyModelBindings = maskInclude.binds.value
    expect(emptyModelBindings.mask).toBe('****')
    expect(emptyModelBindings.view).toBe('0')
    expect(emptyModelBindings.value).toBe('')

    mockPropsRef.value = {
      ...mockPropsRef.value,
      modelValue: undefined,
      value: '0'
    }
    expect(maskInclude.binds.value.value).toBe('0')

    const defaultRef = ref<string | number>(0)
    const reactiveDefaultInclude = new MaskInclude(
      () => ({ mask: '****' }),
      new DesignName('d1.input'),
      undefined,
      undefined,
      undefined,
      undefined,
      defaultRef
    )
    expect(reactiveDefaultInclude.binds.value.valueDefault).toBe(0)
  })

  it('should not overwrite maskAttrs or object mask properties with undefined top-level props', () => {
    mockPropsRef.value = {
      mask: {
        mask: '****',
        visible: false,
        currency: 'EUR',
        fraction: 4,
        fullOnly: true,
        language: 'de-DE'
      },
      maskAttrs: {
        name: 'customMaskName',
        currencyHide: true
      }
    }

    const bindings = maskInclude.binds.value
    expect(bindings.mask).toBe('****')
    expect(bindings.visible).toBe(false)
    expect(bindings.currency).toBe('EUR')
    expect(bindings.currencyHide).toBe(true)
    expect(bindings.fraction).toBe(4)
    expect(bindings.fullOnly).toBe(true)
    expect(bindings.language).toBe('de-DE')
    expect(bindings.name).toBe('customMaskName')
  })

  it('should spread object mask props without a nested mask key and still wrap array masks', () => {
    const standaloneProps = ref<MaskPropsInclude>({
      mask: {
        type: 'currency',
        currency: 'EUR',
        visible: false
      }
    })
    const standaloneInclude = new MaskInclude(
      () => standaloneProps.value,
      new DesignName('d1.input')
    )

    const objectBindings = standaloneInclude.binds.value
    expect(objectBindings.mask).toBeUndefined()
    expect(objectBindings.type).toBe('currency')
    expect(objectBindings.currency).toBe('EUR')
    expect(objectBindings.visible).toBe(false)

    standaloneProps.value = {
      mask: ['***-***', '****-****']
    }
    expect(standaloneInclude.binds.value.mask).toEqual(['***-***', '****-****'])
  })

  it('should not let FieldTypeInclude default "text" or non-mask type overwrite object mask/maskAttrs type and visible flags', () => {
    mockTypeValue.value = 'text'
    mockPropsRef.value = {
      mask: {
        type: 'currency',
        currency: 'EUR',
        visible: false
      },
      maskVisible: true
    }

    const currencyBindings = maskInclude.binds.value
    expect(currencyBindings.type).toBe('currency')
    expect(currencyBindings.currency).toBe('EUR')
    expect(currencyBindings.visible).toBe(false)

    mockTypeValue.value = 'tel'
    mockPropsRef.value = {
      mask: {
        type: 'date'
      },
      maskVisible: false
    }
    expect(maskInclude.binds.value.type).toBe('date')
    expect(maskInclude.binds.value.visible).toBe(false)

    mockTypeValue.value = 'number-format'
    mockPropsRef.value = {
      mask: {
        fraction: 3
      },
      maskVisible: true
    }
    expect(maskInclude.binds.value.type).toBe('number-format')
    expect(maskInclude.binds.value.fraction).toBe(3)

    mockTypeValue.value = 'text'
    mockPropsRef.value = {
      maskAttrs: {
        type: 'date'
      }
    }
    expect(maskInclude.binds.value.type).toBe('date')
  })

  it('should watch active state and call value.setFull(true) when deactivated and stop watching after stopWatch()', async () => {
    mockPropsRef.value = {
      ...mockPropsRef.value,
      mask: undefined,
      maskNone: true
    }
    await nextTick()

    expect(maskInclude.active.value).toBe(false)
    expect(mockValue.setFull).toHaveBeenCalledTimes(1)
    expect(mockValue.setFull).toHaveBeenCalledWith(true)

    maskInclude.stopWatch()

    mockPropsRef.value = {
      ...mockPropsRef.value,
      mask: '****',
      maskNone: false
    }
    await nextTick()

    mockPropsRef.value = {
      ...mockPropsRef.value,
      mask: undefined,
      maskNone: true
    }
    await nextTick()

    expect(mockValue.setFull).toHaveBeenCalledTimes(1)
  })

  it('should mount cleanly without value or type dependencies and isolate separate instances', () => {
    const standalone = new MaskInclude(
      () => ({ mask: '**' }),
      new DesignName('d1.input')
    )
    expect(() => standalone.onMounted()).not.toThrow()
    expect(standalone.is).toBe(true)
    expect(standalone.binds.value.class).toBe('d1-input__mask')
    standalone.stopWatch()
  })

  it('should match public TypeScript property signatures', () => {
    expectTypeOf(maskInclude.active).toEqualTypeOf<ComputedRef<boolean>>()
    expectTypeOf(maskInclude.is).toEqualTypeOf<boolean>()
  })
})
