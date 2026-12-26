// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref, type App, type PropType } from 'vue'

import { InputFileDropzoneDesign } from '../InputFileDropzoneDesign'
import type { InputFileDropzoneProps } from '../props'
import type {
  InputFileDropzoneClasses,
  InputFileDropzoneComponents,
  InputFileDropzoneExpose
} from '../types'

const openSpy = vi.fn()

const DropzoneStub = defineComponent({
  props: {
    accept: { type: String, default: undefined },
    multiple: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false },
    isSkeleton: { type: Boolean, default: false },
    textDropzone: { type: String, default: undefined },
    inputAttrs: { type: Object as PropType<Record<string, unknown>>, default: undefined },
    onInput: { type: Function, default: undefined }
  },
  setup(props, { slots, expose }) {
    expose({ open: openSpy })

    return () => h(
      'div',
      {
        'class': 'd1-dropzone',
        'data-accept': props.accept,
        'data-multiple': String(Boolean(props.multiple)),
        'data-disabled': String(Boolean(props.disabled)),
        'data-readonly': String(Boolean(props.readonly))
      },
      [
        h('input', {
          type: 'file',
          ...props.inputAttrs
        }),
        h('span', { class: 'd1-dropzone__text' }, props.textDropzone),
        slots.default?.(),
        h('button', {
          'type': 'button',
          'data-testid': 'trigger-drop',
          'onClick': () => {
            const validFile = new File(['ok'], 'test.txt', { type: 'text/plain' })
            const largeFile = new File(['x'.repeat(200)], 'large.txt', { type: 'text/plain' })
            props.onInput?.(new Event('change'), { value: [validFile, largeFile] })
          }
        })
      ]
    )
  }
})

const FieldLabelStub = defineComponent({
  props: {
    label: { type: [String, Number], default: undefined },
    labelId: { type: String, default: undefined },
    for: { type: String, default: undefined },
    isSkeleton: { type: Boolean, default: false }
  },
  setup(props, { slots }) {
    return () => h(
      'label',
      {
        class: 'd1-fieldLabel',
        id: props.labelId,
        for: props.for
      },
      slots.label ? slots.label() : props.label
    )
  }
})

const FieldMessageStub = defineComponent({
  props: {
    helperMessage: { type: String, default: undefined },
    warningMessage: { type: String, default: undefined },
    validationMessage: { type: String, default: undefined },
    helperId: { type: String, default: undefined },
    warningId: { type: String, default: undefined },
    validationId: { type: String, default: undefined },
    disabled: { type: Boolean, default: false },
    forceShow: { type: Boolean, default: false }
  },
  setup(props) {
    return () => {
      if (props.disabled && !props.forceShow) {
        return null
      }

      return h(
        'div',
        {
          class: 'd1-fieldMessage',
          id: props.validationMessage
            ? props.validationId
            : props.warningMessage
              ? props.warningId
              : props.helperId
        },
        props.validationMessage || props.warningMessage || props.helperMessage
      )
    }
  }
})

