// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { computed, createApp, defineComponent, h, type App } from 'vue'

import { InputFileDropzoneDesign } from '../InputFileDropzoneDesign'
import type { InputFileDropzoneProps } from '../props'
import type {
  InputFileDropzoneClasses,
  InputFileDropzoneComponents,
  InputFileDropzoneExpose
} from '../types'

describe('InputFileDropzoneDesign', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
  })

  it('should render root element, body, dropzone, bind elementHtml ref, and scope slots to label/dropzone', () => {
    const renderDropzone = vi.fn(() => [h('div', { class: 'mock-dropzone' })])
    const renderLabel = vi.fn(() => [h('label', { class: 'mock-label' })])
    const renderMessage = vi.fn(() => [h('div', { class: 'mock-message' })])
    const openSpy = vi.fn()
    const defaultSlot = () => h('span', 'Default content')
    const labelSlot = () => h('span', 'Label content')

    class StubItem {
      aria = { 'role': 'group', 'aria-labelledby': 'lbl-1' }
      expose = { open: openSpy }
      callInstance = vi.fn((name: string) => {
        if (name === 'label') {
          return renderLabel()
        }
        if (name === 'message') {
          return renderMessage()
        }
        return undefined
      })

      i = vi.fn((name: string) => {
        if (name === 'dropzone') {
          return { render: renderDropzone }
        }
        return undefined
      })
    }

    let designInstance!: InputFileDropzoneDesign<
      InputFileDropzoneComponents,
      InputFileDropzoneExpose,
      InputFileDropzoneClasses,
      InputFileDropzoneProps
    >

    const container = document.createElement('div')
    document.body.appendChild(container)

    const TestComponent = defineComponent({
      setup(_, { expose }) {
        designInstance = new InputFileDropzoneDesign<
          InputFileDropzoneComponents,
          InputFileDropzoneExpose,
          InputFileDropzoneClasses,
          InputFileDropzoneProps
        >(
          'd1.inputFileDropzone',
          { accept: '.pdf' },
          {
            classes: computed(() => ({
              main: { 'd1-inputFileDropzone': true },
              body: 'd1-inputFileDropzone__body',
              dropzone: 'd1-inputFileDropzone__dropzone'
            }))
          },
          StubItem as never
        )

        expose(designInstance.expose())
        return designInstance.render()
      }
    })

    const app = createApp({
      render: () => h(TestComponent, null, { default: defaultSlot, label: labelSlot })
    })
    app.mount(container)
    mountedApps.push({ app, container })

    const rootElement = container.firstElementChild as HTMLElement
    expect(rootElement.tagName).toBe('DIV')
    expect(rootElement.getAttribute('role')).toBe('group')
    expect(rootElement.getAttribute('aria-labelledby')).toBe('lbl-1')
    expect(rootElement.querySelector('.mock-label')).not.toBeNull()
    expect(rootElement.querySelector('.mock-dropzone')).not.toBeNull()
    expect(rootElement.querySelector('.mock-message')).not.toBeNull()
    expect(renderLabel).toHaveBeenCalledTimes(1)
    expect(renderDropzone).toHaveBeenCalledTimes(1)
    expect(renderMessage).toHaveBeenCalledTimes(1)

    const exposed = designInstance.expose()
    exposed.open()
    expect(openSpy).toHaveBeenCalledTimes(1)
  })

  it('should allow caller attrs to override default ARIA attributes and forward only label slot to FieldLabel', () => {
    const labelRenderSpy = vi.fn(() => [h('label', { class: 'mock-label' })])
    const dropzoneRenderSpy = vi.fn(() => [h('div', { class: 'mock-dropzone' })])
    const defaultSlot = () => h('span', 'Default')
    const labelSlot = () => h('span', 'Label')

    class StubItem {
      aria = { 'role': 'group', 'aria-labelledby': 'default-lbl' }
      expose = { open: vi.fn() }
      callInstance = vi.fn((name: string, callback: (item: { render: typeof labelRenderSpy }) => unknown) => {
        if (name === 'label') {
          return callback({ render: labelRenderSpy })
        }
        return []
      })

      i = vi.fn(() => ({ render: dropzoneRenderSpy }))
    }

    const container = document.createElement('div')
    document.body.appendChild(container)

    const TestComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new InputFileDropzoneDesign<
          InputFileDropzoneComponents,
          InputFileDropzoneExpose,
          InputFileDropzoneClasses,
          InputFileDropzoneProps
        >(
          'd1.inputFileDropzone',
          {},
          {
            classes: computed(() => ({
              main: { 'd1-inputFileDropzone': true },
              body: 'd1-inputFileDropzone__body',
              dropzone: 'd1-inputFileDropzone__dropzone'
            }))
          },
          StubItem as never
        )

        return design.render()
      }
    })

    const app = createApp({
      render: () => h(
        TestComponent,
        { 'role': 'region', 'aria-labelledby': 'caller-lbl' },
        { default: defaultSlot, label: labelSlot }
      )
    })
    app.mount(container)
    mountedApps.push({ app, container })

    const rootElement = container.firstElementChild as HTMLElement
    expect(rootElement.getAttribute('role')).toBe('region')
    expect(rootElement.getAttribute('aria-labelledby')).toBe('caller-lbl')

    const passedLabelSlots = (labelRenderSpy.mock.calls[0] as unknown[] | undefined)?.[0] as Record<string, unknown> | undefined
    expect(passedLabelSlots).toHaveProperty('label')
    expect(passedLabelSlots).not.toHaveProperty('default')

    const passedDropzoneSlots = (dropzoneRenderSpy.mock.calls[0] as unknown[] | undefined)?.[0] as Record<string, unknown> | undefined
    expect(passedDropzoneSlots).toHaveProperty('default')
    expect(passedDropzoneSlots).not.toHaveProperty('label')
  })
})
