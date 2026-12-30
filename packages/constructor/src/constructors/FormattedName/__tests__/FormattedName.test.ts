// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoRef, ServerStorage } from '@dxtmisha/functional'

import { FormattedNameDesign } from '../FormattedNameDesign'
import { defaultsFormattedName, type FormattedNameProps } from '../props'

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

const mount = async (initialProps: FormattedNameProps) => {
  const props = reactive<FormattedNameProps>({ ...defaultsFormattedName, ...initialProps })
  const element = document.createElement('div')
  const app = createApp(defineComponent({
    setup: () => {
      const design = new FormattedNameDesign('d1.formattedName', props, {
        classes: computed(() => ({ main: { 'd1-formattedName': true } }))
      })

      return design.render()
    }
  }))

  app.mount(element)
  cleanups.push(() => app.unmount())
  await nextTick()

  return { props, element, text: () => element.textContent }
}

describe('FormattedName', () => {
  it('should render a span with the block class', async () => {
    const { element } = await mount({})

    expect(element.querySelector('span')?.className).toContain('d1-formattedName')
  })

  it.each<[FormattedNameProps, string]>([
    [{ first: 'John', last: 'Doe' }, 'John Doe'],
    [{ first: 'Иван', last: 'Петров', surname: 'Сергеевич', language: 'ru-RU' }, 'Петров Сергеевич Иван'],
    [{ first: 'John', last: 'Smith', short: true }, 'J. Smith'],
    [{ last: 'Doe' }, 'Doe'],
    [{ first: 'John' }, 'John'],
    [{}, '--'],
    [{ first: '  ' }, '--'],
    [{ first: 'John', last: 'Doe', formatting: false, language: 'ru-RU' }, 'John Doe']
  ])('should show the text for %o', async (props, text) => {
    expect((await mount(props)).text()).toBe(text)
  })

  it.each([
    [{ first: null, last: 'Doe' }, 'Doe'],
    [{ first: 'John', last: null }, 'John']
  ])('should not fail on a null part for %o', async (props, text) => {
    expect((await mount(props as unknown as FormattedNameProps)).text()).toBe(text)
  })
})
