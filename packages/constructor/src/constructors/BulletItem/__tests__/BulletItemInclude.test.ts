// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { BulletItemInclude } from '../BulletItemInclude'
import type { BulletItemPropsInclude } from '../basicTypes'
import type { SkeletonPropsInclude } from '../../Skeleton'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockBulletItem = defineComponent({
  name: 'MockBulletItem',
  props: {
    description: [String, Number],
    isSkeleton: Boolean,
    size: String
  },
  setup(props, { attrs }) {
    return () => h('li', {
      'class': attrs.class,
      'data-size': props.size ?? '',
      'data-skeleton': String(Boolean(props.isSkeleton))
    }, String(props.description ?? ''))
  }
})

describe('BulletItemInclude (isolated class)', () => {
  it('should accurately detect non-empty lists and generate canonical BEM class names', () => {
    expect(BulletItemInclude.is()).toBe(false)
    expect(BulletItemInclude.is({})).toBe(false)
    expect(BulletItemInclude.is({ list: [] })).toBe(false)

    const frozen = Object.freeze(['Alpha', 0] as const)
    expect(BulletItemInclude.is({ list: frozen })).toBe(true)

    const naming = new DesignName('d1.bullet')
    const include = new BulletItemInclude({ list: frozen }, naming)
    expect(include.is).toBe(true)
    expect(include.getName()).toBe('d1-bullet')
    expect(include.getItemClass()).toBe('d1-bulletItem')
    expect(include.getBulletItemClass()).toBe('d1-bullet__item')
    expect(include.getClasses()).toBe('d1-bulletItem d1-bullet__item')
    expect(frozen).toHaveLength(2)
  })

  it('should merge constructor defaults, shared attributes and render overrides for each list entry', () => {
    const list = Object.freeze([0, 'Второй пункт'] as const)
    const props = { list, itemAttrs: { class: 'shared', isSkeleton: false } }
    const defaults = reactive({ class: 'preset', title: 'First', isSkeleton: true })
    const include = new BulletItemInclude(
      props,
      new DesignName('d1.bullet'),
      new DesignComponents({ bulletItem: MockBulletItem }),
      () => defaults
    )

    const items = include.render(undefined, { class: 'override', title: undefined, description: 'Fallback' })
    expect(items.map(item => item.props?.description)).toEqual(list)
    for (const item of items) {
      expect(item.props).toMatchObject({
        class: 'd1-bullet__item preset shared override',
        title: 'First',
        isSkeleton: false
      })
    }

    defaults.title = 'Updated'
    expect(include.render()[0]?.props?.title).toBe('Updated')
    expect(include.render(undefined, { title: 'Explicit' })[0]?.props?.title).toBe('Explicit')
  })

  it('should render nothing for an absent component, empty list or hidden list', () => {
    const naming = new DesignName('d1.bullet')
    const components = new DesignComponents({ bulletItem: MockBulletItem })
    expect(new BulletItemInclude({ list: [0] }, naming).render()).toEqual([])
    expect(new BulletItemInclude({}, naming, components).render(undefined, undefined, () => true)).toEqual([])
    expect(new BulletItemInclude({ list: [0] }, naming, components).render(undefined, undefined, () => false)).toEqual([])
  })

  it('should render BulletItem list merging itemAttrs, isSkeleton, and numeric 0 without shared ref collisions', async () => {
    const state = reactive<BulletItemPropsInclude & SkeletonPropsInclude>({
      isSkeleton: false,
      itemAttrs: {
        size: 'lg',
        class: 'shared-item-class'
      } as Record<string, unknown>,
      list: ['Point One', 0, 'Пункт — Điểm 🚀']
    })

    const naming = new DesignName('d1.bullet')
    const components = new DesignComponents({ bulletItem: MockBulletItem })

    const Host = defineComponent({
      setup() {
        const include = new BulletItemInclude(state, naming, components)
        return () => h('ul', include.render())
      }
    })

    const container = document.createElement('div')
    const app = createApp(Host)
    app.mount(container)
    cleanups.push(() => app.unmount())

    const items = container.querySelectorAll('li.d1-bullet__item')
    expect(items).toHaveLength(3)
    expect(items[0]?.classList.contains('shared-item-class')).toBe(true)
    expect(items[0]?.getAttribute('data-size')).toBe('lg')
    expect(items[0]?.textContent).toBe('Point One')
    expect(items[1]?.textContent).toBe('0')
    expect(items[2]?.textContent).toBe('Пункт — Điểm 🚀')

    state.isSkeleton = true
    await nextTick()
    expect(items[0]?.getAttribute('data-skeleton')).toBe('true')
  })
})
