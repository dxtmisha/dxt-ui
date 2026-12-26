// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { DatePickerDesign } from '../DatePickerDesign'

describe('DatePicker SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should render deterministically in Node without raw HTML injection', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const PickerComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' },
        range: { type: Boolean, default: true }
      },
      setup(props) {
        const design = new DatePickerDesign('d.datePicker', props as Record<string, unknown>)

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        return () => h(PickerComponent)
      }
    })))

    expect(html).toContain('d-datePicker__header')
    expect(html).toContain('Select date range')
    expect(html).toContain('d-datePicker__headerPlaceholder')
    expect(html).toContain('Start date')
    expect(html).toContain('End date')
  })
})
