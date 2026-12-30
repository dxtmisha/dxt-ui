// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedListDesign } from '../FormattedListDesign'
import { defaultsFormattedList, type FormattedListProps } from '../props'

const render = (initialProps: FormattedListProps): Promise<string> => {
  const context: Record<string, unknown> = {}
  ServerStorage.init(() => context)

  return renderToString(createSSRApp(defineComponent({
    setup: () => {
      const design = new FormattedListDesign('d1.formattedList', { ...defaultsFormattedList, ...initialProps })

      return design.render()
    }
  })))
}

describe('FormattedList SSR', () => {
  it('should render the value as it is on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(await render({ value: ['A', 'B'] })).toContain('>A, B</span>')
    expect(await render({})).toContain('>--</span>')
  })
})
