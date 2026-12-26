// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref, type App } from 'vue'

import { InputFileItemDesign } from '../InputFileItemDesign'
import type { InputFileItemProps } from '../props'
import type {
  InputFileItemClasses,
  InputFileItemComponents,
  InputFileItemExpose
} from '../types'

const ButtonStub = defineComponent({
  props: {
    title: { type: String, default: undefined },
    icon: { type: [String, Object], default: undefined },
    onClick: { type: Function, default: undefined }
  },
  setup(props, { attrs }) {
    return () => h('button', {
      'type': 'button',
      ...attrs,
      'aria-label': props.title,
      'onClick': (event: MouseEvent) => props.onClick?.(event)
    }, props.title)
  }
})

const ImageStub = defineComponent({
  props: {
    alt: { type: String, default: undefined }
  },
  setup(props) {
    return () => h('img', { class: 'd1-image', alt: props.alt })
  }
})

class TestInputFileItemDesign extends InputFileItemDesign<
  InputFileItemComponents,
  InputFileItemExpose,
  InputFileItemClasses,
  InputFileItemProps
> {
  public getClasses(): Partial<InputFileItemClasses> {
    return this.initClasses()
  }

  public getExpose(): InputFileItemExpose {
    return this.initExpose()
  }
}

describe('InputFileItemDesign', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
  })

  it('initializes BEM subclasses, exposes API methods, and binds ref: this.element', async () => {
    const file = new File(['abc'], 'design.png', { type: 'image/png' })
    const container = document.createElement('div')
    document.body.appendChild(container)
    const exposedRef = ref<InputFileItemExpose | undefined>()
    let capturedDesign!: TestInputFileItemDesign

    const Host = defineComponent({
      setup(_props, { expose }) {
        capturedDesign = new TestInputFileItemDesign(
          'd1.inputFileItem',
          {
            file,
            status: 'uploaded',
            confirmDelete: false,
            value: { name: 'design.png', size: 3, crop: [5, 10, 15, 20] }
          },
          {
            classes: computed(() => ({
              main: { 'd1-inputFileItem': true }
            })),
            components: {
              button: ButtonStub as never,
              image: ImageStub as never
            }
          }
        )

        expose(capturedDesign.expose())
        return capturedDesign.render()
      }
    })

    const app = createApp({
      render: () => h(Host, { ref: exposedRef })
    })
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    const classes = capturedDesign.getClasses()
    expect(classes.thumbnail).toBe('d1-inputFileItem__thumbnail')
    expect(classes.body).toBe('d1-inputFileItem__body')
    expect(classes.label).toBe('d1-inputFileItem__label')
    expect(classes.caption).toBe('d1-inputFileItem__caption')
    expect(classes.progress).toBe('d1-inputFileItem__progress')
    expect(classes.actions).toBe('d1-inputFileItem__actions')
    expect(classes.buttonCrop).toBe('d1-inputFileItem__buttonCrop')
    expect(classes.buttonDelete).toBe('d1-inputFileItem__buttonDelete')
    expect(classes.buttonRetry).toBe('d1-inputFileItem__buttonRetry')

    const exposeApi = capturedDesign.getExpose()
    expect(exposeApi.getFile()).toBe(file)
    expect(exposeApi.getStatus()).toBe('uploaded')
    expect(exposeApi.getCrop()).toEqual([5, 10, 15, 20])

    // Vue unwraps Ref properties exposed through a template ref
    expect(exposedRef.value?.elementHtml).toBe(container.firstElementChild)
  })

  it('wires direct delete click fallback when confirmDelete is true and dialog component is missing', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const deleted: unknown[] = []

    const Host = defineComponent({
      setup() {
        const design = new TestInputFileItemDesign(
          'd1.inputFileItem',
          {
            confirmDelete: true,
            iconDelete: 'delete',
            value: { name: 'report.pdf', size: 120 }
          },
          {
            emits: ((event: string, payload?: unknown) => {
              if (event === 'delete') {
                deleted.push(payload)
              }
            }) as never,
            classes: computed(() => ({
              main: { 'd1-inputFileItem': true },
              buttonDelete: 'd1-inputFileItem__buttonDelete'
            })),
            components: {
              button: ButtonStub as never,
              image: ImageStub as never
            }
          }
        )

        return design.render()
      }
    })

    const app = createApp({ render: () => h(Host) })
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    const deleteButton = container.querySelector('.d1-inputFileItem__buttonDelete') as HTMLButtonElement
    expect(deleteButton).not.toBeNull()
    deleteButton.click()

    expect(deleted).toHaveLength(1)
    expect(deleted[0]).toEqual({ name: 'report.pdf', size: 120 })
  })
})
