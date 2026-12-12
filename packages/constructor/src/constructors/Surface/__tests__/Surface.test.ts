// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, effectScope, h, nextTick, reactive, ref } from 'vue'
import { type ConstrClasses, DesignName } from '@dxtmisha/functional'

import { CellDesign } from '../../Cell/CellDesign'
import { defaultsCell, type CellProps, type CellPropsBasic } from '../../Cell/props'
import type { CellClasses, CellComponents, CellExpose } from '../../Cell/types'

import { Surface } from '../Surface'
import { SurfaceDesign } from '../SurfaceDesign'
import { defaultsSurface, type SurfaceProps, type SurfacePropsBasic } from '../props'
import type { SurfaceClasses, SurfaceComponents, SurfaceExpose, SurfaceSlots } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: { icon: [String, Object], turn: Boolean },
  setup(props, { attrs }) {
    return () => h('span', {
      'class': ['mock-icon', attrs.class],
      'data-icon': typeof props.icon === 'string' ? props.icon : 'obj',
      'data-turn': String(Boolean(props.turn))
    })
  }
})

const RealCellComponent = defineComponent({
  name: 'RealCellComponent',
  props: {
    label: [String, Number],
    labelId: String,
    description: [String, Number],
    descriptionId: String,
    caption: [String, Number],
    captionDecorative: Boolean,
    icon: [String, Object],
    iconTrailing: [String, Object],
    iconTurn: Boolean,
    iconHide: Boolean,
    iconDir: Boolean,
    iconPalette: Boolean,
    iconAttrs: Object,
    selected: Boolean,
    divider: { type: Boolean, default: defaultsCell.divider },
    dynamic: Boolean,
    tag: String
  },
  setup(props) {
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-cell': true,
        'd1-cell--dynamic': Boolean(props.dynamic)
      }
    }))
    const design = new CellDesign<CellComponents, CellExpose, CellClasses, CellPropsBasic>(
      'd1.cell',
      props as Readonly<CellProps>,
      {
        classes,
        components: { icon: MockIcon }
      }
    )
    return design.render()
  }
})

