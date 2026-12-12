// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses, ConstrStyles } from '@dxtmisha/functional'

import { SurfaceDesign } from '../SurfaceDesign'
import type { SurfaceProps, SurfacePropsBasic } from '../props'
import type { SurfaceClasses, SurfaceComponents, SurfaceExpose, SurfaceSlots } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockCell = defineComponent({
  name: 'MockCell',
  props: { label: [String, Number], dynamic: Boolean },
  setup(props, { attrs, slots }) {
    return () => h(
      'div',
      { 'class': ['d1-cell', attrs.class], 'data-dynamic': String(Boolean(props.dynamic)) },
      [
        slots.default ? slots.default() : h('span', { class: 'cell-label' }, String(props.label ?? ''))
      ]
    )
  }
})

function mountSurfaceDesign(
  initialProps: SurfaceProps = {},
  slots: SurfaceSlots = {},
  extraAttrs: Record<string, unknown> = {}
) {
  const state = reactive<SurfaceProps>({ ...initialProps })
  let exposed: (SurfaceExpose & { elementHtml?: unknown }) | undefined

  const Host = defineComponent({
    setup() {
      const classes = computed<ConstrClasses>(() => ({ main: { 'd1-surface': true } }))
      const styles = computed<ConstrStyles>(() => ({ '--surface-gap': '8px' }))
      const design = new SurfaceDesign<SurfaceComponents, SurfaceExpose, SurfaceClasses, SurfacePropsBasic>(
        'd1.surface',
        state,
        { classes, styles, components: { cell: MockCell } }
      )
      exposed = design.expose() as SurfaceExpose & { elementHtml?: unknown }
      return design.render()
    }
  })

  const container = document.createElement('div')
  const app = createApp({
    render: () => h(Host, extraAttrs, slots as Record<string, () => unknown>)
  })
  app.mount(container)
  cleanups.push(() => app.unmount())

  return { container, state, getExposed: () => exposed! }
}

describe('SurfaceDesign (isolated class)', () => {
  it('renders root tag, merged attrs, elementHtml ref, head Cell and body default slot', async () => {
    const { container, getExposed } = mountSurfaceDesign(
      { tag: 'section', label: 'Panel Title' },
      { default: () => [h('p', { class: 'body-content' }, 'Body')] },
      { 'class': 'external-surface', 'style': { width: '320px' }, 'data-testid': 'surface' }
    )

    const root = container.querySelector('[data-testid="surface"]') as HTMLElement
    expect(root.tagName).toBe('SECTION')
    expect(root.classList.contains('d1-surface')).toBe(true)
    expect(root.classList.contains('external-surface')).toBe(true)
    expect(root.style.width).toBe('320px')
    expect(root.style.getPropertyValue('--surface-gap')).toBe('8px')

    const elementRef = getExposed().elementHtml as { value?: HTMLElement } | undefined
    expect(elementRef?.value).toBe(root)

    const head = root.querySelector('.d1-surface__head.d1-cell') as HTMLElement
    expect(head).toBeTruthy()
    expect(head.querySelector('.cell-label')?.textContent).toBe('Panel Title')

    const body = root.querySelector('.d1-surface__body') as HTMLElement
    expect(body).toBeTruthy()
    expect(body.querySelector('.body-content')?.textContent).toBe('Body')
    expect(head.contains(body)).toBe(false)
  })

  it('renders an empty container without head or body when nothing is provided', () => {
    const { container } = mountSurfaceDesign({})

    const root = container.querySelector('.d1-surface') as HTMLElement
    expect(root).toBeTruthy()
    expect(root.querySelector('.d1-cell')).toBeNull()
    expect(root.querySelector('.d1-surface__body')).toBeNull()
    expect(root.children.length).toBe(0)
  })

  it('renders body without head for default-only content and forwards head slots', async () => {
    const { container } = mountSurfaceDesign(
      {},
      {
        label: () => [h('strong', 'Slot Label')],
        default: () => [h('p', 'Only Body')]
      }
    )

    const root = container.querySelector('.d1-surface') as HTMLElement
    expect(root.querySelector('.d1-surface__body p')?.textContent).toBe('Only Body')
    expect(root.querySelector('.d1-surface__head strong')?.textContent).toBe('Slot Label')
  })

  it('reacts to head prop changes and cellAttrs forwarding', async () => {
    const { container, state } = mountSurfaceDesign({ label: 'Initial' })

    const root = container.querySelector('.d1-surface') as HTMLElement
    expect(root.querySelector('.cell-label')?.textContent).toBe('Initial')

    state.label = 'Updated'
    state.cellAttrs = { dynamic: true }
    await nextTick()

    const head = root.querySelector('.d1-surface__head.d1-cell') as HTMLElement
    expect(head.querySelector('.cell-label')?.textContent).toBe('Updated')
    expect(head.getAttribute('data-dynamic')).toBe('true')
  })

  it('hides the head when head props are cleared even though a default body slot exists', async () => {
    const { container, state } = mountSurfaceDesign(
      { label: 'Head' },
      { default: () => [h('p', { class: 'body-content' }, 'Body')] }
    )

    const root = container.querySelector('.d1-surface') as HTMLElement
    expect(root.querySelector('.d1-surface__head')).toBeTruthy()

    state.label = undefined
    await nextTick()

    expect(root.querySelector('.d1-surface__head')).toBeNull()
    expect(root.querySelector('.d1-surface__body .body-content')?.textContent).toBe('Body')
  })
})
