// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import {
  computed,
  createApp,
  defineComponent,
  h,
  nextTick,
  provide,
  reactive,
  ref,
  type App,
  type Component,
  type PropType
} from 'vue'

import type { ConstrClasses } from '@dxtmisha/functional'

import { DropzoneDesign } from '../../Dropzone'
import { FieldCounterDesign } from '../../FieldCounter'
import { FieldMessageDesign } from '../../FieldMessage'
import { FORM_NAME_ELEMENT, type FormElementItem } from '../../Form/basicTypes'
import { InputFileDropzoneDesign } from '../../InputFileDropzone'
import { InputFileItemDesign } from '../../InputFileItem'
import { InputFileDesign } from '../InputFileDesign'
import type { InputFileValue } from '../basicTypes'
import type { InputFileProps } from '../props'
import type { InputFileExpose } from '../types'

/**
 * Wraps a constructor design into a Vue component, the way a UI library does it.
 *
 * Оборачивает дизайн конструктора в компонент Vue так, как это делает UI-библиотека.
 */
const createDesignComponent = (
  Design: unknown,
  name: string,
  props: Record<string, unknown>,
  emits: string[],
  components: Record<string, Component> = {},
  classes?: ConstrClasses
) => defineComponent({
  inheritAttrs: false,
  props: props as never,
  emits,
  setup(componentProps, { emit, expose }) {
    const DesignClass = Design as new (...parameters: unknown[]) => {
      expose(): Record<string, unknown>
      render(): () => unknown
    }
    const design = new DesignClass(name, componentProps, {
      emits: emit,
      components,
      classes: classes ? computed(() => classes) : undefined
    })

    expose(design.expose())

    return design.render() as never
  }
})

const text = { type: String, default: undefined }
const flag = { type: Boolean, default: false }
const icon = (name: string) => ({ type: String, default: name })
const object = { type: Object, default: undefined }
const any = { type: null, default: undefined }

const IconStub = defineComponent({
  setup: () => () => h('span', { class: 'stub-icon' })
})

const ButtonStub = defineComponent({
  inheritAttrs: false,
  setup: (_, { attrs }) => () => h('button', {
    'type': 'button',
    'class': attrs.class,
    'aria-label': attrs['aria-label'] as string | undefined,
    'disabled': Boolean(attrs.disabled) || undefined,
    'onClick': attrs.onClick as (event: Event) => void
  })
})

const DialogStub = defineComponent({
  inheritAttrs: false,
  setup: (_, { attrs, slots }) => {
    const open = ref(false)

    return () => [
      slots.control?.({ binds: { onClick: () => (open.value = true) } }),
      open.value
        ? h('button', {
            type: 'button',
            class: 'stub-dialog-ok',
            onClick: async () => {
              await (attrs.onOk as (event?: Event) => unknown)?.()
              open.value = false
            }
          })
        : null,
      open.value ? slots.default?.() : null
    ]
  }
})

const FieldLabelStub = defineComponent({
  props: { label: any, labelId: text, for: text, required: flag },
  setup: props => () => h('label', {
    'class': 'stub-fieldLabel',
    'id': props.labelId,
    'for': props.for,
    'data-required': String(props.required)
  }, String(props.label ?? ''))
})

const FieldMessageStub = defineComponent({
  props: { helperMessage: text, validationMessage: text, helperId: text, validationId: text },
  setup: props => () => props.helperMessage || props.validationMessage
    ? h('div', {
        class: 'stub-fieldMessage',
        id: props.validationMessage ? props.validationId : props.helperId
      }, props.validationMessage || props.helperMessage)
    : null
})

const ImageStub = defineComponent({
  props: { image: any },
  setup: () => () => h('span', { class: 'stub-image' })
})

const ImageCropStub = defineComponent({
  inheritAttrs: false,
  setup: (_, { attrs }) => () => h('button', {
    type: 'button',
    class: 'stub-imageCrop',
    onClick: () => (attrs.onResize as (event: unknown) => void)?.({ coordinator: [10, 10, 10, 10] })
  })
})

const ProgressStub = defineComponent({
  inheritAttrs: false,
  setup: (_, { attrs }) => () => h('div', { 'class': 'stub-progress', 'data-value': String(attrs.value) })
})

const DropzoneComponent = createDesignComponent(
  DropzoneDesign,
  'd1.dropzone',
  {
    accept: text,
    multiple: flag,
    disabled: flag,
    readonly: flag,
    isSkeleton: flag,
    inputAttrs: object,
    label: any,
    description: any,
    icon: any,
    textDropzone: any
  },
  ['input', 'inputLite', 'change', 'changeLite', 'focus', 'blur', 'update:model', 'update:modelFiles', 'update:files'],
  { icon: IconStub }
)

