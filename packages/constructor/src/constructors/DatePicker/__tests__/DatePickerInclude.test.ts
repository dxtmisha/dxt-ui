// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { DatePickerInclude } from '../DatePickerInclude'
import type { DatePickerPropsInclude } from '../basicTypes'

describe('DatePickerInclude', () => {
  it('should forward confirm, cancel, and modeChange events', () => {
    const emits = vi.fn()
    const MockPicker = defineComponent({
      inheritAttrs: false,
      setup() {
        return () => h('div', { class: 'mock-picker' })
      }
    })

    const components = new DesignComponents({ datePicker: MockPicker })
    const naming = new DesignName('d-input-date')
    const props: DatePickerPropsInclude = {
      datePickerAttrs: { range: true }
    }

    const include = new DatePickerInclude(props, naming, components, undefined, undefined, emits)
    const nodes = include.render()
    const renderedProps = nodes[0]?.props as Record<string, unknown>

    expect(renderedProps.range).toBe(true)
    ;(renderedProps.onConfirm as (value: string[]) => void)(['2026-06-10', '2026-06-15'])
    ;(renderedProps.onCancel as () => void)()
    ;(renderedProps.onModeChange as (mode: 'input') => void)('input')

    expect(emits).toHaveBeenCalledWith('confirm', ['2026-06-10', '2026-06-15'])
    expect(emits).toHaveBeenCalledWith('cancel')
    expect(emits).toHaveBeenCalledWith('modeChange', 'input')
  })
})
