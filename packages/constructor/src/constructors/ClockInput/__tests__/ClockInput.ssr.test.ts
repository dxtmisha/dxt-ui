// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ClockInputDesign } from '../ClockInputDesign'
import { defaultsClockInput, type ClockInputProps } from '../props'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

const render = (props: ClockInputProps = {}) => {
  const Host = defineComponent({
    setup() {
      const design = new ClockInputDesign('d.clockInput', {
        ...defaultsClockInput,
        locale: 'en-US',
        ...props
      })

      return design.render()
    }
  })

  return renderToString(createSSRApp({ render: () => h(Host) }))
}

describe('ClockInput (SSR)', () => {
  it('should render the fields without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await render({ value: '14:30', hourFormat: '24' })

    expect(html).toContain('role="group"')
    expect(html).toContain('d-clockInput__segment')
    expect(html).toContain('value="14"')
    expect(html).toContain('value="30"')
  })

  it('should render buttons in button mode', async () => {
    const html = await render({ mode: 'button' })

    expect(html).toContain('<button')
    expect(html).toContain('aria-label="Hour: --"')
    expect(html).not.toContain('<input')
  })
})
