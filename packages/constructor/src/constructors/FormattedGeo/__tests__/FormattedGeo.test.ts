// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoRef, ServerStorage } from '@dxtmisha/functional'

import { FormattedGeoDesign } from '../FormattedGeoDesign'
import { defaultsFormattedGeo, type FormattedGeoProps } from '../props'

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

const mount = async (initialProps: FormattedGeoProps) => {
  const props = reactive<FormattedGeoProps>({ ...defaultsFormattedGeo, ...initialProps })
  const element = document.createElement('div')
  const app = createApp(defineComponent({
    setup: () => {
      const design = new FormattedGeoDesign('d1.formattedGeo', props, {
        classes: computed(() => ({ main: { 'd1-formattedGeo': true } }))
      })

      return design.render()
    }
  }))

  app.mount(element)
  cleanups.push(() => app.unmount())
  await nextTick()

  return { props, element, text: () => element.textContent }
}

describe('FormattedGeo', () => {
  it('should render a span with the block class', async () => {
    const { element } = await mount({ value: 'VN' })

    expect(element.querySelector('span')?.className).toContain('d1-formattedGeo')
  })

  it.each([
    ['VN', 'Vietnam'],
    ['vn', 'Vietnam'],
    ['vi-VN', 'Vietnam'],
    ['zh-Hant-TW', 'Taiwan'],
    [' us ', 'United States']
  ])('should show the country for %s', async (value, name) => {
    expect((await mount({ value })).text()).toBe(name)
  })

  it.each([
    ['vi', 'Vietnamese'],
    ['vi-VN', 'Vietnamese'],
    ['ca', 'Catalan'],
    ['zh-Hant', 'Traditional Chinese']
  ])('should show the language for %s', async (value, name) => {
    expect((await mount({ value, type: 'language' })).text()).toBe(name)
  })

  it.each([
    ['USD', 'US Dollar'],
    ['vnd', 'Vietnamese Dong']
  ])('should show the currency for %s', async (value, name) => {
    expect((await mount({ value, type: 'currency' })).text()).toBe(name)
  })

  it.each([undefined, '', '   ', 'QQ', 'Vietnam', 'N/A', '12'])('should show valueInvalid for %s', async (value) => {
    expect((await mount({ value })).text()).toBe('--')
  })

  it('should show a custom valueInvalid for an unknown language', async () => {
    expect((await mount({ value: 'qq', type: 'language', valueInvalid: 'none' })).text()).toBe('none')
  })

  it('should return the value as is without formatting', async () => {
    expect((await mount({ value: 'vi-VN', formatting: false })).text()).toBe('vi-VN')
  })

  it('should use the language prop, then follow the global locale', async () => {
    const { props, text } = await mount({ value: 'DE', language: 'ru-RU' })

    expect(text()).toBe('Германия')

    props.language = undefined
    await nextTick()
    expect(text()).toBe('Germany')

    GeoRef.set('vi-VN')
    await nextTick()
    expect(text()).toBe('Đức')
  })
})
