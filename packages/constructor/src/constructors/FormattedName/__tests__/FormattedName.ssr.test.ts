// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedNameDesign } from '../FormattedNameDesign'
import { defaultsFormattedName, type FormattedNameProps } from '../props'

const render = (initialProps: FormattedNameProps): Promise<string> => {
  const context: Record<string, unknown> = {}
  ServerStorage.init(() => context)

  return renderToString(createSSRApp(defineComponent({
    setup: () => {
      const design = new FormattedNameDesign('d1.formattedName', { ...defaultsFormattedName, ...initialProps })

      return design.render()
    }
  })))
}

describe('FormattedName SSR', () => {
  it('should render the value as it is on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(await render({ first: 'John', last: 'Doe', short: true })).toContain('>John Doe</span>')
    expect(await render({})).toContain('>--</span>')
  })
})
