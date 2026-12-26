/** @vitest-environment node */
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { SelectValueDesign } from '../SelectValueDesign'
import type { SelectValueProps } from '../props'
import type { SelectValueClasses, SelectValueComponents, SelectValueExpose } from '../types'

const SsrChip = defineComponent({
  props: {
    label: { type: [String, Number], default: undefined },
    iconTrailing: { type: Object, default: undefined }
  },
  setup(props) {
    return () => h(
      'span',
      {
        'class': 'd1-chip',
        'data-trailing-aria': props.iconTrailing ? String(props.iconTrailing.ariaLabel ?? '') : ''
      },
      String(props.label ?? '')
    )
  }
})

describe('SelectValue (SSR)', () => {
  afterEach(() => {
    ServerStorage.reset()
  })

  it('runs in pure Node environment without DOM globals', () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')
  })

  it('renders valid SSR HTML for multiple selection chips with isolated ServerStorage', async () => {
    let activeStorage: Record<string, unknown> = {}
    ServerStorage.init(() => activeStorage)

    const SsrComponent = defineComponent({
      props: {
        multiple: { type: Boolean, default: true },
        iconCancel: { type: String, default: 'close' },
        value: {
          type: Array,
          default: () => [
            { label: 'One', value: '1', index: '1' },
            { label: 'Two', value: '2', index: '2' }
          ]
        }
      },
      setup(props, { expose }) {
        const design = new SelectValueDesign<
          SelectValueComponents,
          SelectValueExpose,
          SelectValueClasses,
          SelectValueProps
        >(
          'd1.selectValue',
          props as Readonly<SelectValueProps>,
          {
            classes: computed(() => ({
              main: { 'd1-selectValue': true },
              item: 'd1-selectValue__item',
              trailing: 'd1-selectValue__trailing'
            })),
            components: {
              chip: SsrChip as never
            }
          } as never
        )

        expose(design.expose())
        return design.render()
      }
    })

    TextInclude.initText({ cancel: 'Request A Cancel' })
    const requestAHtml = await renderToString(createSSRApp({ render: () => h(SsrComponent) }))

    expect(requestAHtml).toContain('d1-selectValue')
    expect(requestAHtml).toContain('d1-selectValue--multiple')
    expect(requestAHtml).toContain('data-trailing-aria="Request A Cancel"')
    expect(requestAHtml).toContain('One')
    expect(requestAHtml).toContain('Two')

    activeStorage = {}
    const requestBHtml = await renderToString(createSSRApp({ render: () => h(SsrComponent) }))
    expect(requestBHtml).toContain('data-trailing-aria="Cancel"')
  })

  it('renders valid SSR HTML for placeholder, single numeric 0, and string "false"', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const createSsrComponent = (propsData: SelectValueProps) => defineComponent({
      setup() {
        const design = new SelectValueDesign<
          SelectValueComponents,
          SelectValueExpose,
          SelectValueClasses,
          SelectValueProps
        >(
          'd1.selectValue',
          propsData,
          {
            classes: computed(() => ({
              main: { 'd1-selectValue': true },
              item: 'd1-selectValue__item',
              trailing: 'd1-selectValue__trailing'
            }))
          } as never
        )

        return design.render()
      }
    })

    const placeholderHtml = await renderToString(
      createSSRApp({ render: () => h(createSsrComponent({ placeholder: 'Select option' })) })
    )
    expect(placeholderHtml).toContain('d1-selectValue--placeholder')
    expect(placeholderHtml).toContain('Select option')

    const zeroHtml = await renderToString(
      createSSRApp({
        render: () => h(createSsrComponent({ value: [{ label: 0 as unknown as string, value: 0, index: '0', type: 'item' }] }))
      })
    )
    expect(zeroHtml).toContain('0')

    const falseStringHtml = await renderToString(
      createSSRApp({
        render: () => h(createSsrComponent({ value: [{ label: 'false', value: 'false', index: 'f', type: 'item' }] }))
      })
    )
    expect(falseStringHtml).toContain('false')
  })
})
