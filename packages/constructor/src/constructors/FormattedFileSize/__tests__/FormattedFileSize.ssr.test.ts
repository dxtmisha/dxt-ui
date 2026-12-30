// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedFileSizeDesign } from '../FormattedFileSizeDesign'
import { defaultsFormattedFileSize, type FormattedFileSizeProps } from '../props'

const render = (initialProps: FormattedFileSizeProps): Promise<string> => {
  const context: Record<string, unknown> = {}
  ServerStorage.init(() => context)

  return renderToString(createSSRApp(defineComponent({
    setup: () => {
      const design = new FormattedFileSizeDesign('d1.formattedFileSize', { ...defaultsFormattedFileSize, ...initialProps })

      return design.render()
    }
  })))
}

describe('FormattedFileSize SSR', () => {
  it('should render the value as it is on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(await render({ value: 1536 })).toContain('>1536</span>')
    expect(await render({})).toContain('>--</span>')
  })
})
