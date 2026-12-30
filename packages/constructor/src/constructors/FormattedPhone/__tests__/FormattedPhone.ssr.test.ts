// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { FormattedPhoneDesign } from '../FormattedPhoneDesign'
import { defaultsFormattedPhone, type FormattedPhoneProps } from '../props'

const render = (initialProps: FormattedPhoneProps): Promise<string> => {
  const context: Record<string, unknown> = {}
  ServerStorage.init(() => context)

  return renderToString(createSSRApp(defineComponent({
    setup: () => {
      const design = new FormattedPhoneDesign('d1.formattedPhone', { ...defaultsFormattedPhone, ...initialProps })

      return design.render()
    }
  })))
}

describe('FormattedPhone SSR', () => {
  it('should render the value as it is on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(await render({ value: '84912345678' })).toContain('>84912345678</span>')
    expect(await render({})).toContain('>--</span>')
  })
})
