/** @vitest-environment node */
import './testWarnings'
import { describe, it, expect, beforeEach } from 'vitest'
import { computed, createSSRApp, defineComponent, effectScope, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { InputFileItem } from '../InputFileItem'
import { InputFileItemDesign } from '../InputFileItemDesign'
import type { InputFileItemProps } from '../props'
import type {
  InputFileItemClasses,
  InputFileItemComponents,
  InputFileItemExpose
} from '../types'

const SsrButton = defineComponent({
  props: { title: { type: String, default: undefined } },
  setup(props) {
    return () => h('button', { 'type': 'button', 'aria-label': props.title }, props.title)
  }
})

const SsrDialog = defineComponent({
  setup(_props, { slots }) {
    return () => h('div', { class: 'd1-dialog' }, slots.control?.({ binds: {} }))
  }
})

const SsrIcon = defineComponent({
  setup() {
    return () => h('span', { 'class': 'd1-icon', 'aria-hidden': 'true' })
  }
})

const SsrImage = defineComponent({
  props: { alt: { type: String, default: undefined } },
  setup(props) {
    return () => h('img', { class: 'd1-image', alt: props.alt })
  }
})

const SsrImageCrop = defineComponent({
  setup() {
    return () => h('div', { class: 'd1-imageCrop' })
  }
})

const SsrProgress = defineComponent({
  setup() {
    return () => h('div', { class: 'd1-progress' })
  }
})

describe('InputFileItem (SSR)', () => {
  beforeEach(() => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)
  })

  it('executes in Node runtime without browser globals', () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const scope = effectScope()
    let instance!: InputFileItem

    scope.run(() => {
      instance = new InputFileItem(
        {
          appearance: 'list',
          status: 'idle',
          value: { name: 'ssr.pdf', size: 2048 }
        },
        { value: undefined } as never,
        new DesignName('d1.inputFileItem')
      )
    })

    expect(instance.expose.getStatus()).toBe('idle')
    expect(instance.aria).toEqual({ 'aria-busy': 'false' })
    scope.stop()
  })

  it.each([
    {
      name: 'list uploading with skeleton',
      props: {
        appearance: 'list',
        status: 'uploading',
        loading: false,
        isSkeleton: true,
        value: { name: 'archive.zip', size: 1048576 }
      },
      expected: ['d1-inputFileItem', 'd1-skeleton__background', 'aria-busy="true"', 'archive.zip', 'd1-progress'],
      unexpected: ['aria-disabled="true"']
    },
    {
      name: 'compact uploaded',
      props: {
        appearance: 'compact',
        status: 'uploaded',
        iconSuccess: 'check_circle',
        value: { name: 'photo.png', size: 512000 }
      },
      expected: ['d1-inputFileItem', 'photo.png', 'd1-icon', 'aria-busy="false"'],
      unexpected: ['d1-progress']
    },
    {
      name: 'tile error readonly disabled',
      props: {
        appearance: 'tile',
        status: 'error',
        readonly: true,
        disabled: true,
        value: { name: 'failed.jpg', size: 4096, thumbnail: 'https://example.com/failed.jpg' }
      },
      expected: ['d1-inputFileItem', 'aria-disabled="true"', 'd1-image'],
      unexpected: ['d1-inputFileItem__actions']
    }
  ])('renders valid SSR HTML for $name', async ({ props, expected, unexpected }) => {
    const SsrComponent = defineComponent({
      setup(_componentProps, { expose }) {
        const design = new InputFileItemDesign<
          InputFileItemComponents,
          InputFileItemExpose,
          InputFileItemClasses,
          InputFileItemProps
        >(
          'd1.inputFileItem',
          props as Readonly<InputFileItemProps>,
          {
            classes: computed(() => ({
              main: { 'd1-inputFileItem': true },
              thumbnail: 'd1-inputFileItem__thumbnail',
              body: 'd1-inputFileItem__body',
              label: 'd1-inputFileItem__label',
              caption: 'd1-inputFileItem__caption',
              progress: 'd1-inputFileItem__progress',
              actions: 'd1-inputFileItem__actions',
              buttonCrop: 'd1-inputFileItem__buttonCrop',
              buttonDelete: 'd1-inputFileItem__buttonDelete',
              buttonRetry: 'd1-inputFileItem__buttonRetry'
            })),
            components: {
              button: SsrButton as never,
              dialog: SsrDialog as never,
              icon: SsrIcon as never,
              image: SsrImage as never,
              imageCrop: SsrImageCrop as never,
              progress: SsrProgress as never
            }
          }
        )

        expose(design.expose())
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp({ render: () => h(SsrComponent) }))

    for (const token of expected) {
      expect(html).toContain(token)
    }

    for (const token of unexpected) {
      expect(html).not.toContain(token)
    }
  })
})
