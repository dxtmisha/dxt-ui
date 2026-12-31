// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, type App } from 'vue'

import { InputFileDesign } from '../InputFileDesign'
import type { InputFileProps } from '../props'
import type { InputFileClasses, InputFileComponents, InputFileExpose } from '../types'

const Label = defineComponent({
  props: { label: { type: String, default: undefined } },
  setup: (props, { slots }) => () => h('label', { class: 'stub-label' }, slots.label?.() ?? props.label)
})

const Dropzone = defineComponent({
  setup: (_, { slots }) => () => h('div', { class: 'stub-dropzone' }, slots.default?.())
})

const Item = defineComponent({
  setup: () => () => h('div', { class: 'stub-item' })
})

describe('InputFileDesign', () => {
  const apps: App[] = []

  afterEach(() => {
    apps.splice(0).forEach(app => app.unmount())
    document.body.innerHTML = ''
  })

  const mount = (props: InputFileProps) => {
    let design!: InputFileDesign<InputFileComponents, InputFileExpose, InputFileClasses, InputFileProps>
    const container = document.createElement('div')

    document.body.appendChild(container)

    const app = createApp(defineComponent({
      setup() {
        design = new InputFileDesign(
          'd1.inputFile',
          props,
          {
            classes: computed(() => ({ main: { 'd1-inputFile': true } })),
            components: {
              fieldLabel: Label as never,
              inputFileDropzone: Dropzone as never,
              inputFileItem: Item as never
            }
          }
        )

        return design.render()
      }
    }))

    app.mount(container)
    apps.push(app)

    return { design, root: container.firstElementChild as HTMLElement }
  }

  it('renders the parts in order: label, drop zone, list', () => {
    const { root } = mount({ label: 'Documents', modelValue: [{ id: 1 }] })

    expect(Array.from(root.children).map(element => element.className.split(' ')[0])).toEqual([
      'stub-label',
      'stub-dropzone',
      'd1-inputFile__list'
    ])
    expect(root.querySelector('.d1-inputFile__list')?.querySelectorAll('.stub-item')).toHaveLength(1)
  })

  it('renders no list wrapper for an empty value', () => {
    const { design, root } = mount({ modelValue: [] })

    expect(design.renderList()).toEqual([])
    expect(root.querySelector('[role="list"]')).toBeNull()
  })

  it('exposes the element, value methods and field actions', () => {
    const { design } = mount({})

    expect(Object.keys(design.expose())).toEqual(expect.arrayContaining([
      'getValue',
      'checkValidity',
      'getValidationMessage',
      'toFocus',
      'open',
      'clear'
    ]))
  })
})