const InputFileDropzoneComponent = createDesignComponent(
  InputFileDropzoneDesign,
  'd1.inputFileDropzone',
  {
    accept: text,
    multiple: flag,
    maxFileSize: { type: Number, default: undefined },
    disabled: flag,
    readonly: flag,
    isSkeleton: flag,
    dropzoneAttrs: object,
    dropzoneLabel: any,
    dropzoneDescription: any,
    dropzoneIcon: any,
    textDropzone: any
  },
  ['add', 'reject'],
  { dropzone: DropzoneComponent }
)

const InputFileItemComponent = createDesignComponent(
  InputFileItemDesign,
  'd1.inputFileItem',
  {
    value: object,
    status: { type: String, default: 'idle' },
    loading: any,
    crop: flag,
    confirmDelete: { type: Boolean, default: true },
    appearance: { type: String, default: 'list' },
    disabled: flag,
    readonly: flag,
    isSkeleton: flag,
    iconCrop: icon('crop'),
    iconDelete: icon('delete'),
    iconRetry: icon('refresh'),
    iconSuccess: icon('check_circle'),
    iconError: icon('cancel'),
    iconWarning: icon('error')
  },
  ['crop', 'delete', 'retry'],
  {
    button: ButtonStub,
    dialog: DialogStub,
    icon: IconStub,
    image: ImageStub,
    imageCrop: ImageCropStub,
    progress: ProgressStub
  }
)

const InputFileComponent = createDesignComponent(
  InputFileDesign,
  'd1.inputFile',
  {
    modelValue: { type: Array as PropType<InputFileValue>, default: undefined },
    value: { type: Array, default: undefined },
    name: text,
    label: any,
    helperMessage: text,
    validationMessage: text,
    required: flag,
    accept: text,
    multiple: { type: Boolean, default: true },
    maxlength: { type: Number, default: undefined },
    maxFileSize: { type: Number, default: undefined },
    crop: flag,
    confirmDelete: { type: Boolean, default: true },
    appearance: { type: String, default: 'list' },
    disabled: flag,
    readonly: flag,
    dropzoneAttrs: object
  },
  [
    'input',
    'inputLite',
    'change',
    'changeLite',
    'focus',
    'blur',
    'update:value',
    'update:modelValue',
    'add',
    'reject',
    'delete',
    'retry',
    'crop'
  ],
  {
    fieldLabel: FieldLabelStub,
    fieldMessage: FieldMessageStub,
    inputFileDropzone: InputFileDropzoneComponent,
    inputFileItem: InputFileItemComponent
  },
  { main: { 'd1-inputFile': true } }
)

const FieldCounterComponent = createDesignComponent(
  FieldCounterDesign,
  'd1.fieldCounter',
  {
    counter: any,
    maxlength: any,
    maxlengthOnce: any,
    template: text,
    id: text,
    textCharacterLimit: any,
    textCharacterRemaining: any,
    textCharacterWords: any
  },
  []
)

const FieldMessageCounterComponent = createDesignComponent(
  FieldMessageDesign,
  'd1.fieldMessage',
  {
    counter: any,
    counterShow: flag,
    counterTemplate: text,
    counterId: text,
    maxlength: any,
    fieldCounterAttrs: object,
    helperMessage: text,
    helperId: text,
    validationMessage: text,
    validationId: text
  },
  [],
  { fieldCounter: FieldCounterComponent }
)

