// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoPhone, GeoRef, ServerStorage } from '@dxtmisha/functional'

import { FormattedPhoneDesign } from '../FormattedPhoneDesign'
import { defaultsFormattedPhone, type FormattedPhoneProps } from '../props'

const cleanups: Array<() => void> = []

beforeEach(() => {
  const context: Record<string, unknown> = {}
  ServerStorage.reset()
  ServerStorage.init(() => context)
  GeoRef.set('en-US')
})

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
  ServerStorage.reset()
})

const mount = async (initialProps: FormattedPhoneProps) => {
  const props = reactive<FormattedPhoneProps>({ ...defaultsFormattedPhone, ...initialProps })
  const element = document.createElement('div')
  const app = createApp(defineComponent({
    setup: () => {
      const design = new FormattedPhoneDesign('d1.formattedPhone', props, {
        classes: computed(() => ({ main: { 'd1-formattedPhone': true } }))
      })

      return design.render()
    }
  }))

  app.mount(element)
  cleanups.push(() => app.unmount())
  await nextTick()

  return { props, element, text: () => element.textContent }
}

describe('FormattedPhone', () => {
  it('should render a span with the block class', async () => {
    const { element } = await mount({})

    expect(element.querySelector('span')?.className).toContain('d1-formattedPhone')
  })

  it.each<[FormattedPhoneProps, string]>([
    [{ value: 'abc' }, '--'],
    [{ value: '' }, '--'],
    [{}, '--'],
    [{ value: '84912345678', formatting: false }, '84912345678']
  ])('should show the text for %o', async (props, text) => {
    expect((await mount(props)).text()).toBe(text)
  })

  it.each([
    { value: '84912345678' },
    { value: 79991234567 }
  ])('should show the number by the mask for %o', async (props) => {
    expect((await mount(props)).text()).toBe(GeoPhone.getByPhoneFull(String(props.value)).format)
    expect((await mount(props)).text()).toContain('+')
  })
})
