// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedDateDesign } from '../FormattedDateDesign'
import { defaultsFormattedDate } from '../props'

describe('FormattedDate (SSR)', () => {
  it('renders on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')
    const Component = defineComponent({
      setup: () => new FormattedDateDesign(
        'd1.formattedDate',
        { ...defaultsFormattedDate, value: '2026-01-05', language: 'en-US' }
      ).render()
    })

    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({ render: () => h(Component) }))

    expect(html).toContain('datetime="2026-01-05"')
    expect(html).toContain('>2026-01-05</time>')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
})
