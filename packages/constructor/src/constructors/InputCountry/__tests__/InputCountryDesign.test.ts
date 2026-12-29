// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { InputCountryDesign } from '../InputCountryDesign'
import type { InputCountryProps } from '../props'
import type { InputCountryClasses, InputCountryComponents, InputCountryExpose } from '../types'

const mountedContainers: HTMLElement[] = []

afterEach(() => {
  while (mountedContainers.length > 0) {
    mountedContainers.pop()?.remove()
  }
})

describe('InputCountryDesign', () => {
  it('should wire SelectValue iconShow and expose Field and Menu APIs', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    mountedContainers.push(container)

    const props = reactive<InputCountryProps>({
      list: ['VN', 'US'],
      value: 'VN'
    })
    let receivedSelectValueProps: Record<string, unknown> = {}
    let exposedApi: InputCountryExpose | undefined

    const MockField = defineComponent({
      setup(_props, { slots }) {
        return () => h('div', { class: 'mock-field' }, slots.default?.({
          id: 'country-design-id',
          className: 'mock-input',
          classHidden: 'mock-hidden',
          classForFocus: 'mock-focus',
          binds: { id: 'country-design-id' }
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
          selectedList: ref([{ label: 'Vietnam', value: 'VN', icon: 'f-vn' }]),
          selectedNames: ref(['Vietnam']),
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
        const design = new InputCountryDesign<
          InputCountryComponents,
          InputCountryExpose,
          InputCountryClasses,
          InputCountryProps
        >(
          'd1.inputCountry',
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
    expect(exposedApi?.getValue()).toBe('VN')
    expect(typeof exposedApi?.checkValidity).toBe('function')
    expect(typeof exposedApi?.toFocus).toBe('function')
    expect(typeof exposedApi?.toggle).toBe('function')

    props.iconShow = false
    props.selectValueAttrs = {
      iconAttrs: {
        dynamic: true
      }
    }
    await nextTick()
    expect(receivedSelectValueProps.iconShow).toBe(false)
    expect(receivedSelectValueProps.iconAttrs).toEqual({ dynamic: true })

    app.unmount()
  })

  it('should resolve fallback detail.icon for multi-code chips in multiple mode without mutating source items', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    mountedContainers.push(container)

    const props = reactive<InputCountryProps>({
      list: ['VN', 'DO'],
      multiple: true,
      showPhoneCode: true,
      value: ['VN', 'DO']
    })
    const sourceSubItem = {
      label: '+1-809',
      value: 'DO',
      detail: {
        country: 'DO',
        icon: 'f-do',
        label: 'Dominican Republic'
      }
    }
    let receivedSelectValueProps: Record<string, unknown> = {}

    const MockField = defineComponent({
      setup(_props, { slots }) {
        return () => h('div', { class: 'mock-field' }, slots.default?.({
          id: 'country-multi-id',
          className: 'mock-input',
          classHidden: 'mock-hidden',
          classForFocus: 'mock-focus',
          binds: { id: 'country-multi-id' }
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
          selectedList: ref([
            { label: 'Vietnam', value: 'VN', icon: 'f-vn' },
            sourceSubItem
          ]),
          selectedNames: ref(['Vietnam', '+1-809']),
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
        const design = new InputCountryDesign<
          InputCountryComponents,
          InputCountryExpose,
          InputCountryClasses,
          InputCountryProps
        >(
          'd1.inputCountry',
          props,
          {
            components: {
              field: MockField,
              menu: MockMenu,
              selectValue: MockSelectValue
            }
          }
        )

        return design.render()
      }
    }))

    app.mount(container)
    await nextTick()

    const chipItems = receivedSelectValueProps.value as Array<Record<string, unknown>>
    expect(chipItems).toHaveLength(2)
    expect(chipItems[0]?.icon).toBe('f-vn')
    expect(chipItems[1]?.icon).toBe('f-do')
    expect('icon' in sourceSubItem).toBe(false)

    app.unmount()
  })
})