describe('InputFile (Integration)', () => {
  const mounted: { app: App, container: HTMLElement }[] = []

  afterEach(() => {
    mounted.splice(0).forEach(({ app, container }) => {
      app.unmount()
      container.remove()
    })
  })

  const mountInputFile = (
    initial: InputFileProps = {},
    setup?: () => void,
    target: Component = InputFileComponent
  ) => {
    const props = reactive<Record<string, unknown>>({ ...initial })
    const emitted: Record<string, unknown[][]> = {}
    const component = ref<InputFileExpose>()
    const record = (name: string) => (...parameters: unknown[]) => {
      (emitted[name] ??= []).push(parameters)
    }
    const listeners = {
      'onAdd': record('add'),
      'onReject': record('reject'),
      'onDelete': record('delete'),
      'onRetry': record('retry'),
      'onCrop': record('crop'),
      'onChange': record('change'),
      'onUpdate:modelValue': (value: unknown) => {
        record('update:modelValue')(value)
        props.modelValue = value
      }
    }
    const container = document.createElement('div')

    document.body.appendChild(container)

    const app = createApp({
      setup() {
        setup?.()

        return () => h(target as never, { ...props, ...listeners, ref: component })
      }
    })

    app.mount(container)
    mounted.push({ app, container })

    const root = container.firstElementChild as HTMLElement
    const input = () => root.querySelector<HTMLInputElement>('input[type="file"]') as HTMLInputElement
    const items = () => Array.from(root.querySelectorAll<HTMLElement>('[role="listitem"]'))
    const names = () => items().map(item => item.querySelector('[class*="label"]')?.textContent)

    const select = async (...files: File[]) => {
      Object.defineProperty(input(), 'files', { configurable: true, value: files })
      input().dispatchEvent(new Event('change', { bubbles: true }))
      await nextTick()
    }

    const click = async (element: Element | null | undefined) => {
      (element as HTMLElement).click()
      await nextTick()
      await nextTick()
    }

    const remove = async (index: number) => {
      await click(items()[index]?.querySelector('button[aria-label="Delete"]'))
      await click(items()[index]?.querySelector('.stub-dialog-ok'))
    }

    return { props, emitted, component, root, input, items, names, select, click, remove }
  }

  const file = (name: string, type = 'text/plain', size = 4): File => (
    new File(['x'.repeat(size)], name, { type })
  )

  it('renders the label, the drop zone, the message and no list while there are no files', () => {
    const { root, input } = mountInputFile({ label: 'Documents', helperMessage: 'Any file' })

    const label = root.querySelector('.stub-fieldLabel') as HTMLElement
    const message = root.querySelector('.stub-fieldMessage') as HTMLElement

    expect(root.classList.contains('d1-inputFile')).toBe(true)
    expect(root.getAttribute('role')).toBe('group')
    expect(root.getAttribute('aria-labelledby')).toBe(label.id)
    expect(label.getAttribute('for')).toBe(input().id)
    expect(input().multiple).toBe(true)
    expect(input().getAttribute('aria-describedby')).toContain(message.id)
    expect(input().hasAttribute('required')).toBe(false)
    expect(root.querySelector('[role="list"]')).toBeNull()
  })

  it('appends selected files below the drop zone and updates the model before emitting add', async () => {
    const { props, emitted, root, names, select } = mountInputFile({ modelValue: [] })

    await select(file('first.txt'))
    await select(file('second.txt'), file('third.txt'))

    expect(names()).toEqual(['first.txt', 'second.txt', 'third.txt'])
    expect((props.modelValue as InputFileValue).map(item => item.name)).toEqual([
      'first.txt',
      'second.txt',
      'third.txt'
    ])
    expect(new Set((props.modelValue as InputFileValue).map(item => item.id)).size).toBe(3)
    expect(emitted.add).toHaveLength(2)

    const added = emitted.add?.[1]?.[0] as InputFileValue

    expect(added.map(item => item.name)).toEqual(['second.txt', 'third.txt'])
    expect(added[0]).toBe((props.modelValue as InputFileValue)[1])
    expect(root.querySelector('.d1-inputFile__dropzone')?.compareDocumentPosition(
      root.querySelector('.d1-inputFile__list') as Node
    )).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('shows upload status and progress changed directly on an item of the add event', async () => {
    const { emitted, items, select } = mountInputFile({ modelValue: [] })

    await select(file('report.txt'))

    const [item] = emitted.add?.[0]?.[0] as InputFileValue

    item!.loading = { value: 40, max: 100 }
    await nextTick()

    expect(items()[0]?.querySelector('.stub-progress')?.getAttribute('data-value')).toBe('40')
    expect(items()[0]?.getAttribute('aria-busy')).toBe('true')

    item!.loading = undefined
    item!.status = 'error'
    await nextTick()

    expect(items()[0]?.querySelector('[aria-label="Retry"]')).not.toBeNull()
  })

  it('follows a list replaced by the parent', async () => {
    const { props, names } = mountInputFile({ modelValue: [{ id: 1, name: 'old.txt' }] })

    props.modelValue = [{ id: 2, name: 'new.txt' }]
    await nextTick()

    expect(names()).toEqual(['new.txt'])
  })

  it('removes a file after confirmation and keeps the others', async () => {
    const { props, emitted, names, remove } = mountInputFile({
      modelValue: [{ id: 1, name: 'first.txt' }, { id: 2, name: 'second.txt' }]
    })

    await remove(0)

    expect(names()).toEqual(['second.txt'])
    expect(props.modelValue).toEqual([{ id: 2, name: 'second.txt' }])
    expect((emitted.delete?.[0]?.[0] as { id: number }).id).toBe(1)
  })

  it.each([
    ['the next file', 0, 'second.txt'],
    ['the previous file after removing the last one', 2, 'second.txt']
  ])('moves focus to %s after deletion', async (_, index, expected) => {
    const { items, remove } = mountInputFile({
      modelValue: [{ id: 1, name: 'first.txt' }, { id: 2, name: 'second.txt' }, { id: 3, name: 'third.txt' }]
    })

    await remove(index)

    expect(document.activeElement?.textContent).toContain(expected)
    expect(items()).toContain(document.activeElement)
  })

  it('moves focus to the file input after the only file is removed', async () => {
    const { input, remove } = mountInputFile({ modelValue: [{ id: 1, name: 'only.txt' }] })

    await remove(0)

    expect(document.activeElement).toBe(input())
  })

  it('removes a file at once when confirmation is turned off', async () => {
    const { items, click } = mountInputFile({
      confirmDelete: false,
      modelValue: [{ id: 1, name: 'first.txt' }]
    })

    await click(items()[0]?.querySelector('button[aria-label="Delete"]'))

    expect(items()).toHaveLength(0)
  })

  it('emits retry with the failed item', async () => {
    const { emitted, items, click } = mountInputFile({
      modelValue: [{ id: 7, name: 'broken.txt', status: 'error' }]
    })

    await click(items()[0]?.querySelector('button[aria-label="Retry"]'))

    expect((emitted.retry?.[0]?.[0] as { id: number }).id).toBe(7)
  })

  it('offers cropping only for images when crop is enabled, and saves the area in the value', async () => {
    const { props, emitted, items, click } = mountInputFile({
      crop: true,
      modelValue: [
        { id: 1, name: 'photo.png', type: 'image/png', value: 'https://example.com/photo.png' },
        { id: 2, name: 'notes.txt', type: 'text/plain' }
      ]
    })

    expect(items()[1]?.querySelector('[aria-label="Crop"]')).toBeNull()

    await click(items()[0]?.querySelector('[aria-label="Crop"]'))
    await click(items()[0]?.querySelector('.stub-imageCrop'))
    await click(items()[0]?.querySelector('.stub-dialog-ok'))

    expect((props.modelValue as InputFileValue)[0]?.crop).toEqual([10, 10, 10, 10])
    expect((emitted.crop?.[0]?.[0] as { id: number }).id).toBe(1)
  })

  it('replaces the file in single mode', async () => {
    const { input, names, select } = mountInputFile({ multiple: false })

    await select(file('first.txt'))
    await select(file('second.txt'))

    expect(input().multiple).toBe(false)
    expect(names()).toEqual(['second.txt'])
  })

  it('rejects files over maxlength and maxFileSize', async () => {
    const { emitted, names, select } = mountInputFile({ maxlength: 2, maxFileSize: 10 })

    await select(file('big.txt', 'text/plain', 20), file('a.txt'), file('b.txt'), file('c.txt'))

    expect(names()).toEqual(['a.txt', 'b.txt'])
    expect(emitted.reject?.map(([files]) => (files as File[]).map(item => item.name))).toEqual([
      ['c.txt'],
      ['big.txt']
    ])
  })

  it('keeps only accepted file types', async () => {
    const { input, names, select } = mountInputFile({ accept: '.png' })

    await select(file('photo.png', 'image/png'))

    expect(input().getAttribute('accept')).toBe('.png')
    expect(names()).toEqual(['photo.png'])
  })

  it.each(['disabled', 'readonly'] as const)('does not change the value when %s', async (state) => {
    const { emitted, input, items, names, select } = mountInputFile({
      [state]: true,
      confirmDelete: false,
      modelValue: [{ id: 1, name: 'kept.txt' }]
    })

    await select(file('new.txt'))

    expect(input().disabled).toBe(true)
    expect(names()).toEqual(['kept.txt'])
    expect(emitted.add).toBeUndefined()

    const button = items()[0]?.querySelector<HTMLButtonElement>('button[aria-label="Delete"]')

    expect(button ? button.disabled : true).toBe(true)
  })

  it('reports the required error only after the user empties the list', async () => {
    const { component, root, input, remove } = mountInputFile({
      required: true,
      label: 'Documents',
      modelValue: [{ id: 1, name: 'saved.txt' }]
    })

    expect(component.value?.checkValidity()).toBe(true)
    expect(input().getAttribute('aria-required')).toBe('true')
    expect(input().hasAttribute('aria-invalid')).toBe(false)

    await remove(0)

    expect(component.value?.checkValidity()).toBe(false)
    expect(input().getAttribute('aria-invalid')).toBe('true')
    expect(root.querySelector('.stub-fieldMessage')?.textContent).toBeTruthy()
  })

  it('shows a validation message passed by the parent', () => {
    const { root, input } = mountInputFile({ validationMessage: 'Upload failed' })

    expect(root.querySelector('.stub-fieldMessage')?.textContent).toBe('Upload failed')
    expect(input().getAttribute('aria-invalid')).toBe('true')
  })

  it('keeps the list mounted when the error message appears', async () => {
    const { props, root } = mountInputFile({ modelValue: [{ id: 1, name: 'saved.txt' }] })
    const list = root.querySelector('[role="list"]')

    props.validationMessage = 'Upload failed'
    await nextTick()

    expect(root.querySelector('[role="list"]')).toBe(list)
  })

  it('exposes value methods, clear and open', async () => {
    const { component, input, names, select } = mountInputFile()
    let opened = 0

    input().addEventListener('click', () => opened++)

    await select(file('a.txt'))
    component.value?.open()
    component.value?.toFocus()

    expect(component.value?.getValue()?.map(item => item.name)).toEqual(['a.txt'])
    expect(opened).toBe(1)
    expect(document.activeElement).toBe(input())

    component.value?.clear()
    await nextTick()

    expect(component.value?.getValue()).toEqual([])
    expect(names()).toEqual([])
  })

  it('clears to a new empty list each time, even after the previous one was changed in place', async () => {
    const { props, component, names } = mountInputFile({ modelValue: [] })

    component.value?.clear()
    await nextTick()
    ;(props.modelValue as InputFileValue).push({ id: 1, name: 'pushed.txt' })
    component.value?.clear()
    await nextTick()

    expect(props.modelValue).toEqual([])
    expect(names()).toEqual([])
  })

  it('does not let a native form send the last selection, unless a name is set on the input on purpose', () => {
    expect(mountInputFile({ name: 'attachments' }).input().hasAttribute('name')).toBe(false)

    const { input } = mountInputFile({
      name: 'attachments',
      dropzoneAttrs: { inputAttrs: { name: 'native' } }
    })

    expect(input().getAttribute('name')).toBe('native')
  })

  it('registers in a parent form under its name', async () => {
    const elements: FormElementItem[] = []
    const { select } = mountInputFile({ name: 'attachments' }, () => {
      provide(FORM_NAME_ELEMENT, {
        register: (element: FormElementItem) => elements.push(element),
        unregister: () => {},
        updateData: () => {},
        getValue: () => undefined
      } as never)
    })

    await select(file('a.txt'))

    expect(elements.map(element => element.name)).toEqual(['attachments'])
    expect((elements[0]?.getValue() as InputFileValue).map(item => item.name)).toEqual(['a.txt'])
  })

  it('shows the number of files, links it with the input and announces the limit in words about files', async () => {
    const InputFileWithCounter = createDesignComponent(
      InputFileDesign,
      'd1.inputFile',
      {
        modelValue: { type: Array as PropType<InputFileValue>, default: undefined },
        maxlength: { type: Number, default: undefined },
        multiple: { type: Boolean, default: true },
        counterShow: flag,
        confirmDelete: { type: Boolean, default: true }
      },
      [
        'input',
        'inputLite',
        'change',
        'changeLite',
        'focus',
        'blur',
        'update:value',
        'update:modelValue',
        'add',
        'reject',
        'delete'
      ],
      {
        fieldMessage: FieldMessageCounterComponent,
        inputFileDropzone: InputFileDropzoneComponent,
        inputFileItem: InputFileItemComponent
      },
      { main: { 'd1-inputFile': true } }
    )
    const { root, input, select, remove } = mountInputFile(
      { counterShow: true, maxlength: 2 },
      undefined,
      InputFileWithCounter
    )
    const counter = () => root.querySelector('[class*="fieldCounter"]') as HTMLElement

    expect(counter().textContent).toBe('0 / 2')
    expect(input().getAttribute('aria-describedby')).toContain(counter().id)

    await select(file('a.txt'))

    expect(counter().textContent).toBe('1 / 2')
    expect(root.textContent).toContain('Remaining 1 file')

    await select(file('b.txt'))

    expect(counter().textContent).toBe('2 / 2')
    expect(root.textContent).toContain('File limit reached')

    await remove(0)

    expect(counter().textContent).toBe('1 / 2')
  })
})
