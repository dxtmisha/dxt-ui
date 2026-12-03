// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { DesignName } from '@dxtmisha/functional'
import { InputCodeItemInclude } from '../InputCodeItemInclude'
import type { InputCodeItemExpose } from '../types'

const createMockItem = (
  index: number,
  initialValue: string = ''
): InputCodeItemExpose & {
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
  it('should filter values against match regex and handle undefined input safely', () => {
    const include = new InputCodeItemInclude({ match: /^[0-9]$/ }, new DesignName('base.class'))
    expect(include.getValue('1a2b3')).toEqual(['1', '2', '3'])
    expect(include.getValue('0')).toEqual(['0'])
    expect(include.getValue(undefined)).toEqual([])
  })

  it('should update tab indices of items correctly', () => {
    const include = new InputCodeItemInclude({}, new DesignName('base.class'))
    const item1 = createMockItem(0, '1')
    const item2 = createMockItem(1, '')
    const item3 = createMockItem(2, '')

    include.items.value = [item1, item2, item3]
    include.updateTabindex()

    expect(item1.setTabindex).toHaveBeenCalledWith(undefined)
    expect(item2.setTabindex).toHaveBeenCalledWith(undefined)
    expect(item3.setTabindex).toHaveBeenCalledWith(-1)
  })

  it('should collect inputs, propagate updates, and handle backspace/paste/reset', () => {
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
  })

  it('should preserve itemAttrs and compose event handlers and classes via mergeProps', () => {
    const externalOnInput = vi.fn()
    const include = new InputCodeItemInclude(
      {
        itemAttrs: {
          placeholder: '_',
          hide: true,
          class: 'custom-code-item',
          onInput: externalOnInput
        }
      },
      new DesignName('base.class')
    )

    expect(include.binds.value.placeholder).toBe('_')
    expect(include.binds.value.hide).toBe(true)
    expect(include.binds.value.class).toContain('custom-code-item')
    expect(include.binds.value.class).toContain('base-class__inputCodeItem')
    expect(Array.isArray(include.binds.value.onInput)).toBe(true)
    expect(include.binds.value.onInput).toContain(externalOnInput)
    expect(include.binds.value.onInput).toContain(include.onInput)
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
})
