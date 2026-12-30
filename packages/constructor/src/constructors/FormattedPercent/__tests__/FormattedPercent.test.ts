// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoRef, ServerStorage } from '@dxtmisha/functional'

import { FormattedPercentDesign } from '../FormattedPercentDesign'
import { defaultsFormattedPercent, type FormattedPercentProps } from '../props'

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

const mount = async (initialProps: FormattedPercentProps) => {
  const props = reactive<FormattedPercentProps>({ ...defaultsFormattedPercent, ...initialProps })
  const element = document.createElement('div')
  const app = createApp(defineComponent({
    setup: () => {
      const design = new FormattedPercentDesign('d1.formattedPercent', props, {
        classes: computed(() => ({ main: { 'd1-formattedPercent': true } }))
      })

      return design.render()
    }
  }))

  app.mount(element)
  cleanups.push(() => app.unmount())
  await nextTick()

  return { props, element, text: () => element.textContent }
}

describe('FormattedPercent', () => {
  it('should render a span with the block class', async () => {
    const { element } = await mount({})

    expect(element.querySelector('span')?.className).toContain('d1-formattedPercent')
  })

  it.each<[FormattedPercentProps, string]>([
    [{ value: 25 }, '25%'],
    [{ value: '12.5' }, '12.5%'],
    [{ value: 0.25, ratio: true }, '25%'],
    [{ value: 33.3333, fractionDigits: 0 }, '33%'],
    [{ value: -5 }, '-5%'],
    [{ value: 0 }, '0%'],
    [{ value: 'abc' }, '--'],
    [{}, '--'],
    [{ value: 25, formatting: false }, '25']
  ])('should show the text for %o', async (props, text) => {
    expect((await mount(props)).text()).toBe(text)
  })

  it.each([
    [-1, /^33%$/],
    [200, /^33\.33\d*%$/]
  ])('should keep the percent format with fractionDigits %s', async (fractionDigits, text) => {
    expect((await mount({ value: 33.333, fractionDigits })).text()).toMatch(text)
  })
})
