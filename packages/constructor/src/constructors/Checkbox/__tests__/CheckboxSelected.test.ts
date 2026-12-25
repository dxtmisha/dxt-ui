// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'

import { CheckboxSelected } from '../CheckboxSelected'
import type { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import type { ModelInclude } from '../../../classes/ModelInclude'
import type { CheckboxProps } from '../props'

/**
 * Creates a CheckboxSelected instance inside an effectScope for testing lifecycle and watchers.
 *
 * Создаёт экземпляр CheckboxSelected внутри effectScope для тестирования жизненного цикла и наблюдателей.
 * @param initialProps initial checkbox properties / начальные свойства флажка
 * @param mockValueItem reactive value ref / реактивная ссылка значения
 * @returns instance, reactive props, mocks, and scope cleanup / экземпляр, реактивные свойства, моки и очистка области
 */
function createCheckboxSelected(
  initialProps: Partial<CheckboxProps>,
  mockValueItem = ref<boolean>(false)
) {
  const scope = effectScope()
  const props = reactive<CheckboxProps>({
    selected: undefined,
    valueVariant: undefined,
    ...initialProps
  })

  const mockValue = {
    item: mockValueItem,
    set: vi.fn((value: boolean) => {
      mockValueItem.value = value
    })
  } as unknown as FieldValueInclude<boolean>

  const mockModel = {
    emit: vi.fn()
  } as unknown as ModelInclude<string | undefined>

  let checkboxSelected!: CheckboxSelected

  scope.run(() => {
    checkboxSelected = new CheckboxSelected(
      props,
      () => mockValue,
      () => mockModel
    )
  })

  return {
    checkboxSelected,
    props,
    mockValue,
    mockModel,
    mount: () => {
      scope.run(() => {
        checkboxSelected.onMounted()
      })
    },
    stop: () => scope.stop()
  }
}

describe('CheckboxSelected', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
    vi.restoreAllMocks()
  })

  describe('Static predicate', () => {
    it('should return true when selected or valueVariant is defined and false otherwise', () => {
      expectTypeOf(CheckboxSelected.is({})).toEqualTypeOf<boolean>()
      expect(CheckboxSelected.is()).toBe(false)
      expect(CheckboxSelected.is({})).toBe(false)
      expect(CheckboxSelected.is({ selected: '' })).toBe(true)
      expect(CheckboxSelected.is({ modelSelected: '' })).toBe(true)
      expect(CheckboxSelected.is({ modelSelected: 'first' })).toBe(true)
      expect(CheckboxSelected.is({ valueVariant: '' })).toBe(true)
      expect(CheckboxSelected.is({ valueVariant: 0 })).toBe(true)
      expect(CheckboxSelected.is({ valueVariant: false })).toBe(true)
      expect(CheckboxSelected.is({ selected: 'yes', valueVariant: 'yes' })).toBe(true)
    })
  })

  describe('Initialization and synchronous setup', () => {
    it('should not mutate value when selected is undefined on creation', () => {
      const { mockValue, mockModel, stop } = createCheckboxSelected({
        selected: undefined,
        valueVariant: 'yes'
      })
      cleanups.push(stop)

      expect(mockValue.set).not.toHaveBeenCalled()
      expect(mockModel.emit).not.toHaveBeenCalled()
    })

    it('should set value to true synchronously when selected matches valueVariant', () => {
      const { mockValue, mockModel, stop } = createCheckboxSelected({
        selected: 'yes',
        valueVariant: 'yes'
      })
      cleanups.push(stop)

      expect(mockValue.set).toHaveBeenCalledWith(true)
      expect(mockModel.emit).not.toHaveBeenCalled()
    })

    it('should set value to false synchronously when selected does not match valueVariant', () => {
      const { mockValue, stop } = createCheckboxSelected({
        selected: 'no',
        valueVariant: 'yes'
      })
      cleanups.push(stop)

      expect(mockValue.set).toHaveBeenCalledWith(false)
    })
  })

  describe('Lifecycle watchers and model emission', () => {
    it('should not watch changes before onMounted and should sync after onMounted', async () => {
      const { props, mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: 'no',
        valueVariant: 'yes'
      })
      cleanups.push(stop)

      props.selected = 'yes'
      await nextTick()
      expect(mockValue.set).toHaveBeenLastCalledWith(false)
      expect(mockModel.emit).not.toHaveBeenCalled()

      props.selected = 'no'
      mount()

      props.selected = 'yes'
      await nextTick()
      expect(mockValue.set).toHaveBeenLastCalledWith(true)
      expect(mockModel.emit).toHaveBeenCalledWith('yes')
    })

    it('should emit selected variant when value.item becomes truthy after mount', async () => {
      const valueItem = ref<boolean>(false)
      const { mockModel, mount, stop } = createCheckboxSelected({
        selected: undefined,
        valueVariant: 'option-a'
      }, valueItem)
      cleanups.push(stop)

      mount()
      valueItem.value = true
      await nextTick()

      expect(mockModel.emit).toHaveBeenCalledTimes(1)
      expect(mockModel.emit).toHaveBeenCalledWith('option-a')
    })

    it('should handle numeric 0 valueVariant properly when checked and on round-trip selected update', async () => {
      const valueItem = ref<boolean>(false)
      const { props, mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: undefined,
        valueVariant: 0
      }, valueItem)
      cleanups.push(stop)

      mount()
      valueItem.value = true
      await nextTick()

      expect(mockModel.emit).toHaveBeenCalledWith('0')

      props.selected = '0'
      await nextTick()
      expect(mockValue.set).toHaveBeenLastCalledWith(true)
    })

    it('should not match empty selected string or emit empty string when valueVariant is undefined', async () => {
      const valueItem = ref<boolean>(false)
      const { mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: '',
        valueVariant: undefined
      }, valueItem)
      cleanups.push(stop)

      expect(mockValue.set).toHaveBeenCalledWith(false)

      mount()
      valueItem.value = true
      await nextTick()

      expect(mockModel.emit).not.toHaveBeenCalled()
    })

    it('should resynchronize checked state when valueVariant changes dynamically while selected is set', async () => {
      const valueItem = ref<boolean>(false)
      const { props, mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: 'option-b',
        valueVariant: 'option-a'
      }, valueItem)
      cleanups.push(stop)

      expect(mockValue.set).toHaveBeenLastCalledWith(false)

      mount()
      props.valueVariant = 'option-b'
      await nextTick()

      expect(mockValue.set).toHaveBeenLastCalledWith(true)
      expect(mockModel.emit).not.toHaveBeenCalled()
    })

    it('should handle empty string valueVariant and multilingual Unicode values safely without model callback', async () => {
      const valueItem = ref<boolean>(false)
      const scope = effectScope()
      const props = reactive<CheckboxProps>({
        selected: 'Вариант-tiếng-Việt',
        valueVariant: 'Вариант-tiếng-Việt'
      })
      const mockValue = {
        item: valueItem,
        set: vi.fn((value: boolean) => {
          valueItem.value = value
        })
      } as unknown as FieldValueInclude<boolean>

      let instance!: CheckboxSelected
      scope.run(() => {
        instance = new CheckboxSelected(props, () => mockValue)
      })
      cleanups.push(() => scope.stop())

      expect(mockValue.set).toHaveBeenLastCalledWith(true)

      scope.run(() => instance.onMounted())
      props.valueVariant = ''
      props.selected = ''
      await nextTick()
      expect(mockValue.set).toHaveBeenLastCalledWith(true)
    })

    it('should stop reacting after onUnmounted and avoid duplicate watchers on repeated onMounted', async () => {
      const valueItem = ref<boolean>(false)
      const { checkboxSelected, props, mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: 'no',
        valueVariant: 'yes'
      }, valueItem)
      cleanups.push(stop)

      mount()
      mount()

      props.selected = 'yes'
      await nextTick()
      expect(mockModel.emit).toHaveBeenCalledTimes(1)
      expect(mockModel.emit).toHaveBeenCalledWith('yes')

      checkboxSelected.stopWatch()
      props.selected = 'no'
      valueItem.value = false
      await nextTick()

      expect(mockModel.emit).toHaveBeenCalledTimes(1)
      expect(mockValue.set).toHaveBeenLastCalledWith(true)
    })

    it('should synchronize initial and reactive updates via modelSelected with priority over selected', async () => {
      const { props, mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: 'other',
        modelSelected: 'first',
        valueVariant: 'first'
      })
      cleanups.push(stop)

      expect(mockValue.set).toHaveBeenLastCalledWith(true)

      mount()
      props.modelSelected = 'second'
      await nextTick()

      expect(mockValue.set).toHaveBeenLastCalledWith(false)
      expect(mockModel.emit).toHaveBeenCalledWith('second')

      props.modelSelected = 'first'
      await nextTick()

      expect(mockValue.set).toHaveBeenLastCalledWith(true)
      expect(mockModel.emit).toHaveBeenCalledWith('first')
    })

    it('should stop reacting after effectScope disposal', async () => {
      const valueItem = ref<boolean>(false)
      const { props, mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: 'no',
        valueVariant: 'yes'
      }, valueItem)

      mount()
      stop()

      props.selected = 'yes'
      valueItem.value = true
      await nextTick()

      expect(mockValue.set).toHaveBeenCalledTimes(1)
      expect(mockModel.emit).not.toHaveBeenCalled()
    })

    it('should update selected to valueVariantHide when the checked variant is unchecked', async () => {
      const valueItem = ref<boolean>(false)
      const { checkboxSelected, props, mockModel, mount, stop } = createCheckboxSelected({
        selected: 'alpha',
        valueVariant: 'alpha',
        valueVariantHide: 'none'
      }, valueItem)
      cleanups.push(stop)

      expect(checkboxSelected).toBeDefined()
      mount()

      valueItem.value = false
      await nextTick()

      expect(mockModel.emit).toHaveBeenCalledWith('none')

      props.selected = 'none'
      await nextTick()

      valueItem.value = true
      await nextTick()

      expect(mockModel.emit).toHaveBeenCalledWith('alpha')
    })

    it('should fall back to undefined when valueVariantHide matches valueVariant on uncheck', async () => {
      const valueItem = ref<boolean>(false)
      const { props, mockModel, mount, stop } = createCheckboxSelected({
        selected: '0',
        valueVariant: 0,
        valueVariantHide: '0'
      }, valueItem)
      cleanups.push(stop)

      mount()
      expect(props.selected).toBe('0')

      valueItem.value = false
      await nextTick()

      expect(mockModel.emit).toHaveBeenCalledWith(undefined)
    })

    it('should uncheck when external selected or modelSelected is reset to undefined after being defined', async () => {
      const valueItem = ref<boolean>(false)
      const { props, mockValue, mockModel, mount, stop } = createCheckboxSelected({
        selected: 'alpha',
        valueVariant: 'alpha'
      }, valueItem)
      cleanups.push(stop)

      mount()
      expect(mockValue.set).toHaveBeenCalledWith(true)

      props.selected = undefined
      await nextTick()

      expect(mockValue.set).toHaveBeenLastCalledWith(false)
      expect(mockModel.emit).toHaveBeenCalledWith(undefined)
    })
  })
})
