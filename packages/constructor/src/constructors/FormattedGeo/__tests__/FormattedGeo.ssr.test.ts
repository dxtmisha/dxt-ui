// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedGeoDesign } from '../FormattedGeoDesign'
import { defaultsFormattedGeo, type FormattedGeoProps } from '../props'

const render = (initialProps: FormattedGeoProps): Promise<string> => {
  const context: Record<string, unknown> = {}
  ServerStorage.init(() => context)

  return renderToString(createSSRApp(defineComponent({
    setup: () => {
      const design = new FormattedGeoDesign('d1.formattedGeo', { ...defaultsFormattedGeo, ...initialProps })

      return design.render()
    }
  })))
}

describe('FormattedGeo SSR', () => {
  it('should render the value as it is on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(await render({ value: 'VN', language: 'en-US' })).toContain('>VN</span>')
    expect(await render({ value: 'vi', type: 'language', language: 'en-US' })).toContain('>vi</span>')
    expect(await render({ language: 'en-US' })).toContain('>--</span>')
  })
})
