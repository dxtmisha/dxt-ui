// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { InputLanguageDesign } from '../InputLanguageDesign'
import type { InputLanguageProps } from '../props'
import type { InputLanguageClasses, InputLanguageComponents, InputLanguageExpose } from '../types'

const mountedContainers: HTMLElement[] = []

afterEach(() => {
  while (mountedContainers.length > 0) {
    mountedContainers.pop()?.remove()
  }
})

describe('InputLanguageDesign', () => {
  it('should inherit InputCountryDesign rendering, forward iconShow, and expose API', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    mountedContainers.push(container)

    const props = reactive<InputLanguageProps>({
      list: ['en', 'vi'],
      value: 'vi'
    })
    let receivedSelectValueProps: Record<string, unknown> = {}
    let exposedApi: InputLanguageExpose | undefined

    const MockField = defineComponent({
      setup(_props, { slots }) {
        return () => h('div', { class: 'mock-field' }, slots.default?.({
          id: 'language-design-id',
          className: 'mock-input',
          classHidden: 'mock-hidden',
          classForFocus: 'mock-focus',
          binds: { id: 'language-design-id' }
        }))
      }
    })

    const MockMenu = defineComponent({
      setup(_props, { slots, expose }) {
        expose({
          getOpen: () => false,
          toOpen: () => {},
          toClose: () => {},
          toggle: () => {}
        })
        return () => h('div', { class: 'mock-menu' }, slots.control?.({
          open: ref(false),
          selectedList: ref([{ label: 'Vietnamese', value: 'vi', icon: 'f-vn' }]),
          selectedNames: ref(['Vietnamese']),
          binds: {}
        }))
      }
    })

    const MockSelectValue = defineComponent({
      inheritAttrs: false,
      setup(_props, { attrs }) {
        return () => {
          receivedSelectValueProps = { ...attrs }
          return h('div', { class: 'mock-select-value' })
        }
      }
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new InputLanguageDesign<
          InputLanguageComponents,
          InputLanguageExpose,
          InputLanguageClasses,
          InputLanguageProps
        >(
          'd1.inputLanguage',
          props,
          {
            components: {
              field: MockField,
              menu: MockMenu,
              selectValue: MockSelectValue
            }
          }
        )

        exposedApi = design.expose()
        return design.render()
      }
    }))

    app.mount(container)
    await nextTick()

    expect(receivedSelectValueProps.iconShow).toBe(true)
    expect(exposedApi?.getValue()).toBe('vi')
    expect(typeof exposedApi?.toFocus).toBe('function')

    props.iconShow = false
    await nextTick()
    expect(receivedSelectValueProps.iconShow).toBe(false)

    app.unmount()
  })
})
