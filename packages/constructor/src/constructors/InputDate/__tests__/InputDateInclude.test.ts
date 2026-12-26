// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { InputDateInclude } from '../InputDateInclude'
import type { InputDatePropsInclude } from '../basicTypes'

describe('InputDateInclude', () => {
  it('should forward confirm and cancel events and merge attributes', () => {
    const emits = vi.fn()
    const MockInputDate = defineComponent({
      inheritAttrs: false,
      setup() {
        return () => h('div', { class: 'mock-input-date' })
      }
    })

    const components = new DesignComponents({ inputDate: MockInputDate })
    const naming = new DesignName('d-form-row')
    const props: InputDatePropsInclude = {
      inputDateAttrs: { range: true }
    }

    const include = new InputDateInclude(props, naming, components, undefined, undefined, emits)
    const nodes = include.render()
    const renderedProps = nodes[0]?.props as Record<string, unknown>

    expect(renderedProps.range).toBe(true)
    ;(renderedProps.onConfirm as (value: string) => void)('2026-06-20')
    ;(renderedProps.onCancel as () => void)()

    expect(emits).toHaveBeenCalledWith('confirm', '2026-06-20')
    expect(emits).toHaveBeenCalledWith('cancel')
  })
})
