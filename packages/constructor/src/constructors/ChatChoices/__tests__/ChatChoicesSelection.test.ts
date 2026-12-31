import { describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'

import { ChatChoicesSelection } from '../ChatChoicesSelection'
import type { ModelInclude } from '../../../classes/ModelInclude'
import type { ChatChoicesValue } from '../basicTypes'
import type { ChatChoicesProps } from '../props'

const model = () => ({ emit: vi.fn() }) as unknown as ModelInclude<ChatChoicesValue>

const create = (initial: ChatChoicesProps) => {
  const props = reactive<ChatChoicesProps>(initial)

  return { props, selection: new ChatChoicesSelection(props, model) }
}

describe('ChatChoicesSelection.isSelected', () => {
  it('should build the selection once for repeated checks', () => {
    const { selection } = create({ mode: 'multiple', modelValue: ['a', 'b'] })
    const getSelected = vi.spyOn(selection, 'getSelected')

    expect(['a', 'b', 'c'].map(value => selection.isSelected(value))).toEqual([true, true, false])
    expect(getSelected).toHaveBeenCalledTimes(1)
  })

  it('should follow in-place changes and replacement of the controlled array', () => {
    const { props, selection } = create({ mode: 'multiple', modelValue: ['a'] })

    expect(selection.isSelected('b')).toBe(false)

    ;(props.modelValue as string[]).push('b')
    expect(selection.isSelected('b')).toBe(true)

    props.modelValue = ['c']
    expect(selection.isSelected('a')).toBe(false)
    expect(selection.isSelected('c')).toBe(true)

    props.modelValue = undefined
    expect(selection.isSelected('c')).toBe(false)
  })

  it('should follow internal selection, mode switch and reset', () => {
    const { props, selection } = create({ mode: 'multiple' })

    selection.selectOption({ value: 'a', label: 'A' })
    selection.selectOption({ value: 'b', label: 'B' })
    expect(selection.isSelected('a')).toBe(true)
    expect(selection.isSelected('b')).toBe(true)

    props.mode = 'single'
    selection.selectOption({ value: 'c', label: 'C' })
    expect(selection.isSelected('a')).toBe(false)
    expect(selection.isSelected('c')).toBe(true)

    selection.reset()
    expect(selection.isSelected('c')).toBe(false)
  })

  it('should keep returned arrays independent from the lookup', () => {
    const { selection } = create({ mode: 'multiple', modelValue: ['a'] })

    selection.getSelected().push('b')
    expect(selection.isSelected('b')).toBe(false)
  })

  it('should use getSelected of a replaced selection class', () => {
    class CustomSelection extends ChatChoicesSelection {
      override getSelected(): string[] {
        return super.getSelected().map(value => value.toUpperCase())
      }
    }

    const selection = new CustomSelection(reactive<ChatChoicesProps>({ modelValue: 'a' }), model)

    expect(selection.isSelected('A')).toBe(true)
  })
})
