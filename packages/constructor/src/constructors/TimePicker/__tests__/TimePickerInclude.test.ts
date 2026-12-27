// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { TimePickerInclude } from '../TimePickerInclude'
import type { TimePickerPropsInclude } from '../basicTypes'

describe('TimePickerInclude', () => {
  const MockPicker = defineComponent({
    inheritAttrs: false,
    setup: () => () => h('div')
  })

  it('should merge attributes and forward all events', () => {
    const emits = vi.fn()
    const props: TimePickerPropsInclude = { timePickerAttrs: { showSeconds: true } }
    const include = new TimePickerInclude(
      props,
      new DesignName('d-input-time'),
      new DesignComponents({ timePicker: MockPicker }),
      undefined,
      undefined,
      emits
    )

    const attrs = include.render()[0]?.props as Record<string, (...args: unknown[]) => void>

    expect(attrs.showSeconds).toBe(true)

    attrs.onInput?.({ value: '10:00' }, '10:00')
    attrs.onChange?.({ value: '10:00' }, '10:00')
    attrs.onConfirm?.('10:00')
    attrs.onCancel?.()
    attrs.onModeChange?.('input')
    attrs.onViewChange?.('minute')

    expect(emits.mock.calls).toEqual([
      ['input', { value: '10:00' }, '10:00'],
      ['change', { value: '10:00' }, '10:00'],
      ['confirm', '10:00'],
      ['cancel'],
      ['modeChange', 'input'],
      ['viewChange', 'minute']
    ])
  })

  it('should render nothing without a connected component', () => {
    const include = new TimePickerInclude({}, new DesignName('d-input-time'), new DesignComponents({}))

    expect(include.render()).toEqual([])
  })
})
