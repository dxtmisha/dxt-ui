// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { MenuDesign } from '../MenuDesign'
import type { MenuProps } from '../props'
import type { MenuClasses, MenuComponents, MenuExpose } from '../types'
import type { WindowControlItem } from '../../Window'
import type { MenuControlItem } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockWindow = defineComponent({
  name: 'MockWindow',
  inheritAttrs: false,
  props: {
    closeOnEsc: Boolean,
    ariaHaspopup: String,
    embedded: Boolean,
    disabled: Boolean
  },
  setup(props, { attrs, slots, expose }) {
    const controlRef = ref<HTMLElement>()
    const openState = ref(false)

    expose({
      getId: () => 'menu-win-1',
      getOpen: () => openState.value,
      getControl: () => controlRef.value,
      setOpen: (value: boolean) => { openState.value = value },
      toOpen: () => { openState.value = true },
      toClose: () => { openState.value = false },
      toggle: () => { openState.value = !openState.value }
    })

    const controlItem = computed<WindowControlItem>(() => ({
      class: 'd1-window__control',
      open: openState,
      classesWindow: {} as WindowControlItem['classesWindow'],
      onClick: async () => { openState.value = !openState.value },
      onKeydown: async () => {},
      onContextmenu: async () => {},
      binds: {
        id: 'menu-win-1-control',
        class: 'd1-window__control',
        onClick: async () => { openState.value = !openState.value },
        onKeydown: async () => {},
        onContextmenu: async () => {}
      }
    }))

    return () => h(
      'div',
      {
        ...attrs,
        'class': ['mock-window', attrs.class],
        'data-close-on-esc': String(props.closeOnEsc),
        'data-aria-haspopup': props.ariaHaspopup,
        'data-embedded': String(props.embedded)
      },
      [
        h('div', { ref: controlRef, class: 'mock-window-control' }, slots.control?.(controlItem.value)),
        h('div', { class: 'mock-window-title' }, slots.title?.(controlItem.value)),
        h('div', { class: 'mock-window-body' }, slots.default?.(controlItem.value)),
        h('div', { class: 'mock-window-footer' }, slots.footer?.(controlItem.value))
      ]
    )
  }
})

const MockBars = defineComponent({
  name: 'MockBars',
  inheritAttrs: false,
  props: {
    label: String,
    backHide: Boolean
  },
  setup(props, { attrs }) {
    return () => h('div', { ...attrs, class: ['mock-bars', attrs.class] }, props.label ?? 'Bars')
  }
})

const MockList = defineComponent({
  name: 'MockList',
  inheritAttrs: false,
  props: {
    list: Array,
    selected: [String, Number, Boolean, Array],
    highlight: String,
    lite: Boolean,
    role: String,
    roleItem: String,
    control: Boolean
  },
  setup(props, { attrs }) {
    return () => h('div', {
      ...attrs,
      'class': ['mock-list', attrs.class],
      'data-selected': String(props.selected ?? ''),
      'data-highlight': props.highlight ?? '',
      'data-role': props.role ?? '',
      'data-role-item': props.roleItem ?? '',
      'data-control': String(props.control),
      'data-count': String(props.list?.length ?? 0)
    })
  }
})

