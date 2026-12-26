/** @vitest-environment node */
import './testWarnings'
import { describe, it, expect } from 'vitest'
import { computed, createSSRApp, defineComponent, h, type PropType } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { InputFileDropzoneDesign } from '../InputFileDropzoneDesign'
import type { InputFileDropzoneProps } from '../props'
import type {
  InputFileDropzoneClasses,
  InputFileDropzoneComponents,
  InputFileDropzoneExpose
} from '../types'

const SsrDropzone = defineComponent({
  props: {
    accept: { type: String, default: undefined },
    disabled: { type: Boolean, default: false },
    inputAttrs: { type: Object as PropType<Record<string, unknown>>, default: undefined }
  },
  setup(props) {
    return () => h('div', { 'class': 'd1-dropzone', 'data-accept': props.accept }, [
      h('input', { type: 'file', ...props.inputAttrs })
    ])
  }
})

const SsrLabel = defineComponent({
  props: {
    label: { type: [String, Number], default: undefined },
    labelId: { type: String, default: undefined },
    for: { type: String, default: undefined }
  },
  setup(props) {
    return () => h('label', { class: 'd1-fieldLabel', id: props.labelId, for: props.for }, props.label)
  }
})

const SsrMessage = defineComponent({
  props: {
    helperMessage: { type: String, default: undefined },
    validationMessage: { type: String, default: undefined },
    helperId: { type: String, default: undefined },
    validationId: { type: String, default: undefined }
  },
  setup(props) {
    return () => h(
      'div',
      {
        class: 'd1-fieldMessage',
        id: props.validationId || props.helperId
      },
      props.validationMessage || props.helperMessage
    )
  }
})

const createSsrComponent = (initialProps: InputFileDropzoneProps) => defineComponent({
  setup(_, { expose }) {
    const design = new InputFileDropzoneDesign<
      InputFileDropzoneComponents,
      InputFileDropzoneExpose,
      InputFileDropzoneClasses,
      InputFileDropzoneProps
    >(
      'd1.inputFileDropzone',
      initialProps,
      {
        classes: computed(() => ({
          main: { 'd1-inputFileDropzone': true },
          body: 'd1-inputFileDropzone__body',
          dropzone: 'd1-inputFileDropzone__dropzone'
        })),
        components: {
          dropzone: SsrDropzone as never,
          fieldLabel: SsrLabel as never,
          fieldMessage: SsrMessage as never
        }
      }
    )

    expose(design.expose())
    return design.render()
  }
})

describe('InputFileDropzone (SSR)', () => {
  it('should run in a Node environment without browser globals and isolate ServerStorage requests', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const storage1: Record<string, unknown> = {}
    const storage2: Record<string, unknown> = {}

    ServerStorage.init(() => storage1)
    const html1 = await renderToString(createSSRApp({
      render: () => h(createSsrComponent({
        accept: 'image/*',
        label: 'Drop files',
        helperMessage: 'PNG or JPG',
        validationMessage: 'Required'
      }))
    }))

    ServerStorage.init(() => storage2)
    const html2 = await renderToString(createSSRApp({
      render: () => h(createSsrComponent({
        accept: '.pdf'
      }))
    }))

    expect(html1).toContain('d1-inputFileDropzone')
    expect(html1).toContain('role="group"')
    expect(html1).toContain('aria-labelledby="')
    expect(html1).toContain('aria-describedby="')
    expect(html1).toContain('aria-invalid="true"')
    expect(html1).toContain('for="')
    expect(html1).toContain('Drop files')
    expect(html1).toContain('Required')
    expect(html1).toContain('data-accept="image/*"')

    expect(html2).toContain('role="group"')
    expect(html2).not.toContain('aria-labelledby="')
    expect(html2).not.toContain('aria-describedby="')
    expect(html2).not.toContain('aria-invalid="true"')
    expect(html2).toContain('data-accept=".pdf"')
  })
})
