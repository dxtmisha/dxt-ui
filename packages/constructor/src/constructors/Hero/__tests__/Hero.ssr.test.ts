// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import './testWarnings'
import { TestHero } from './testComponents'

describe('Hero (SSR)', () => {
  /** Renders the Hero on the server / Рендерит Hero на сервере */
  const render = (props: Record<string, unknown>): Promise<string> =>
    renderToString(createSSRApp({ render: () => h(TestHero, props) }))

  it('renders the whole first screen without browser globals', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await render({
      headline: 'New',
      label: 'Title',
      labelId: 'title-id',
      description: 'Text',
      actionsList: [{ label: 'Buy' }],
      image: '/photo.jpg',
      isSkeleton: true
    })

    expect(html).toMatch(/^<section[^>]*aria-labelledby="title-id"/)
    expect(html).toContain('<h1')
    expect(html.indexOf('d1-hero__body')).toBeLessThan(html.indexOf('d1-hero__media'))
    expect(html).toContain('data-value="/photo.jpg"')
    expect(html).toContain('Buy')
  })

  it('renders an empty section', async () => {
    expect(await render({})).toMatch(/^<section[^>]*><!--\[--><!--\]--><\/section>$|^<section[^>]*><\/section>$/)
  })
})