describe('Surface (integrated component)', () => {
  it('should integrate SurfaceDesign, Surface, SurfaceHead + real CellDesign, ARIA links, and default slot', async () => {
    const state = reactive<SurfaceProps>({
      ...defaultsSurface,
      tag: 'section',
      label: 'Account Settings',
      caption: 'Required',
      description: 'Manage your profile and security preferences.',
      icon: 'settings',
      iconTrailing: 'chevron_right'
    })

    const InnerSurface = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-surface': true } }))
        const design = new SurfaceDesign<SurfaceComponents, SurfaceExpose, SurfaceClasses, SurfacePropsBasic>(
          'd1.surface',
          state,
          {
            classes,
            components: {
              cell: RealCellComponent
            }
          }
        )
        return design.render()
      }
    })

    const root = document.createElement('div')
    document.body.appendChild(root)

    const app = createApp({
      render: () => h(InnerSurface, null, {
        default: () => [h('div', { class: 'surface-body-content' }, 'Panel Body Content')]
      })
    })

    app.mount(root)
    cleanups.push(() => {
      app.unmount()
      root.remove()
    })

    await nextTick()

    const surfaceEl = root.querySelector('section.d1-surface')
    expect(surfaceEl).toBeTruthy()

    const cellEl = surfaceEl?.querySelector('.d1-surface__head.d1-cell')
    expect(cellEl).toBeTruthy()

    const labelEl = cellEl?.querySelector('.d1-cell__label')
    const descriptionEl = cellEl?.querySelector('.d1-cell__description')
    const captionEl = cellEl?.querySelector('.d1-cell__caption')
    expect(labelEl?.textContent).toBe('Account Settings')
    expect(descriptionEl?.textContent).toBe('Manage your profile and security preferences.')
    expect(captionEl?.textContent).toBe('Required')

    const icons = cellEl?.querySelectorAll('.mock-icon')
    expect(icons?.length).toBe(2)

    const bodyContent = surfaceEl?.querySelector('.surface-body-content')
    expect(bodyContent?.textContent).toBe('Panel Body Content')
    expect(cellEl?.contains(bodyContent!)).toBe(false)

    state.label = 'Updated Settings'
    await nextTick()
    expect(cellEl?.querySelector('.d1-cell__label')?.textContent).toBe('Updated Settings')
  })

  it('should map label slot to Cell default slot and forward all Cell slots with sub-classes', async () => {
    const state = reactive<SurfaceProps>({
      ...defaultsSurface,
      cellAttrs: {
        dynamic: true
      }
    })

    const InnerSurface = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-surface': true } }))
        const design = new SurfaceDesign<SurfaceComponents, SurfaceExpose, SurfaceClasses, SurfacePropsBasic>(
          'd1.surface',
          state,
          {
            classes,
            components: {
              cell: RealCellComponent
            }
          }
        )
        return design.render()
      }
    })

    const root = document.createElement('div')
    document.body.appendChild(root)

    const slots: SurfaceSlots = {
      label: () => [h('strong', 'Slot Label')],
      caption: props => [h('span', { 'data-sub': props?.caption }, 'Slot Caption')],
      description: props => [h('span', { 'data-sub': props?.description }, 'Slot Description')],
      trailing: props => [h('span', { 'data-sub': props?.trailing }, 'Slot Trailing')],
      body: props => [h('div', { 'data-sub': props?.label }, 'Slot Cell Body')],
      default: () => [h('p', { class: 'surface-main-default' }, 'Main Surface Content')]
    }

    const app = createApp({
      render: () => h(InnerSurface, null, slots as Record<string, () => unknown>)
    })

    app.mount(root)
    cleanups.push(() => {
      app.unmount()
      root.remove()
    })

    await nextTick()

    const surfaceEl = root.querySelector('.d1-surface')
    const cellEl = surfaceEl?.querySelector('.d1-cell.d1-cell--dynamic')
    expect(cellEl).toBeTruthy()

    expect(cellEl?.querySelector('.d1-cell__label strong')?.textContent).toBe('Slot Label')
    expect(cellEl?.querySelector('.d1-cell__caption span')?.textContent).toBe('Slot Caption')
    expect(cellEl?.querySelector('.d1-cell__description span')?.textContent).toBe('Slot Description')
    expect(cellEl?.querySelector('.d1-cell__contextTrailing span')?.textContent).toBe('Slot Trailing')
    expect(cellEl?.querySelector('.d1-cell__contextTrailing span')?.getAttribute('data-sub')).toBe('d1-cell__trailing')
    expect(cellEl?.querySelector('.d1-cell__body div')?.textContent).toBe('Slot Cell Body')
    expect(cellEl?.querySelector('.d1-cell__body div')?.getAttribute('data-sub')).toBe('d1-cell__label')

    expect(surfaceEl?.querySelector('.surface-main-default')?.textContent).toBe('Main Surface Content')
  })

  it('should render minimal panel without Cell when no head props or slots are provided', async () => {
    const state = reactive<SurfaceProps>({ ...defaultsSurface })

    const InnerSurface = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-surface': true } }))
        const design = new SurfaceDesign<SurfaceComponents, SurfaceExpose, SurfaceClasses, SurfacePropsBasic>(
          'd1.surface',
          state,
          {
            classes,
            components: {
              cell: RealCellComponent
            }
          }
        )
        return design.render()
      }
    })

    const root = document.createElement('div')
    document.body.appendChild(root)

    const app = createApp({
      render: () => h(InnerSurface, null, {
        default: () => [h('p', 'Only Content')]
      })
    })

    app.mount(root)
    cleanups.push(() => {
      app.unmount()
      root.remove()
    })

    await nextTick()

    const surfaceEl = root.querySelector('div.d1-surface')
    expect(surfaceEl).toBeTruthy()
    expect(surfaceEl?.querySelector('.d1-cell')).toBeNull()
    expect(surfaceEl?.querySelector('p')?.textContent).toBe('Only Content')

    state.label = 'Dynamic Header'
    await nextTick()
    expect(surfaceEl?.querySelector('.d1-cell__label')?.textContent).toBe('Dynamic Header')
  })

  it('should lazily instantiate CellInclude only when head props or slots are present', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    scope.run(() => {
      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.surface')

      const surfaceWithoutHead = new Surface(
        {},
        element,
        naming,
        { is: () => true } as never
      )
      expect(surfaceWithoutHead.hasInstance('cell')).toBe(false)
      expect(surfaceWithoutHead.callInstance('cell', item => item)).toBeUndefined()

      const surfaceWithHead = new Surface(
        { label: 'Title' },
        element,
        naming,
        { is: () => true } as never
      )
      expect(surfaceWithHead.hasInstance('cell')).toBe(false)
      expect(surfaceWithHead.callInstance('cell', item => item)).toBeDefined()
      expect(surfaceWithHead.hasInstance('cell')).toBe(true)
    })
  })

  it('should render head from slots only (no head props) while keeping the body separate', async () => {
    const state = reactive<SurfaceProps>({ ...defaultsSurface })

    const InnerSurface = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-surface': true } }))
        const design = new SurfaceDesign<SurfaceComponents, SurfaceExpose, SurfaceClasses, SurfacePropsBasic>(
          'd1.surface',
          state,
          {
            classes,
            components: { cell: RealCellComponent }
          }
        )
        return design.render()
      }
    })

    const root = document.createElement('div')
    document.body.appendChild(root)

    const app = createApp({
      render: () => h(InnerSurface, null, {
        label: () => [h('strong', 'Slot Head')],
        default: () => [h('p', { class: 'body-content' }, 'Body')]
      })
    })

    app.mount(root)
    cleanups.push(() => {
      app.unmount()
      root.remove()
    })

    await nextTick()

    const surfaceEl = root.querySelector('.d1-surface')
    const head = surfaceEl?.querySelector('.d1-surface__head')
    expect(head).toBeTruthy()
    expect(head?.querySelector('strong')?.textContent).toBe('Slot Head')

    const body = surfaceEl?.querySelector('.d1-surface__body .body-content')
    expect(body?.textContent).toBe('Body')
    expect(head?.contains(body!)).toBe(false)
  })

  it('should hide the head when head props are cleared while a default body slot exists', async () => {
    const state = reactive<SurfaceProps>({ ...defaultsSurface, label: 'Head' })

    const InnerSurface = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-surface': true } }))
        const design = new SurfaceDesign<SurfaceComponents, SurfaceExpose, SurfaceClasses, SurfacePropsBasic>(
          'd1.surface',
          state,
          {
            classes,
            components: { cell: RealCellComponent }
          }
        )
        return design.render()
      }
    })

    const root = document.createElement('div')
    document.body.appendChild(root)

    const app = createApp({
      render: () => h(InnerSurface, null, {
        default: () => [h('p', { class: 'body-content' }, 'Body')]
      })
    })

    app.mount(root)
    cleanups.push(() => {
      app.unmount()
      root.remove()
    })

    await nextTick()

    const surfaceEl = root.querySelector('.d1-surface')
    expect(surfaceEl?.querySelector('.d1-surface__head')).toBeTruthy()

    state.label = undefined
    await nextTick()

    expect(surfaceEl?.querySelector('.d1-surface__head')).toBeNull()
    expect(surfaceEl?.querySelector('.d1-surface__body .body-content')?.textContent).toBe('Body')
  })
})
