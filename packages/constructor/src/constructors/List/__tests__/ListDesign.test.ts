// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, ref, type App } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { ListDesign } from '../ListDesign'
import { defaultsList, type ListPropsBasic } from '../props'
import type { ListClasses, ListComponents, ListExpose } from '../types'

const applications: App[] = []

describe('ListDesign', () => {
  afterEach(() => {
    applications.splice(0).forEach(application => application.unmount())
    document.body.replaceChildren()
    ServerStorage.reset()
    vi.restoreAllMocks()
  })

  const MockListItem = defineComponent({
    name: 'MockListItem',
    props: ['label', 'value', 'role', 'iconTrailing', 'open'],
    setup(props, { attrs }) {
      return () => h('div', {
        ...attrs,
        'class': ['mock-list-item', attrs.class],
        'data-value': props.value,
        'data-role': props.role
      }, String(props.label ?? props.value ?? ''))
    }
  })

  const MockListGroup = defineComponent({
    name: 'MockListGroup',
    props: ['open', 'divider', 'disabled'],
    setup(props, { slots }) {
      return () => h('div', { 'class': 'mock-list-group', 'data-open': String(props.open) }, [
        slots.head?.({ open: Boolean(props.open), class: 'group-head', onClick: vi.fn() }),
        slots.list?.()
      ])
    }
  })

  const MockListMenu = defineComponent({
    name: 'MockListMenu',
    props: ['axis', 'divider', 'disabled'],
    setup(props, { slots }) {
      return () => h('div', { 'class': 'mock-list-menu', 'data-axis': props.axis }, [
        slots.head?.({ open: { value: false }, binds: { class: 'menu-head', onClick: vi.fn() } }),
        slots.list?.()
      ])
    }
  })

  const MockInput = defineComponent({
    name: 'MockInput',
    props: ['icon', 'inputAttrs'],
    emits: ['inputLite'],
    setup(props, { emit }) {
      return () => h('input', {
        ...(props.inputAttrs as Record<string, unknown>),
        class: 'mock-search-input',
        onInput: (event: Event) => emit('inputLite', { value: (event.target as HTMLInputElement).value })
      })
    }
  })

  it('renders structural items (space, line, subtitle, html, slot, group, menu, filterInput, none)', () => {
    ServerStorage.init(() => ({}))
    const Host = defineComponent({
      setup() {
        const design = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          {
            ...(defaultsList as ListPropsBasic),
            showSearch: true,
            filterMode: true,
            axis: 'x',
            role: 'menu',
            roleItem: 'menuitem',
            ariaMultiselectable: true,
            textNotFound: 'Nothing here',
            inputSearchAttrs: {
              inputAttrs: { placeholder: 'Filter...' }
            },
            list: [
              { type: 'space', value: 'sp1' },
              { type: 'line', value: 'ln1' },
              { type: 'subtitle', value: 'sub1', label: 'Section' },
              { type: 'html', value: 'customSlot', label: '<b>Ignored</b>' },
              { type: 'html', value: 'rawHtml', label: '<em class="raw">Raw</em>' },
              { type: 'group', index: 'grp1', label: 'Group 1', value: [{ value: 'gItem', label: 'Group Item' }] },
              { type: 'menu', index: 'mnu1', label: 'Menu 1', value: [{ value: 'mItem', label: 'Menu Item' }] },
              { value: 'item1', label: 'Item 1' }
            ]
          },
          {
            components: {
              listItem: MockListItem,
              listGroup: MockListGroup,
              listMenu: MockListMenu,
              input: MockInput
            }
          }
        )
        return design.render()
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp({
      render: () => h(Host, null, {
        customSlot: () => h('span', { class: 'slot-content' }, 'Slotted HTML')
      })
    })
    applications.push(application)
    application.mount(host)

    const root = host.firstElementChild as HTMLElement
    const menuContainer = root.querySelector('[role="menu"]') as HTMLElement
    expect(root.getAttribute('role')).toBeNull()
    expect(menuContainer.getAttribute('aria-multiselectable')).toBeNull()
    expect(menuContainer.getAttribute('aria-orientation')).toBe('horizontal')
    expect(root.getAttribute('tabindex')).toBe('0')

    const inputElement = host.querySelector('.d1-list__filterInput input.mock-search-input') as HTMLInputElement
    expect(inputElement.getAttribute('data-menu-control')).toBe('1')
    expect(inputElement.getAttribute('placeholder')).toBe('Filter...')
    expect(menuContainer.contains(inputElement)).toBe(false)
    expect(menuContainer.contains(host.querySelector('.d1-list__none'))).toBe(false)

    expect(host.querySelector('.d1-list__space')?.getAttribute('role')).toBe('separator')
    expect(host.querySelector('.d1-list__line')?.getAttribute('role')).toBe('separator')
    expect(host.querySelector('.d1-list__subtitle')?.textContent).toBe('Section')
    expect(host.querySelector('.d1-list__html .slot-content')?.textContent).toBe('Slotted HTML')
    expect(host.querySelectorAll('.d1-list__html em.raw')).toHaveLength(1)
    expect(host.querySelector('.mock-list-group')).not.toBeNull()
    expect(host.querySelector('.mock-list-menu')?.getAttribute('data-axis')).toBe('y')
    expect(host.querySelector('.d1-list__none')?.textContent).toBe('Nothing here')
    expect(host.querySelector('.d1-list__none')?.getAttribute('role')).toBe('status')
    expect(host.querySelector('.d1-list__none')?.getAttribute('aria-live')).toBe('polite')
    expect(host.querySelector('.mock-list-item[data-value="item1"]')?.getAttribute('data-role')).toBe('menuitem')
    expect(root.lastElementChild?.className).toBe('d1-list__none')
  })

  it('hides non-matching groups and menus when filterMode is active with highlight', () => {
    ServerStorage.init(() => ({}))
    const Host = defineComponent({
      setup() {
        const design = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          {
            filterMode: true,
            highlight: 'Alpha',
            list: [
              { type: 'group', index: 'g1', label: 'G1', value: [{ value: 'a', label: 'Alpha' }] },
              { type: 'group', index: 'g2', label: 'G2', value: [{ value: 'b', label: 'Beta' }] },
              { type: 'menu', index: 'm1', label: 'M1', value: [{ value: 'c', label: 'Gamma' }] }
            ]
          },
          {
            components: {
              listItem: MockListItem,
              listGroup: MockListGroup,
              listMenu: MockListMenu
            }
          }
        )
        return design.render()
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    expect(host.querySelectorAll('.mock-list-group')).toHaveLength(1)
    expect(host.querySelectorAll('.mock-list-menu')).toHaveLength(0)
  })

  it('ignores inherited Object.prototype keys when matching html item slots', () => {
    ServerStorage.init(() => ({}))
    const Host = defineComponent({
      setup() {
        const design = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          {
            list: [
              { type: 'html', value: 'toString', label: '<span class="safe-fallback">Fallback</span>' }
            ]
          }
        )
        return design.render()
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    expect(host.querySelector('.d1-list__html .safe-fallback')?.textContent).toBe('Fallback')
  })

  it('sets aria-disabled, omits tabindex when disabled or control=true, and keeps default tabindex otherwise', () => {
    ServerStorage.init(() => ({}))
    const Host = defineComponent({
      setup() {
        const disabledDesign = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          {
            ...(defaultsList as ListPropsBasic),
            axis: 'y',
            disabled: true,
            showSearch: true,
            tabindex: '0',
            list: [{ value: 'a', label: 'Alpha' }]
          },
          {
            components: {
              listItem: MockListItem,
              input: MockInput
            }
          }
        )
        const enabledDesign = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          {
            ...(defaultsList as ListPropsBasic),
            axis: 'y',
            tabindex: '0',
            list: [{ value: 'b', label: 'Beta' }]
          },
          {
            components: {
              listItem: MockListItem
            }
          }
        )
        return () => h('div', [
          disabledDesign.render()(),
          enabledDesign.render()()
        ])
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    const container = host.firstElementChild as HTMLElement
    const disabledRoot = container.children[0] as HTMLElement
    const enabledRoot = container.children[1] as HTMLElement

    expect(disabledRoot.querySelector('[role="listbox"]')?.getAttribute('aria-disabled')).toBe('true')
    expect(disabledRoot.getAttribute('tabindex')).toBeNull()
    expect(enabledRoot.getAttribute('aria-disabled')).toBeNull()
    expect(enabledRoot.getAttribute('tabindex')).toBe('0')

    enabledRoot.dispatchEvent(new FocusEvent('blur'))
  })

  it('uses primitive key fallback for html items with object value and empty label', () => {
    ServerStorage.init(() => ({}))
    const Host = defineComponent({
      setup() {
        const design = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          {
            list: [
              { type: 'html', index: 'html-fallback-key', value: { nested: true }, label: '' }
            ]
          }
        )
        return design.render()
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    expect(host.querySelectorAll('.d1-list__html')).toHaveLength(1)
  })

  it('keeps control uninstantiated when showSearch=true and disabled=true', () => {
    ServerStorage.init(() => ({}))
    let capturedItem: { hasInstance: (name: 'control') => boolean } | undefined

    class TestListDesign extends ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic> {
      getItemInstance(): { hasInstance: (name: 'control') => boolean } {
        return this.item
      }
    }

    const Host = defineComponent({
      setup() {
        const design = new TestListDesign(
          'd1.list',
          {
            showSearch: true,
            disabled: true,
            list: [{ value: 'a', label: 'Alpha' }]
          },
          {
            components: {
              listItem: MockListItem,
              input: MockInput
            }
          }
        )
        capturedItem = design.getItemInstance()
        return design.render()
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    expect(capturedItem?.hasInstance('control')).toBe(false)
    expect(host.querySelector('input.mock-search-input')?.hasAttribute('disabled')).toBe(true)
  })

  it('uses presentation role (and aria-hidden on space/line) inside listbox to satisfy WAI-ARIA 1.2', () => {
    ServerStorage.init(() => ({}))
    const Host = defineComponent({
      setup() {
        const design = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          {
            ...(defaultsList as ListPropsBasic),
            role: 'listbox',
            list: [
              { type: 'space', value: 'sp1' },
              { type: 'line', value: 'ln1' },
              { type: 'subtitle', value: 'sub1', label: 'Section' },
              { value: 'item1', label: 'Item 1' }
            ]
          },
          {
            components: {
              listItem: MockListItem
            }
          }
        )
        return design.render()
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    expect(host.querySelector('.d1-list__space')?.getAttribute('role')).toBe('presentation')
    expect(host.querySelector('.d1-list__space')?.getAttribute('aria-hidden')).toBe('true')
    expect(host.querySelector('.d1-list__line')?.getAttribute('role')).toBe('presentation')
    expect(host.querySelector('.d1-list__line')?.getAttribute('aria-hidden')).toBe('true')
    expect(host.querySelector('.d1-list__subtitle')?.getAttribute('role')).toBe('presentation')
  })

  it('strips aria-expanded and aria-haspopup on option/presentation menu triggers but keeps them on menuitem', () => {
    ServerStorage.init(() => ({}))
    const capturedProps: Array<Record<string, unknown>> = []
    const CapturingListItem = defineComponent({
      name: 'CapturingListItem',
      inheritAttrs: false,
      setup(_, { attrs }) {
        capturedProps.push({ ...attrs })
        return () => h('div', { class: 'capturing-list-item' })
      }
    })

    const Host = defineComponent({
      setup() {
        const optionDesign = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          { ...(defaultsList as ListPropsBasic), role: 'listbox', roleItem: 'option' },
          { components: { listItem: CapturingListItem } }
        )
        const menuDesign = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          { ...(defaultsList as ListPropsBasic), role: 'menu', roleItem: 'menuitem' },
          { components: { listItem: CapturingListItem } }
        )
        const windowProps = {
          open: ref(true),
          binds: { 'aria-expanded': 'true', 'aria-haspopup': 'menu', 'id': 'win-1' }
        } as unknown as Parameters<typeof optionDesign.renderItemMenu>[1]

        return () => h('div', [
          optionDesign.renderItemMenu({ type: 'menu', index: 'm1', label: 'Opt Menu', value: [] }, windowProps),
          menuDesign.renderItemMenu({ type: 'menu', index: 'm2', label: 'Item Menu', value: [] }, windowProps)
        ])
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    expect(capturedProps).toHaveLength(2)
    expect(capturedProps[0]?.['aria-expanded']).toBeUndefined()
    expect(capturedProps[0]?.['aria-haspopup']).toBeUndefined()
    expect(capturedProps[0]?.id).toBe('win-1')
    expect(capturedProps[1]?.['aria-expanded']).toBe('true')
    expect(capturedProps[1]?.['aria-haspopup']).toBe('menu')
  })

  it('passes WAI-ARIA roleHead, roleBody, and tagBody to listGroup for menu and listbox roles', () => {
    ServerStorage.init(() => ({}))
    const capturedGroups: Array<Record<string, unknown>> = []
    const CapturingGroup = defineComponent({
      name: 'CapturingGroup',
      inheritAttrs: false,
      setup(_, { attrs }) {
        capturedGroups.push({ ...attrs })
        return () => h('div', { class: 'capturing-group' })
      }
    })

    const Host = defineComponent({
      setup() {
        const listboxDesign = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          { ...(defaultsList as ListPropsBasic), role: 'listbox' },
          { components: { listGroup: CapturingGroup } }
        )
        const menuDesign = new ListDesign<ListComponents, ListExpose, ListClasses, ListPropsBasic>(
          'd1.list',
          { ...(defaultsList as ListPropsBasic), role: 'menu' },
          { components: { listGroup: CapturingGroup } }
        )
        return () => h('div', [
          listboxDesign.renderGroup({ type: 'group', index: 'g1', label: 'LB Group', value: [] }),
          menuDesign.renderGroup({ type: 'group', index: 'g2', label: 'Menu Group', value: [] })
        ])
      }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)
    const application = createApp(Host)
    applications.push(application)
    application.mount(host)

    expect(capturedGroups).toHaveLength(2)
    expect(capturedGroups[0]).toMatchObject({ roleHead: 'option', roleBody: 'none', tagBody: 'div' })
    expect(capturedGroups[1]).toMatchObject({ roleHead: 'menuitem', roleBody: 'none', tagBody: 'div' })
  })
})
