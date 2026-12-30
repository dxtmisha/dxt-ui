// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoRef, ServerStorage } from '@dxtmisha/functional'

import { FormattedFileSizeDesign } from '../FormattedFileSizeDesign'
import { defaultsFormattedFileSize, type FormattedFileSizeProps } from '../props'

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

const mount = async (initialProps: FormattedFileSizeProps) => {
  const props = reactive<FormattedFileSizeProps>({ ...defaultsFormattedFileSize, ...initialProps })
  const element = document.createElement('div')
  const app = createApp(defineComponent({
    setup: () => {
      const design = new FormattedFileSizeDesign('d1.formattedFileSize', props, {
        classes: computed(() => ({ main: { 'd1-formattedFileSize': true } }))
      })

      return design.render()
    }
  }))

  app.mount(element)
  cleanups.push(() => app.unmount())
  await nextTick()

  return { props, element, text: () => element.textContent }
}

describe('FormattedFileSize', () => {
  it('should render a span with the block class', async () => {
    const { element } = await mount({})

    expect(element.querySelector('span')?.className).toContain('d1-formattedFileSize')
  })

  it.each<[FormattedFileSizeProps, string]>([
    [{ value: 512 }, '512 byte'],
    [{ value: 1536 }, '1.5 kB'],
    [{ value: '5242880' }, '5 MB'],
    [{ value: 3, unit: 'gigabyte' }, '3 GB'],
    [{ value: 0 }, '0 byte'],
    [{ value: 'abc' }, '--'],
    [{}, '--'],
    [{ value: 1536, formatting: false }, '1536']
  ])('should show the text for %o', async (props, text) => {
    expect((await mount(props)).text()).toBe(text)
  })

  it('should ignore a unit written inside the value', async () => {
    expect((await mount({ value: '5 MB' })).text()).toBe('5 byte')
  })
})
