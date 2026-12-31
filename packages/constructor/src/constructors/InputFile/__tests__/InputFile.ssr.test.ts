/** @vitest-environment node */
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { InputFileDesign } from '../InputFileDesign'
import type { InputFileProps } from '../props'

const Label = defineComponent({
  props: { label: { type: String, default: undefined }, for: { type: String, default: undefined } },
  setup: props => () => h('label', { for: props.for }, props.label)
})

const Dropzone = defineComponent({
  props: { dropzoneAttrs: { type: Object, default: undefined } },
  setup: props => () => h('div', { class: 'stub-dropzone' }, [
    h('input', { type: 'file', ...props.dropzoneAttrs?.inputAttrs })
  ])
})

const Item = defineComponent({
  props: { value: { type: Object, default: undefined } },
  setup: props => () => h('div', props.value?.name)
})

describe('InputFile (SSR)', () => {
  beforeEach(() => {
    ServerStorage.reset()
    const request: Record<string, unknown> = {}
    ServerStorage.init(() => request)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  const render = (props: InputFileProps) => renderToString(createSSRApp(defineComponent({
    setup: () => new InputFileDesign(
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
    ).render()
  })))

  it('renders the drop zone and saved files on the server without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await render({
      label: 'Documents',
      required: true,
      modelValue: [{ id: 1, name: 'contract.pdf' }, { id: 2, name: 'photo.png' }]
    })
    const id = /<input[^>]* id="([^"]+)"/.exec(html)?.[1]

    expect(id).toBeTruthy()
    expect(html).toMatch(new RegExp(`<label for="${id}"[^>]*>Documents</label>`))
    expect(html).toContain('aria-required="true"')
    expect(html).not.toContain('aria-invalid')
    expect(html).toContain('role="list"')
    expect(html).toContain('contract.pdf')
    expect(html).toContain('photo.png')
  })

  it('renders no list and no error for an empty required field', async () => {
    const html = await render({ required: true })

    expect(html).toContain('type="file"')
    expect(html).not.toContain('role="list"')
    expect(html).not.toContain('aria-invalid')
  })

  it('produces the same markup for equal requests', async () => {
    const first = await render({ modelValue: [{ id: 1, name: 'a' }] })

    // The next request starts with its own empty storage
    ServerStorage.reset()
    const request: Record<string, unknown> = {}
    ServerStorage.init(() => request)

    const second = await render({ modelValue: [{ id: 1, name: 'a' }] })

    expect(first).toBe(second)
  })
})
