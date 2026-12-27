// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ClockInput } from '../../ClockInput/__tests__/ClockInputComponent'
import { TimePickerDesign } from '../TimePickerDesign'

describe('TimePicker SSR', () => {
  beforeEach(() => {
    ServerStorage.init(() => ({}))
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  const render = async (props: Record<string, unknown>) => {
    const TimePicker = defineComponent({
      setup() {
        return new TimePickerDesign('d.timePicker', props as never, {
          components: { clockInput: ClockInput }
        }).render()
      }
    })

    return renderToString(createSSRApp(defineComponent({
      setup: () => () => h(TimePicker)
    })))
  }

  it('should render the chosen time on the server', async () => {
    const html = await render({ value: '15:05', locale: 'en-US' })

    expect(html).toContain('Hour: 03')
    expect(html).toContain('Minute: 05')
    expect(html).toContain('Select time')
  })

  it('should render placeholders without a value instead of the current time', async () => {
    const html = await render({ locale: 'ru-RU' })

    expect(html).toContain('Hour: --')
    expect(html).toContain('Minute: --')
  })
})
