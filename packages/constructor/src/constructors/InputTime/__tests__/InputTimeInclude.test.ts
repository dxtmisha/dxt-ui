// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { InputTimeInclude } from '../InputTimeInclude'

describe('InputTimeInclude', () => {
  it('should merge attributes and forward confirm and cancel', () => {
    const emits = vi.fn()
    const MockInput = defineComponent({
      inheritAttrs: false,
      setup: () => () => h('div')
    })
    const include = new InputTimeInclude(
      { inputTimeAttrs: { showSeconds: true } },
      new DesignName('d-form'),
      new DesignComponents({ inputTime: MockInput }),
      undefined,
      undefined,
      emits
    )

    const attrs = include.render()[0]?.props as Record<string, (...args: unknown[]) => void>
    attrs.onConfirm?.('10:00')
    attrs.onCancel?.()

    expect(attrs.showSeconds).toBe(true)
    expect(emits.mock.calls).toEqual([['confirm', '10:00'], ['cancel']])
  })
})
