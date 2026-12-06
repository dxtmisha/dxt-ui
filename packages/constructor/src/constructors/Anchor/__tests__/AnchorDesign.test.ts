// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, type Slots } from 'vue'
import { writeClipboardData } from '@dxtmisha/functional'

import { AnchorDesign } from '../AnchorDesign'
import type { AnchorProps } from '../props'
import type { AnchorComponents } from '../types'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')
  return {
    ...actual,
    writeClipboardData: vi.fn().mockResolvedValue(undefined)
  }
})

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: { type: [String, Object], default: undefined },
    iconActive: { type: [String, Object], default: undefined },
    active: { type: Boolean, default: false }
  },
  setup(props) {
    return () => h('span', {
      'class': 'mock-icon',
      'data-icon': String(props.icon ?? ''),
      'data-active': String(props.active)
    })
  }
})

const cleanups: Array<() => void> = []

function mountAnchorDesign(
  initialProps: Partial<AnchorProps> = {},
  slots: Record<string, (...args: any[]) => any> = {},
  attrs: Record<string, unknown> = {},
  components?: AnchorComponents
) {
  const container = document.createElement('div')
  document.body.appendChild(container)

  const props = reactive<AnchorProps>({ ...initialProps })
  let exposed: { go?: () => void } = {}
  let designInstance!: AnchorDesign<any, any, any, any>

  const TestComponent = defineComponent({
    inheritAttrs: false,
    setup(_, { expose }) {
      const design = new AnchorDesign(
        'd1.anchor',
        props,
        components ? { components } : undefined
      )
      designInstance = design
      exposed = design.expose()
      expose(exposed)
      return design.render()
    }
  })

  const Root = defineComponent({
    setup() {
      return () => h(TestComponent, attrs, slots as Slots)
    }
  })

  const app = createApp(Root)
  app.mount(container)

  const unmount = () => {
    app.unmount()
    container.remove()
  }
  cleanups.push(unmount)

  return { container, props, exposed, design: designInstance, unmount }
}

describe('AnchorDesign', () => {
  afterEach(() => {
    cleanups.splice(0).reverse().forEach(cleanup => cleanup())
    document.body.innerHTML = ''
    vi.restoreAllMocks()
    vi.mocked(writeClipboardData).mockResolvedValue(undefined)
  })

  it('should render nothing when name is missing', () => {
    const { container } = mountAnchorDesign({ label: 'No name' })
    expect(container.querySelector('a')).toBeNull()
  })

  it('should render visible anchor with merged external attrs and expose go()', () => {
    const { container, exposed } = mountAnchorDesign(
      { name: 'overview', label: 'Overview' },
      {},
      { 'data-testid': 'anchor-link', 'class': 'custom-anchor' }
    )

    const link = container.querySelector('a')
    expect(typeof exposed.go).toBe('function')
    expect(link).not.toBeNull()
    expect(link?.getAttribute('href')).toBe('#overview')
    expect(link?.getAttribute('data-testid')).toBe('anchor-link')
    expect(link?.classList.contains('custom-anchor')).toBe(true)
    expect(link?.textContent).toContain('Overview')
  })

  it('should render hidden anchor with aria-hidden and merged attrs when hide is true', () => {
    const { container, design } = mountAnchorDesign(
      { name: 'hidden-sec', label: 'Hidden', hide: true },
      {},
      { 'data-testid': 'hidden-anchor' }
    )

    const link = container.querySelector('a')
    expect(link).not.toBeNull()
    expect(link?.getAttribute('name')).toBe('hidden-sec')
    expect(link?.getAttribute('aria-hidden')).toBe('true')
    expect(link?.getAttribute('data-testid')).toBe('hidden-anchor')
    expect(link?.textContent).toBe('')
    expect(design.renderChildren()).toEqual([])
  })

  it('should fallback to renderItem when isCopy is true without tooltip component and remain rendered after click', async () => {
    const { container, props } = mountAnchorDesign(
      {
        name: 'copy-no-tooltip',
        label: 'Copy without tooltip',
        isCopy: true,
        iconTag: 'tag',
        iconContentCopy: 'check'
      },
      {},
      {},
      { icon: MockIcon }
    )

    const link = container.querySelector('a')
    expect(link).not.toBeNull()
    expect(link?.getAttribute('role')).toBe('button')
    expect(link?.textContent).toContain('Copy without tooltip')

    link?.click()
    await Promise.resolve()
    await nextTick()

    props.label = 'Updated Copy'
    await nextTick()

    const linkAfterClick = container.querySelector('a')
    expect(linkAfterClick).not.toBeNull()
    expect(linkAfterClick?.getAttribute('role')).toBe('button')
    expect(linkAfterClick?.textContent).toContain('Updated Copy')
    expect(linkAfterClick?.querySelector('.mock-icon')?.getAttribute('data-active')).toBe('true')
  })

  it('should remove rendered icon cleanly when icon prop becomes undefined after initial mount', async () => {
    const { container, props } = mountAnchorDesign(
      { name: 'dynamic-icon', label: 'Dynamic', iconLink: 'link' },
      {},
      {},
      { icon: MockIcon }
    )

    expect(container.querySelector('.mock-icon')?.getAttribute('data-icon')).toBe('link')

    props.iconLink = undefined
    await nextTick()

    expect(container.querySelector('.mock-icon')).toBeNull()

    props.iconLink = 'link-2'
    await nextTick()

    expect(container.querySelector('.mock-icon')?.getAttribute('data-icon')).toBe('link-2')
  })

  it('should reactively transition between hidden, navigation, and copy modes', async () => {
    const { container, props } = mountAnchorDesign({
      name: 'mode-switch',
      label: 'Mode Switch',
      hide: true
    })

    expect(container.querySelector('a')?.getAttribute('aria-hidden')).toBe('true')

    props.hide = false
    await nextTick()
    expect(container.querySelector('a')?.getAttribute('href')).toBe('#mode-switch')
    expect(container.querySelector('a')?.getAttribute('aria-current')).toBe('page')

    props.isCopy = true
    await nextTick()
    expect(container.querySelector('a')?.getAttribute('href')).toBeNull()
    expect(container.querySelector('a')?.getAttribute('role')).toBe('button')
  })
})