describe('InputFileDropzone (Integration)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    openSpy.mockReset()
  })

  const mountDropzone = (
    props: InputFileDropzoneProps = {},
    attrs: Record<string, unknown> = {},
    slotsObj?: Record<string, () => unknown>
  ) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const exposedRef = ref<InputFileDropzoneExpose | undefined>()
    const emitted: Record<string, unknown[][]> = {}
    const recordEmit = (name: string, ...args: unknown[]) => {
      if (!emitted[name]) {
        emitted[name] = []
      }
      emitted[name].push(args)
    }

    const Component = defineComponent({
      inheritAttrs: false,
      props: {
        accept: { type: String, default: undefined },
        multiple: { type: Boolean, default: false },
        maxFileSize: { type: Number, default: undefined },
        disabled: { type: Boolean, default: false },
        readonly: { type: Boolean, default: false },
        forceShowMessage: { type: Boolean, default: false },
        isSkeleton: { type: Boolean, default: false },
        label: { type: [String, Number], default: undefined },
        helperMessage: { type: String, default: undefined },
        warningMessage: { type: String, default: undefined },
        validationMessage: { type: String, default: undefined },
        textDropzone: { type: String, default: undefined }
      },
      emits: ['add', 'reject'],
      setup(componentProps, { expose }) {
        const design = new InputFileDropzoneDesign<
          InputFileDropzoneComponents,
          InputFileDropzoneExpose,
          InputFileDropzoneClasses,
          InputFileDropzoneProps
        >(
          'd1.inputFileDropzone',
          componentProps as Readonly<InputFileDropzoneProps>,
          {
            emits: recordEmit as never,
            classes: computed(() => ({
              main: { 'd1-inputFileDropzone': true },
              body: 'd1-inputFileDropzone__body',
              dropzone: 'd1-inputFileDropzone__dropzone'
            })),
            components: {
              dropzone: DropzoneStub as never,
              fieldLabel: FieldLabelStub as never,
              fieldMessage: FieldMessageStub as never
            }
          }
        )

        expose(design.expose())
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Component as never, { ...props, ...attrs, ref: exposedRef }, slotsObj as never)
    })

    app.mount(container)
    mountedApps.push({ app, container })

    return {
      rootElement: container.firstElementChild as HTMLElement,
      exposed: exposedRef,
      emitted
    }
  }

  it('should render dropzone with label, message, linked ARIA attributes, and emit add/reject on dropzone input', async () => {
    const { rootElement, exposed, emitted } = mountDropzone(
      {
        accept: 'image/*',
        multiple: true,
        maxFileSize: 100,
        label: 'Upload images',
        helperMessage: 'Max 5MB'
      },
      {
        class: 'custom-dz'
      },
      {
        default: () => h('span', { class: 'custom-slot-body' }, 'Drop custom content')
      }
    )

    await nextTick()

    const labelElement = rootElement.querySelector('.d1-fieldLabel') as HTMLLabelElement
    const messageElement = rootElement.querySelector('.d1-fieldMessage') as HTMLElement
    const inputElement = rootElement.querySelector('input[type="file"]') as HTMLInputElement

    expect(rootElement.classList.contains('d1-inputFileDropzone')).toBe(true)
    expect(rootElement.classList.contains('custom-dz')).toBe(true)
    expect(rootElement.getAttribute('role')).toBe('group')
    expect(rootElement.getAttribute('aria-labelledby')).toBe(labelElement.id)
    expect(rootElement.getAttribute('aria-describedby')).toBe(messageElement.id)
    expect(labelElement.getAttribute('for')).toBe(inputElement.id)
    expect(inputElement.getAttribute('aria-describedby')).toBe(messageElement.id)
    expect(inputElement.getAttribute('aria-invalid')).toBeNull()
    expect(labelElement.textContent).toBe('Upload images')
    expect(messageElement.textContent).toBe('Max 5MB')
    expect(rootElement.querySelector('.custom-slot-body')?.textContent).toBe('Drop custom content')

    const trigger = rootElement.querySelector('[data-testid="trigger-drop"]') as HTMLButtonElement
    trigger.click()
    await nextTick()
    expect(emitted.add).toHaveLength(1)
    expect((emitted.add?.[0]?.[0] as File[])[0]?.name).toBe('test.txt')
    expect(emitted.reject).toHaveLength(1)
    expect((emitted.reject?.[0]?.[0] as File[])[0]?.name).toBe('large.txt')

    exposed.value?.open()
    expect(openSpy).toHaveBeenCalledTimes(1)
  })

  it('should expose aria-invalid on file input for validationMessage and hide it when disabled without forceShowMessage', async () => {
    const active = mountDropzone({
      validationMessage: 'File is required'
    })
    await nextTick()

    const activeInput = active.rootElement.querySelector('input[type="file"]') as HTMLInputElement
    const activeMessage = active.rootElement.querySelector('.d1-fieldMessage') as HTMLElement
    expect(activeInput.getAttribute('aria-invalid')).toBe('true')
    expect(activeInput.getAttribute('aria-describedby')).toBe(activeMessage.id)

    const disabled = mountDropzone({
      validationMessage: 'File is required',
      disabled: true
    })
    await nextTick()

    const disabledInput = disabled.rootElement.querySelector('input[type="file"]') as HTMLInputElement
    expect(disabled.rootElement.querySelector('.d1-fieldMessage')).toBeNull()
    expect(disabledInput.getAttribute('aria-invalid')).toBeNull()
    expect(disabledInput.getAttribute('aria-describedby')).toBeNull()
  })
})