describe('MenuDesign', () => {
  it('should render Window, conditional Bars, List with merged listAttrs, slots, and exposed API', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const rootExternalClick = vi.fn()
    const listAttrsClick = vi.fn()
    const emits = vi.fn()
    let exposedApi!: MenuExpose & { elementHtml?: { value?: HTMLDivElement } }
    const props = reactive<MenuProps>({
      list: [
        { label: 'Item A', value: 'a' },
        { label: 'Item B', value: 'b' }
      ],
      selected: 'a',
      isSelectedByValue: true,
      barsHide: false,
      barsLabel: 'Menu Header',
      highlight: 'Item',
      roleList: 'listbox',
      roleItem: 'option',
      listAttrs: {
        class: 'custom-list-class',
        onClick: listAttrsClick
      }
    })

    const TestComponent = defineComponent({
      inheritAttrs: false,
      setup(_, { slots }) {
        const design = new MenuDesign<MenuComponents, MenuExpose, MenuClasses, MenuProps>(
          'd1.menu',
          props,
          {
            emits,
            slots,
            classes: computed(() => ({
              main: { 'd1-menu': true, 'd1-menu--hideList': Boolean(props.hideList) }
            })),
            styles: computed(() => ({
              '--menu-gap': '4px'
            })),
            components: {
              window: MockWindow,
              bars: MockBars,
              list: MockList
            }
          } as unknown as ConstructorParameters<typeof MenuDesign>[2]
        )

        exposedApi = design.expose()
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(TestComponent, {
        'class': 'custom-menu-root',
        'data-testid': 'menu-list-wrapper',
        'onClick': rootExternalClick
      }, {
        control: (slotProps: MenuControlItem) => h('button', { class: 'trigger-btn' }, `Open:${slotProps.selectedValues.value.join(',')}`),
        title: () => h('span', { class: 'custom-title' }, 'ExtraTitle'),
        contextTop: () => h('div', { class: 'top-slot' }, 'Top'),
        contextBottom: () => h('div', { class: 'bottom-slot' }, 'Bottom'),
        footer: () => h('div', { class: 'footer-slot' }, 'Footer')
      })
    })
    app.mount(host)
    cleanups.push(() => app.unmount())

    await nextTick()

    const windowEl = host.querySelector('.mock-window') as HTMLElement
    expect(windowEl.classList.contains('d1-menu')).toBe(true)
    expect(windowEl.classList.contains('d1-menu__window')).toBe(true)
    expect(windowEl.classList.contains('custom-menu-root')).toBe(true)
    expect(windowEl.style.getPropertyValue('--menu-gap')).toBe('4px')
    expect(windowEl.getAttribute('data-close-on-esc')).toBe('false')
    expect(windowEl.getAttribute('data-aria-haspopup')).toBe('listbox')

    expect(host.querySelector('.trigger-btn')?.textContent).toBe('Open:a')
    expect(host.querySelector('.mock-bars')?.textContent).toBe('Menu Header')
    expect(host.querySelector('.custom-title')?.textContent).toBe('ExtraTitle')
    expect(host.querySelector('.top-slot')?.textContent).toBe('Top')
    expect(host.querySelector('.bottom-slot')?.textContent).toBe('Bottom')
    expect(host.querySelector('.footer-slot')?.textContent).toBe('Footer')

    const wrapperEl = host.querySelector('[data-testid="menu-list-wrapper"]') as HTMLElement
    expect(wrapperEl).not.toBeNull()
    expect(exposedApi.elementHtml?.value).toBe(wrapperEl)

    const listEl = host.querySelector('.mock-list') as HTMLElement
    expect(listEl.classList.contains('d1-menu__list')).toBe(true)
    expect(listEl.classList.contains('custom-list-class')).toBe(true)
    expect(listEl.getAttribute('data-selected')).toBe('a')
    expect(listEl.getAttribute('data-highlight')).toBe('Item')
    expect(listEl.getAttribute('data-role')).toBe('listbox')
    expect(listEl.getAttribute('data-role-item')).toBe('option')
    expect(listEl.getAttribute('data-count')).toBe('2')

    listEl.click()
    expect(listAttrsClick).toHaveBeenCalledTimes(1)
    expect(rootExternalClick).toHaveBeenCalledTimes(1)

    expect(exposedApi.getId()).toBe('menu-win-1')
    expect(exposedApi.isSelected()).toBe(true)
    expect(exposedApi.getSelectedValues()).toEqual(['a'])
    expect(exposedApi.getSelectedNames()).toEqual(['Item A'])
    expect(exposedApi.getSelectedList()).toHaveLength(1)
    expect(exposedApi.loading()).toBe(false)
    expect(exposedApi.next()).toBe('b')
    expect(exposedApi.previous()).toBe('a')

    props.hideList = true
    await nextTick()
    expect(host.querySelector('.mock-list')).toBeNull()
    expect(windowEl.getAttribute('data-close-on-esc')).toBe('true')

    props.roleList = 'menu'
    await nextTick()
    expect(windowEl.getAttribute('data-aria-haspopup')).toBe('menu')

    props.roleList = 'menubar'
    await nextTick()
    expect(windowEl.getAttribute('data-aria-haspopup')).toBe('menu')

    props.roleList = 'listbox'
    await nextTick()
    expect(windowEl.getAttribute('data-aria-haspopup')).toBe('listbox')
  })

  it('should omit Bars when barsHide is true and handle missing components safely', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const TestComponent = defineComponent({
      setup() {
        const design = new MenuDesign<MenuComponents, MenuExpose, MenuClasses, MenuProps>(
          'd1.menu',
          reactive({ barsHide: true, barsBackHide: true }),
          {
            components: {
              window: MockWindow,
              bars: MockBars,
              list: MockList
            }
          } as unknown as ConstructorParameters<typeof MenuDesign>[2]
        )

        return design.render()
      }
    })

    const app = createApp(TestComponent)
    app.mount(host)
    cleanups.push(() => app.unmount())

    await nextTick()

    expect(host.querySelector('.mock-bars')).toBeNull()
    expect(host.querySelector('.mock-list')).not.toBeNull()
  })

  it('should forward accessible name (barsLabel / windowAttrs.ariaLabel / attr aria-label & aria-labelledby) to List', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const AttrWrapper = defineComponent({
      inheritAttrs: false,
      setup() {
        const fromAttr = new MenuDesign<MenuComponents, MenuExpose, MenuClasses, MenuProps>(
          'd1.menu',
          reactive({}),
          { components: { window: MockWindow, bars: MockBars, list: MockList } } as unknown as ConstructorParameters<typeof MenuDesign>[2]
        )
        return fromAttr.render()
      }
    })

    const TestComponent = defineComponent({
      setup() {
        const fromBars = new MenuDesign<MenuComponents, MenuExpose, MenuClasses, MenuProps>(
          'd1.menu',
          reactive({ barsLabel: 'Actions Menu' }),
          { components: { window: MockWindow, bars: MockBars, list: MockList } } as unknown as ConstructorParameters<typeof MenuDesign>[2]
        )
        const fromListAttrs = new MenuDesign<MenuComponents, MenuExpose, MenuClasses, MenuProps>(
          'd1.menu',
          reactive({ barsLabel: 'Fallback', listAttrs: { 'aria-label': 'Explicit List Label' } }),
          { components: { window: MockWindow, bars: MockBars, list: MockList } } as unknown as ConstructorParameters<typeof MenuDesign>[2]
        )

        return () => h('div', [
          fromBars.render()(),
          h(AttrWrapper, { 'aria-label': 'Attr Menu', 'aria-labelledby': 'lbl-1' }),
          fromListAttrs.render()()
        ])
      }
    })

    const app = createApp(TestComponent)
    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const lists = host.querySelectorAll('.mock-list')
    expect(lists).toHaveLength(3)
    expect(lists[0]?.getAttribute('aria-label')).toBe('Actions Menu')
    expect(lists[1]?.getAttribute('aria-label')).toBe('Attr Menu')
    expect(lists[1]?.getAttribute('aria-labelledby')).toBe('lbl-1')
    expect(lists[2]?.getAttribute('aria-label')).toBe('Explicit List Label')
  })

  it('should handle empty windowAttrs.ariaLabel fallback, control aria-labelledby fallback, embedded mode, and hideList attr preservation', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const createMenu = (propsObj: MenuProps, hasControl: boolean) => defineComponent({
      inheritAttrs: false,
      setup(_, { slots }) {
        const design = new MenuDesign<MenuComponents, MenuExpose, MenuClasses, MenuProps>(
          'd1.menu',
          reactive(propsObj),
          {
            slots: hasControl ? slots : {},
            components: { window: MockWindow, bars: MockBars, list: MockList }
          } as unknown as ConstructorParameters<typeof MenuDesign>[2]
        )
        return design.render()
      }
    })

    const EmptyWindowLabel = createMenu({ windowAttrs: { ariaLabel: '' } }, false)
    const FallbackControl = createMenu({ list: [{ label: 'One', value: '1' }] }, true)
    const EmbeddedNoLabel = createMenu({ embedded: true, list: [{ label: 'One', value: '1' }] }, true)
    const HiddenListAttrs = createMenu({ hideList: true, list: [{ label: 'One', value: '1' }] }, false)

    const app = createApp({
      render: () => h('div', [
        h(EmptyWindowLabel, { 'aria-label': 'Attr Fallback', 'data-case': 'empty-window-label' }),
        h(FallbackControl, { 'data-case': 'fallback-control' }, { control: () => h('button', 'Trigger') }),
        h(EmbeddedNoLabel, { 'data-case': 'embedded-no-label' }, { control: () => h('button', 'Trigger') }),
        h(HiddenListAttrs, { 'aria-label': 'Hidden List Label', 'data-case': 'hidden-list' })
      ])
    })
    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const emptyWindowLabelList = host.querySelector('[data-case="empty-window-label"] .mock-list')
    expect(emptyWindowLabelList?.getAttribute('aria-label')).toBe('Attr Fallback')

    const fallbackControlList = host.querySelector('[data-case="fallback-control"] .mock-list')
    expect(fallbackControlList?.getAttribute('aria-label')).toBeNull()
    expect(fallbackControlList?.getAttribute('aria-labelledby')).toBe('menu-win-1-control')

    const embeddedList = host.querySelector('[data-case="embedded-no-label"] .mock-list')
    expect(embeddedList?.getAttribute('aria-labelledby')).toBeNull()

    const hiddenListWrapper = host.querySelector('[data-case="hidden-list"]')
    expect(hiddenListWrapper?.getAttribute('aria-label')).toBe('Hidden List Label')
  })
})
