// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { Geo, ServerStorage } from '@dxtmisha/functional'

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

  it('renders the same markup in any time zone', async () => {
    const render = (value: string | number, type: 'date' | 'datetime' | 'time') => {
      const Component = defineComponent({
        setup: () => new FormattedDateDesign(
          'd1.formattedDate',
          { ...defaultsFormattedDate, value, type, language: 'en-US' }
        ).render()
      })

      return renderToString(createSSRApp({ render: () => h(Component) }))
    }
    const values = [Date.UTC(2026, 0, 5, 23, 30), '2026-01-05T23:30:00Z', '2026-01-05T23:30:00+03:00', '2026-01-05 23:30:00', '2026-01-05']

    for (const value of values) {
      for (const type of ['date', 'datetime', 'time'] as const) {
        vi.stubEnv('TZ', 'UTC')
        const first = await render(value, type)

        vi.stubEnv('TZ', 'Asia/Ho_Chi_Minh')
        expect(await render(value, type)).toBe(first)
      }
    }

    // A zone set in Geo turns a string without a zone into a moment as well
    Geo.setTimezone(180)
    vi.stubEnv('TZ', 'UTC')
    const configured = await render('2026-01-05 01:00:00', 'datetime')

    vi.stubEnv('TZ', 'Asia/Ho_Chi_Minh')
    expect(await render('2026-01-05 01:00:00', 'datetime')).toBe(configured)

    vi.unstubAllEnvs()
  })
})
