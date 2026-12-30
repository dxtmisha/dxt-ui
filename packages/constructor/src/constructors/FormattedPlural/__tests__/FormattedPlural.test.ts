// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoRef, ServerStorage } from '@dxtmisha/functional'

import { FormattedPluralDesign } from '../FormattedPluralDesign'
import { defaultsFormattedPlural, type FormattedPluralProps } from '../props'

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

const mount = async (initialProps: FormattedPluralProps) => {
  const props = reactive<FormattedPluralProps>({ ...defaultsFormattedPlural, ...initialProps })
  const element = document.createElement('div')
  const app = createApp(defineComponent({
    setup: () => {
      const design = new FormattedPluralDesign('d1.formattedPlural', props, {
        classes: computed(() => ({ main: { 'd1-formattedPlural': true } }))
      })

      return design.render()
    }
  }))

  app.mount(element)
  cleanups.push(() => app.unmount())
  await nextTick()

  return { props, element, text: () => element.textContent }
}

describe('FormattedPlural', () => {
  it('should render a span with the block class', async () => {
    const { element } = await mount({})

    expect(element.querySelector('span')?.className).toContain('d1-formattedPlural')
  })

  it.each<[FormattedPluralProps, string]>([
    [{ value: 1, words: 'file|files' }, '1 file'],
    [{ value: 5, words: 'file|files' }, '5 files'],
    [{ value: 2, words: 'файл|файла|файлов', language: 'ru-RU' }, '2 файла'],
    [{ value: 11, words: 'файл|файла|файлов', language: 'ru-RU' }, '11 файлов'],
    [{ value: 3 }, '3'],
    [{ value: 'abc', words: 'file|files' }, '--'],
    [{ words: 'file|files' }, '--'],
    [{ value: 5, words: 'file|files', formatting: false }, '5']
  ])('should show the text for %o', async (props, text) => {
    expect((await mount(props)).text()).toBe(text)
  })
})
