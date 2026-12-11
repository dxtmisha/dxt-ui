/** @vitest-environment node */
import { describe, it, expect } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'

import { InputCodeItemDesign } from '../InputCodeItemDesign'
import type { InputCodeItemProps } from '../props'
import type { InputCodeItemClasses, InputCodeItemComponents, InputCodeItemExpose } from '../types'

describe('InputCodeItem (SSR)', () => {
  it('isolates simultaneous renders and escapes accessible labels and names', async () => {
    const renderCell = (props: InputCodeItemProps) => renderToString(createSSRApp({
      setup() {
        const design = new InputCodeItemDesign('d1.inputCodeItem', props)
        design.expose().focusInput()
        return design.render()
      }
    }))
    const [disabled, active] = await Promise.all([
      renderCell({ index: 0, disabled: true, error: true, name: 'pin"', textSymbol: '<digit [index]>' }),
      renderCell({ index: 'end', name: 'otp', textSymbol: 'Code [index]', placeholder: '*' })
    ])
    expect(disabled).toContain('aria-label="&lt;digit 1&gt;"')
    expect(disabled).toContain('name="pin&quot;__0"')
    expect(disabled).toContain('aria-disabled="true"')
    expect(disabled).toContain('aria-invalid="true"')
    expect(active).toContain('aria-label="Code end"')
    expect(active).toContain('placeholder="*"')
    expect(active).not.toContain('disabled')
    expect(active).not.toContain('aria-invalid')
    expect(active).not.toContain('onCompositionend')
  })

  it('should render valid SSR HTML including hide sub-element and skeleton class without browser globals', async () => {
    const SsrComponent = defineComponent({
      props: {
        index: { type: Number, default: 0 },
        hide: { type: Boolean, default: true },
        isSkeleton: { type: Boolean, default: true },
        tabindex: { type: Number, default: 0 },
        textSymbol: { type: String, default: 'Code digit [index]' }
      },
      setup(props, { expose }) {
        const design = new InputCodeItemDesign<
          InputCodeItemComponents,
          InputCodeItemExpose,
          InputCodeItemClasses,
          InputCodeItemProps
        >(
          'd1.inputCodeItem',
          props as Readonly<InputCodeItemProps>,
          {
            classes: computed(() => ({ main: { 'd1-inputCodeItem': true } }))
          }
        )

        expose(design.expose())
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp({ render: () => h(SsrComponent) }))

    expect(html).toContain('d1-inputCodeItem')
    expect(html).toContain('d1-skeleton__background')
    expect(html).toContain('aria-label="Code digit 1"')
    expect(html).toContain('tabindex="0"')
    expect(html).toContain('class="d1-inputCodeItem__sub"')
  })
})
