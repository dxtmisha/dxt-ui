// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedPluralDesign } from '../FormattedPluralDesign'
import { defaultsFormattedPlural, type FormattedPluralProps } from '../props'

const render = (initialProps: FormattedPluralProps): Promise<string> => {
  const context: Record<string, unknown> = {}
  ServerStorage.init(() => context)

  return renderToString(createSSRApp(defineComponent({
    setup: () => {
      const design = new FormattedPluralDesign('d1.formattedPlural', { ...defaultsFormattedPlural, ...initialProps })

      return design.render()
    }
  })))
}

describe('FormattedPlural SSR', () => {
  it('should render the value as it is on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(await render({ value: 5, words: 'file|files' })).toContain('>5</span>')
    expect(await render({})).toContain('>--</span>')
  })
})
