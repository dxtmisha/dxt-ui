// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { CellDesign } from '../../Cell/CellDesign'
import { defaultsCell, type CellProps, type CellPropsBasic } from '../../Cell/props'
import type { CellClasses, CellComponents, CellExpose } from '../../Cell/types'

import { SurfaceDesign } from '../SurfaceDesign'
import { defaultsSurface, type SurfaceProps, type SurfacePropsBasic } from '../props'
import type { SurfaceClasses, SurfaceComponents, SurfaceExpose, SurfaceSlots } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

const SsrCellComponent = defineComponent({
  name: 'SsrCellComponent',
  props: {
    label: [String, Number],
    labelId: String,
    description: [String, Number],
    descriptionId: String,
    caption: [String, Number],
    captionDecorative: Boolean,
    divider: { type: Boolean, default: defaultsCell.divider },
    tag: String
  },
  setup(props) {
    const classes = computed<ConstrClasses>(() => ({
      main: { 'd1-cell': true }
    }))
    const design = new CellDesign<CellComponents, CellExpose, CellClasses, CellPropsBasic>(
      'd1.cell',
      props as Readonly<CellProps>,
      { classes }
    )
    return design.render()
  }
})

function createSsrSurfaceApp(props: SurfaceProps, slots?: SurfaceSlots) {
  const SsrSurface = defineComponent({
    setup() {
      const mergedProps: SurfaceProps = { ...defaultsSurface, ...props }
      const classes = computed<ConstrClasses>(() => ({ main: { 'd1-surface': true } }))
      const design = new SurfaceDesign<SurfaceComponents, SurfaceExpose, SurfaceClasses, SurfacePropsBasic>(
        'd1.surface',
        mergedProps,
        {
          classes,
          components: { cell: SsrCellComponent }
        }
      )
      return design.render()
    }
  })

  return createSSRApp({
    render: () => h(SsrSurface, null, slots as Record<string, () => unknown>)
  })
}

describe('Surface (SSR)', () => {
  it('should render panel container, Cell header, ARIA links, and slots in Node SSR', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSsrSurfaceApp(
      {
        tag: 'section',
        label: 'SSR Surface Title',
        labelId: 'ssr-surface-lbl',
        caption: 'SSR Caption',
        description: 'SSR Surface Description',
        descriptionId: 'ssr-surface-desc'
      },
      {
        trailing: () => [h('span', { class: 'ssr-trailing' }, 'Action')],
        default: () => [h('div', { class: 'ssr-content' }, 'SSR Panel Body')]
      }
    ))

    expect(html).toContain('<section')
    expect(html).toContain('d1-surface__head')
    expect(html).toContain('id="ssr-surface-lbl"')
    expect(html).toContain('SSR Surface Title')
    expect(html).toContain('SSR Caption')
    expect(html).toContain('id="ssr-surface-desc"')
    expect(html).toContain('SSR Surface Description')
    expect(html).toContain('ssr-trailing')
    expect(html).toContain('SSR Panel Body')
  })

  it('should render minimal surface without Cell when only default slot is provided in SSR', async () => {
    const html = await renderToString(createSsrSurfaceApp(
      {},
      {
        default: () => [h('p', 'Plain SSR Surface')]
      }
    ))

    expect(html).toContain('<div class="d1-surface"')
    expect(html).not.toContain('d1-cell')
    expect(html).not.toContain('aria-labelledby')
    expect(html).toContain('<p>Plain SSR Surface</p>')
  })
})
