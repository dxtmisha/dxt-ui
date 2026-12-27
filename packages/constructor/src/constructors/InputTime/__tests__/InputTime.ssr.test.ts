// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { InputTimeDesign } from '../InputTimeDesign'
import { createMockWindow, MockField } from './mocks'

describe('InputTime SSR', () => {
  beforeEach(() => {
    ServerStorage.init(() => ({}))
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should render the localized and canonical values on the server', async () => {
    const InputTime = defineComponent({
      setup() {
        const design = new InputTimeDesign('d.inputTime', {
          locale: 'ru-RU',
          name: 'arrival',
          modelValue: '18:30'
        } as never, {
          components: { field: MockField, window: createMockWindow() }
        })

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup: () => () => h(InputTime)
    })))

    expect(html).toContain('aria-haspopup="dialog"')
    expect(html).toContain('name="arrival"')
    expect(html).toContain('value="18:30"')
  })
})
