// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoRef, ServerStorage } from '@dxtmisha/functional'

import { FormattedListDesign } from '../FormattedListDesign'
import { defaultsFormattedList, type FormattedListProps } from '../props'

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

const mount = async (initialProps: FormattedListProps) => {
  const props = reactive<FormattedListProps>({ ...defaultsFormattedList, ...initialProps })
  const element = document.createElement('div')
  const app = createApp(defineComponent({
    setup: () => {
      const design = new FormattedListDesign('d1.formattedList', props, {
        classes: computed(() => ({ main: { 'd1-formattedList': true } }))
      })

      return design.render()
    }
  }))

  app.mount(element)
  cleanups.push(() => app.unmount())
  await nextTick()

  return { props, element, text: () => element.textContent }
}

describe('FormattedList', () => {
  it('should render a span with the block class', async () => {
    const { element } = await mount({})

    expect(element.querySelector('span')?.className).toContain('d1-formattedList')
  })

  it.each<[FormattedListProps, string]>([
    [{ value: ['A', 'B', 'C'] }, 'A, B, and C'],
    [{ value: ['A', 'B'], type: 'disjunction' }, 'A or B'],
    [{ value: ['Ханой', 'Дананг', 'Хюэ'], language: 'ru-RU' }, 'Ханой, Дананг и Хюэ'],
    [{ value: ['A'] }, 'A'],
    [{ value: ['', 'B'] }, 'B'],
    [{ value: [] }, '--'],
    [{}, '--'],
    [{ value: ['A', 'B'], formatting: false }, 'A, B']
  ])('should show the text for %o', async (props, text) => {
    expect((await mount(props)).text()).toBe(text)
  })
})
