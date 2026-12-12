// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CellInclude } from '../../Cell'
import { Surface, type SurfaceConstructors } from '../Surface'
import type { SurfaceProps } from '../props'
import type { SurfaceSlots } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

function createSurface(
  props: SurfaceProps = {},
  constructors?: Partial<SurfaceConstructors>,
  slots?: SurfaceSlots
): Surface {
  let instance!: Surface

  const Host = defineComponent({
    setup() {
      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.surface')
      instance = new Surface(props, element, naming, undefined, slots, undefined, constructors)
      return () => h('div')
    }
  })

  const container = document.createElement('div')
  const app = createApp(Host)
  app.mount(container)
  cleanups.push(() => app.unmount())

  return instance
}

describe('Surface (isolated class)', () => {
  describe('Root tag resolution', () => {
    it('defaults to div and honors a custom tag', () => {
      const props = reactive<SurfaceProps>({})
      const instance = createSurface(props)

      expect(instance.tag).toBe('div')

      props.tag = 'section'
      expect(instance.tag).toBe('section')

      props.tag = ''
      expect(instance.tag).toBe('div')
    })
  })

  describe('Lazy CellInclude instantiation', () => {
    it('keeps cell unallocated without head content and creates it on demand', () => {
      const instance = createSurface({})

      expect(instance.hasInstance('cell')).toBe(false)
      expect(instance.callInstance('cell', item => item)).toBeUndefined()
      expect(instance.hasInstance('cell')).toBe(false)

      const withLabel = createSurface({ label: 'Title' })
      expect(withLabel.hasInstance('cell')).toBe(false)
      expect(withLabel.callInstance('cell', item => item)).toBeDefined()
      expect(withLabel.hasInstance('cell')).toBe(true)
    })

    it('activates cell for cellAttrs and iconTrailing but not without head content', () => {
      const withoutHead = createSurface({})
      expect(withoutHead.callInstance('cell', item => item)).toBeUndefined()

      const withCellAttrs = createSurface({ cellAttrs: { dynamic: true } })
      expect(withCellAttrs.callInstance('cell', item => item)).toBeDefined()

      const withIconTrailing = createSurface({ iconTrailing: 'chevron_right' })
      expect(withIconTrailing.callInstance('cell', item => item)).toBeDefined()
    })

    it('ignores undefined head slot keys and the default content slot for head activation', () => {
      const defaultOnly = createSurface({}, undefined, {
        default: () => [h('p', 'content')]
      })
      expect(defaultOnly.hasInstance('cell')).toBe(false)
      expect(defaultOnly.callInstance('cell', item => item)).toBeUndefined()

      const labelSlot = createSurface({}, undefined, {
        label: () => [h('strong', 'Label')]
      })
      expect(labelSlot.callInstance('cell', item => item)).toBeDefined()
    })
  })

  describe('Dependency injection', () => {
    it('supports DI override for CellInclude', () => {
      class CustomCell extends CellInclude {
        override readonly render = (): ReturnType<CellInclude['render']> => [
          h('div', { class: 'custom-cell' })
        ]
      }

      const instance = createSurface({ label: 'Title' }, { cell: CustomCell })
      const rendered = instance.callInstance('cell', item => item.render(), [])

      expect(rendered).toHaveLength(1)
      expect(rendered?.[0]?.props?.class).toBe('custom-cell')
    })
  })
})
