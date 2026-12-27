// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { SnippetDesign } from '../SnippetDesign'
import { defaultsSnippet, type SnippetProps } from '../props'
import type { SnippetClasses, SnippetComponents, SnippetExpose } from '../types'

/** Renders Snippet on the server / Рендерит Snippet на сервере */
async function renderSnippet(props: SnippetProps): Promise<string> {
  const MockButton = defineComponent({
    setup: () => () => h('button')
  })

  return renderToString(createSSRApp(defineComponent({
    setup() {
      return new SnippetDesign<SnippetComponents, SnippetExpose, SnippetClasses, SnippetProps>(
        'd1.snippet',
        { ...defaultsSnippet, ...props },
        { components: { button: MockButton } }
      ).render()
    }
  })))
}

describe('Snippet (SSR)', () => {
  beforeEach(() => {
    ServerStorage.reset()
    const request: Record<string, unknown> = {}
    ServerStorage.init(() => request)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should render text and code variants without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const textHtml = await renderSnippet({ value: 'Xin chào' })
    const codeHtml = await renderSnippet({ value: '<a>', code: true })

    expect(textHtml).toContain('Xin chào')
    expect(textHtml).toContain('aria-label="Copy"')
    expect(textHtml).toContain('role="status"')
    expect(codeHtml).toContain('<pre')
    expect(codeHtml).toContain('<code>&lt;a&gt;</code>')
  })
})
