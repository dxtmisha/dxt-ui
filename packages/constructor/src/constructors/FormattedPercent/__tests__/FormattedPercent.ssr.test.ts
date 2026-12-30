// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedPercentDesign } from '../FormattedPercentDesign'
import { defaultsFormattedPercent, type FormattedPercentProps } from '../props'

const render = (initialProps: FormattedPercentProps): Promise<string> => {
  const context: Record<string, unknown> = {}
  ServerStorage.init(() => context)

  return renderToString(createSSRApp(defineComponent({
    setup: () => {
      const design = new FormattedPercentDesign('d1.formattedPercent', { ...defaultsFormattedPercent, ...initialProps })

      return design.render()
    }
  })))
}

describe('FormattedPercent SSR', () => {
  it('should render the value as it is on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(await render({ value: 25 })).toContain('>25</span>')
    expect(await render({})).toContain('>--</span>')
  })
})
