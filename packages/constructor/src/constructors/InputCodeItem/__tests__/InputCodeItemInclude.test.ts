// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { h, type Reactive, reactive, toRaw } from 'vue'
import { type DesignComponents, DesignName } from '@dxtmisha/functional'
import { InputCodeItemInclude } from '../InputCodeItemInclude'
import type { InputCodeItemComponentInclude, InputCodeItemPropsInclude } from '../basicTypes'
import type { InputCodeItemExpose } from '../types'

const createMockItem = (
  index: number | string | undefined,
  initialValue: string = ''
): Reactive<InputCodeItemExpose> & {
  setTabindex: ReturnType<typeof vi.fn>
  set: ReturnType<typeof vi.fn>
  focusInput: ReturnType<typeof vi.fn>
} => {
  let current = initialValue

  return {
    index,
    getValue: () => current,
    set: vi.fn((next: string) => {
      current = next
    }),
    setTabindex: vi.fn<(value: number | string | undefined) => void>(),
    reset: vi.fn(() => {
      current = ''
    }),
    focusInput: vi.fn<() => void>()
  }
}

describe('InputCodeItemInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should filter values against match regex and accept string or number input', () => {
      const include = new InputCodeItemInclude({ match: /^[0-9]$/ }, new DesignName('base.class'))

      const result = include.getValue('1a2b3')
      expectTypeOf(result).toEqualTypeOf<string[]>()
      expect(result).toEqual(['1', '2', '3'])
      expect(include.getValue(109)).toEqual(['1', '0', '9'])
    })

    it('should update tab indices of items correctly up to the first empty item', () => {
      const include = new InputCodeItemInclude({}, new DesignName('base.class'))
      const item1 = createMockItem(0, '1')
      const item2 = createMockItem(1, '')
      const item3 = createMockItem(2, '')

      include.items.value = [item1, item2, item3]
      include.updateTabindex()

      expect(item1.setTabindex).toHaveBeenCalledWith(undefined)
      expect(item2.setTabindex).toHaveBeenCalledWith(undefined)
      expect(item3.setTabindex).toHaveBeenCalledWith(-1)

      item2.set('2')
      item3.set('3')
      include.updateTabindex()

      expect(item1.setTabindex).toHaveBeenLastCalledWith(undefined)
      expect(item2.setTabindex).toHaveBeenLastCalledWith(undefined)
      expect(item3.setTabindex).toHaveBeenLastCalledWith(undefined)
    })

    it('should collect inputs, propagate updates, and handle paste/backspace/resetValue', () => {
      const onUpdate = vi.fn()
      const include = new InputCodeItemInclude(
        { match: /[0-9]/ },
        new DesignName('base.class'),
        undefined,
        onUpdate
      )

      const item1 = createMockItem(0, '1')
      const item2 = createMockItem(1, '2')
      const item3 = createMockItem(2, '')
      include.items.value = [item1, item2, item3]

      include.onInput()
      expect(onUpdate).toHaveBeenCalledWith('12')

      include.onPaste(1, '89')
      expect(item2.set).toHaveBeenCalledWith('8')
      expect(item3.set).toHaveBeenCalledWith('9')
      expect(onUpdate).toHaveBeenCalledWith('189')
      expect(item3.focusInput).toHaveBeenCalledTimes(1)

      item1.set('')
      include.onBackspace()
      expect(item1.set).toHaveBeenCalledWith('8')
      expect(item2.set).toHaveBeenCalledWith('9')
      expect(item3.set).toHaveBeenCalledWith('')
      expect(onUpdate).toHaveBeenLastCalledWith('89')
      expect(item1.setTabindex).toHaveBeenLastCalledWith(undefined)
      expect(item2.setTabindex).toHaveBeenLastCalledWith(undefined)
      expect(item3.setTabindex).toHaveBeenLastCalledWith(undefined)

      include.resetValue()
      expect(onUpdate).toHaveBeenLastCalledWith('')
      expect(item1.getValue()).toBe('')
      expect(item2.getValue()).toBe('')
      expect(item3.getValue()).toBe('')
    })

    it('should focus first empty item or last item when all are filled', () => {
      const include = new InputCodeItemInclude({ match: /[0-9]/ }, new DesignName('base.class'))
      const item1 = createMockItem(0, '1')
      const item2 = createMockItem(1, '')

      include.items.value = [item1, item2]
      include.update('1')
      expect(item2.focusInput).toHaveBeenCalledTimes(1)

      include.update('12')
      expect(item2.focusInput).toHaveBeenCalledTimes(2)
    })

    it('preserves keyboard focus when the parent echoes the compacted code', () => {
      const onUpdate = vi.fn()
      const include = new InputCodeItemInclude({ match: /[0-9]/ }, new DesignName('base.class'), undefined, onUpdate)
      const first = createMockItem(0, '4')
      const second = createMockItem(1, '2')
      const third = createMockItem(2)
      include.items.value = [first, second, third]

      include.onBackspace()
      expect(onUpdate).toHaveBeenCalledWith('42')
      include.update('42')
      expect(third.focusInput).not.toHaveBeenCalled()
      expect(first.set).not.toHaveBeenCalled()
      include.update('40')
      expect(second.getValue()).toBe('0')
      expect(third.focusInput).toHaveBeenCalledOnce()
      include.resetValue()
      expect(first.focusInput).toHaveBeenCalledOnce()
    })

    it('updates cell values and tabindex without moving focus when isFocus is false', () => {
      const include = new InputCodeItemInclude({ match: /[0-9]/ }, new DesignName('base.class'))
      const first = createMockItem(0, '')
      const second = createMockItem(1, '')
      const third = createMockItem(2, '')
      include.items.value = [first, second, third]

      include.update('', false)
      expect(first.focusInput).not.toHaveBeenCalled()
      expect(second.focusInput).not.toHaveBeenCalled()
      expect(first.setTabindex).toHaveBeenLastCalledWith(undefined)
      expect(second.setTabindex).toHaveBeenLastCalledWith(-1)
      expect(third.setTabindex).toHaveBeenLastCalledWith(-1)

      include.update('42', false)
      expect(first.getValue()).toBe('4')
      expect(second.getValue()).toBe('2')
      expect(third.getValue()).toBe('')
      expect(first.focusInput).not.toHaveBeenCalled()
      expect(second.focusInput).not.toHaveBeenCalled()
      expect(third.focusInput).not.toHaveBeenCalled()
      expect(third.setTabindex).toHaveBeenLastCalledWith(undefined)
    })

    it('should forward all InputCodeItemPropsInclude fields, extra, and compose itemAttrs via mergeProps', () => {
      const externalOnInput = vi.fn()
      const matchRegex = /[0-9]/
      const include = new InputCodeItemInclude(
        {
          disabled: true,
          hide: true,
          isSkeleton: true,
          name: 'otp',
          autocomplete: 'one-time-code',
          match: matchRegex,
          inputMode: 'numeric',
          placeholder: '_',
          itemAttrs: {
            class: 'custom-code-item',
            onInput: externalOnInput
          }
        },
        new DesignName('base.class'),
        undefined,
        undefined,
        { 'data-extra': 'extra-value' } as Record<string, unknown>
      )

      const binds = include.binds.value as Record<string, unknown>
      expect(binds.disabled).toBe(true)
      expect(binds.hide).toBe(true)
      expect(binds.isSkeleton).toBe(true)
      expect(binds.name).toBe('')
      expect(binds.autocomplete).toBe('one-time-code')
      expect(binds.match).toBe(matchRegex)
      expect(binds.inputMode).toBe('numeric')
      expect(binds.placeholder).toBe('_')
      expect(binds['data-extra']).toBe('extra-value')
      expect(binds.class).toContain('custom-code-item')
      expect(binds.class).toContain('base-class__inputCodeItem')
      expect(Array.isArray(binds.onInput)).toBe(true)
      expect(binds.onInput).toContain(externalOnInput)
      expect(binds.onInput).toContain(include.onInput)
      expect(binds.onPaste).toBe(include.onPaste)
      expect(binds.onBackspace).toBe(include.onBackspace)
    })

    it('should render single item via DesignComponents with key and state attrs', () => {
      const renderMock = vi.fn(() => [h('div', { class: 'mock-item' })])
      const components = {
        render: renderMock
      } as unknown as DesignComponents<InputCodeItemComponentInclude, InputCodeItemPropsInclude>

      const include = new InputCodeItemInclude(
        { match: /[0-9]/ },
        new DesignName('base.class'),
        components
      )

      const nodes = include.renderItem(0, true, true, false)
      expect(nodes).toHaveLength(1)
      expect(renderMock).toHaveBeenCalledWith(
        'inputCodeItem',
        expect.objectContaining({
          move: true,
          index: 0,
          success: true,
          error: false,
          class: 'base-class__inputCodeItem'
        }),
        undefined,
        'item-0'
      )
    })
  })

  describe('Boundary values, zero/falsy traps, and limit thresholds', () => {
    it('should treat character "0" as filled in getValue, onInput, updateTabindex, focus, and onBackspace', () => {
      const onUpdate = vi.fn()
      const include = new InputCodeItemInclude(
        { match: /[0-9]/ },
        new DesignName('base.class'),
        undefined,
        onUpdate
      )

      expect(include.getValue('0')).toEqual(['0'])

      const item0 = createMockItem(0, '0')
      const item1 = createMockItem(1, '')
      const item2 = createMockItem(2, '0')
      include.items.value = [item0, item1, item2]

      include.onInput()
      expect(onUpdate).toHaveBeenLastCalledWith('0')
      expect(item0.setTabindex).toHaveBeenLastCalledWith(undefined)
      expect(item1.setTabindex).toHaveBeenLastCalledWith(undefined)
      expect(item2.setTabindex).toHaveBeenLastCalledWith(-1)

      include.focus()
      expect(item1.focusInput).toHaveBeenCalledTimes(1)

      include.onBackspace()
      expect(item1.set).toHaveBeenCalledWith('0')
      expect(item2.set).toHaveBeenCalledWith('')
      expect(onUpdate).toHaveBeenLastCalledWith('00')
    })

    it('should truncate excess pasted characters and ignore unmatched or out-of-range pastes', () => {
      const onUpdate = vi.fn()
      const include = new InputCodeItemInclude(
        { match: /[0-9]/ },
        new DesignName('base.class'),
        undefined,
        onUpdate
      )

      const item0 = createMockItem(0, '1')
      const item1 = createMockItem(1, '')
      include.items.value = [item0, item1]

      include.onPaste(0, '98765')
      expect(item0.set).toHaveBeenCalledWith('9')
      expect(item1.set).toHaveBeenCalledWith('8')
      expect(onUpdate).toHaveBeenLastCalledWith('98')

      item0.set.mockClear()
      item1.set.mockClear()
      include.onPaste(1, 'abc')
      expect(item0.set).not.toHaveBeenCalled()
      expect(item1.set).not.toHaveBeenCalled()

      include.onPaste(99, '45')
      expect(item0.set).not.toHaveBeenCalled()
      expect(item1.set).not.toHaveBeenCalled()
    })

    it('should handle omitted match prop cleanly without throwing', () => {
      const include = new InputCodeItemInclude({}, new DesignName('base.class'))
      const item0 = createMockItem(0, '1')
      include.items.value = [item0]

      expect(include.getValue('123')).toEqual([])

      include.update('123')
      expect(item0.set).toHaveBeenCalledWith('')
    })

    it('should not emit onBackspace when all items remain filled', () => {
      const onUpdate = vi.fn()
      const include = new InputCodeItemInclude({}, new DesignName('base.class'), undefined, onUpdate)

      include.items.value = [createMockItem(0, '1'), createMockItem(1, '2')]
      include.onBackspace()

      expect(onUpdate).not.toHaveBeenCalled()
    })

    it('should safely handle operations when items list is empty', () => {
      const onUpdate = vi.fn()
      const include = new InputCodeItemInclude(
        { match: /[0-9]/ },
        new DesignName('base.class'),
        undefined,
        onUpdate
      )

      expect(() => {
        include.update('1234')
        include.updateTabindex()
        include.focus()
        include.onBackspace()
        include.onPaste(0, '1234')
        include.resetValue()
      }).not.toThrow()

      expect(onUpdate).toHaveBeenCalledWith('')
    })
  })

  describe('Empty, whitespace-only, nullish, and plain object inputs', () => {
    it('should handle undefined, null, empty strings, and whitespace safely', () => {
      const include = new InputCodeItemInclude({ match: /[0-9]/ }, new DesignName('base.class'))

      expect(include.getValue(undefined)).toEqual([])
      expect(include.getValue(null)).toEqual([])
      expect(include.getValue('')).toEqual([])
      expect(include.getValue('  \t\n ')).toEqual([])

      const item0 = createMockItem(0, '1')
      include.items.value = [item0]

      include.update(undefined)
      expect(item0.set).toHaveBeenLastCalledWith('')

      include.update(null)
      expect(item0.set).toHaveBeenLastCalledWith('')
    })

    it('should treat whitespace-only item values as empty during onInput and updateTabindex', () => {
      const onUpdate = vi.fn()
      const include = new InputCodeItemInclude({}, new DesignName('base.class'), undefined, onUpdate)

      const item0 = createMockItem(0, '1')
      const item1 = createMockItem(1, ' ')
      const item2 = createMockItem(2, '3')
      include.items.value = [item0, item1, item2]

      include.onInput()
      expect(onUpdate).toHaveBeenCalledWith('1')
      expect(item1.setTabindex).toHaveBeenCalledWith(undefined)
      expect(item2.setTabindex).toHaveBeenCalledWith(-1)
    })

    it('should omit undefined optional props on minimal plain object input', () => {
      const include = new InputCodeItemInclude({}, new DesignName('base.class'))
      const binds = include.binds.value as Record<string, unknown>

      expect(Object.hasOwn(binds, 'disabled')).toBe(false)
      expect(Object.hasOwn(binds, 'placeholder')).toBe(false)
      expect(typeof binds.ref).toBe('function')
      expect(binds.class).toBe('base-class__inputCodeItem')
    })
  })

  describe('Ref collection, reactivity, and instance isolation', () => {
    it('should collect item refs and ignore nullish or primitive values', () => {
      const include = new InputCodeItemInclude({}, new DesignName('base.class'))
      const refCallback = include.binds.value.ref as (item: unknown) => void
      const item0 = createMockItem(0, '')

      refCallback(null)
      refCallback(undefined)
      refCallback('invalid')
      refCallback(item0)

      expect(include.items.value).toHaveLength(1)
      expect(toRaw(include.items.value[0])).toBe(item0)
    })

    it('should reactively update binds when props getter changes without mutating input object', () => {
      const props = reactive<InputCodeItemPropsInclude>({
        disabled: false,
        placeholder: '_'
      })
      const snapshot = { ...props }
      const include = new InputCodeItemInclude(() => props, new DesignName('base.class'))

      expect(include.binds.value.disabled).toBe(false)
      expect(include.binds.value.placeholder).toBe('_')

      props.disabled = true
      props.placeholder = '*'

      expect(include.binds.value.disabled).toBe(true)
      expect(include.binds.value.placeholder).toBe('*')
      expect(snapshot).toEqual({ disabled: false, placeholder: '_' })
    })

    it('should isolate items state across separate instances', () => {
      const first = new InputCodeItemInclude({}, new DesignName('first.code'))
      const second = new InputCodeItemInclude({}, new DesignName('second.code'))

      first.items.value = [createMockItem(0, '1')]

      expect(first.items.value).toHaveLength(1)
      expect(second.items.value).toHaveLength(0)
    })
  })

  describe('Multilingual and Unicode handling', () => {
    it.each([/[0-9]/g, /[0-9]/y])('filters every character independently with %s', (match) => {
      const include = new InputCodeItemInclude({ match }, new DesignName('base.class'))
      match.lastIndex = 1
      expect(include.getValue('001a23')).toEqual(['0', '0', '1', '2', '3'])
      expect(match.lastIndex).toBe(1)
      match.lastIndex = 0
    })

    it('should filter out Cyrillic, Vietnamese diacritics, CJK, and Emoji when match is numeric, and allow matching scripts', () => {
      const numericInclude = new InputCodeItemInclude({ match: /[0-9]/ }, new DesignName('base.class'))
      expect(numericInclude.getValue('Привет 1 tiếng Việt 2 你好 🚀 3')).toEqual(['1', '2', '3'])

      const cyrillicInclude = new InputCodeItemInclude({ match: /[а-яА-ЯёЁ]/ }, new DesignName('base.class'))
      expect(cyrillicInclude.getValue('А1Б2ё!')).toEqual(['А', 'Б', 'ё'])
    })
  })

  describe('Lifecycle, SSR safety, and resource cleanup', () => {
    it('should reset collected item references on reset() and onUnmounted()', () => {
      const include = new InputCodeItemInclude({}, new DesignName('base.class'))
      include.items.value = [createMockItem(0, '1'), createMockItem(1, '2')]

      include.reset()
      expect(include.items.value).toEqual([])

      include.items.value = [createMockItem(0, '3')]
      include.onUnmounted()
      expect(include.items.value).toEqual([])
    })

    it('should return empty VNode array from renderItem when components registry is omitted (SSR safe)', () => {
      const include = new InputCodeItemInclude({}, new DesignName('base.class'))

      expect(include.renderItem('alpha', false)).toEqual([])
    })
  })
})
