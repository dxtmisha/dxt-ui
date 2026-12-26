// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref, type App } from 'vue'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { List, type ListConstructors } from '../List'
import type { ListProps } from '../props'

const applications: App[] = []

describe('List (Unit)', () => {
  const naming = new DesignName('d1.list')

  afterEach(() => {
    applications.splice(0).forEach(application => application.unmount())
    document.body.replaceChildren()
    ServerStorage.reset()
    vi.restoreAllMocks()
  })

  function createListInScope(
    props: ListProps = {},
    constructors?: Partial<ListConstructors>
  ): {
    list: List
    unmount: () => void
  } {
    let instance!: List
    const Host = defineComponent({
      setup() {
        const element = ref<HTMLElement>()
        instance = new List(props, element, naming, undefined, undefined, vi.fn(), constructors)
        return () => h('div', { ref: element })
      }
    })
    const application = createApp(Host)
    const host = document.createElement('div')
    document.body.appendChild(host)
    applications.push(application)
    application.mount(host)

    return {
      list: instance,
      unmount: () => application.unmount()
    }
  }

  describe('Lazy instantiation and Dependency Injection', () => {
    it('keeps subordinate classes uninstantiated until accessed when control is false', () => {
      ServerStorage.init(() => ({}))
      const { list, unmount } = createListInScope({
        list: [{ value: 'a', label: 'A' }]
      })

      expect(list.hasInstance('data')).toBe(false)
      expect(list.hasInstance('focus')).toBe(false)
      expect(list.hasInstance('search')).toBe(false)
      expect(list.hasInstance('go')).toBe(false)
      expect(list.hasInstance('control')).toBe(false)
      expect(list.hasInstance('enabled')).toBe(false)
      expect(list.hasInstance('text')).toBe(false)
      expect(list.hasInstance('windowClasses')).toBe(false)

      expect(list.classes).toEqual({
        'd1-list--highlightActive': false,
        'd1-list--searchActive': false
      })
      expect(list.hasInstance('search')).toBe(false)

      expect(list.list).toHaveLength(1)
      expect(list.hasInstance('data')).toBe(true)
      expect(list.hasInstance('focus')).toBe(true)
      expect(list.hasInstance('search')).toBe(true)
      expect(list.hasInstance('go')).toBe(false)
      expect(list.hasInstance('control')).toBe(false)

      unmount()
    })

    it('computes root aria attributes including horizontal orientation for composite roles', () => {
      ServerStorage.init(() => ({}))
      const { list, unmount } = createListInScope({
        axis: 'x',
        role: 'menu',
        disabled: true,
        ariaMultiselectable: true
      })

      expect(list.aria).toEqual({
        'role': 'menu',
        'aria-disabled': 'true',
        'aria-orientation': 'horizontal'
      })

      const listbox = createListInScope({
        axis: 'y',
        role: 'listbox',
        ariaMultiselectable: true
      })
      expect(listbox.list.aria).toEqual({
        'role': 'listbox',
        'aria-multiselectable': 'true'
      })
      listbox.unmount()

      unmount()
    })

    it('preserves explicit item and itemAttrs roles when roleItem fallback is set', () => {
      ServerStorage.init(() => ({}))
      const { list, unmount } = createListInScope({
        roleItem: 'option',
        itemAttrs: { role: 'menuitem' },
        itemGroupAttrs: { role: 'group' }
      })

      expect(list.getItem({ index: '1', type: 'item', value: '1', label: 'One' }).role).toBe('menuitem')
      expect(list.getItem({ index: '2', type: 'item', value: '2', label: 'Two', role: 'presentation' }).role).toBe('presentation')
      expect(list.getItemGroup({ index: 'g', type: 'group', value: 'g', label: 'G' }).role).toBe('group')
      expect(list.getItemMenu({ index: 'm', type: 'menu', value: 'm', label: 'M' }).role).toBe('menuitem')

      unmount()
    })

    it('supports dependency injection overrides for subordinate helpers', () => {
      ServerStorage.init(() => ({}))
      const customGet = vi.fn(() => ({ static: 'custom-static' }))
      class CustomWindowClasses {
        get = customGet
      }

      const { list, unmount } = createListInScope(
        {
          list: [{ index: 'g1', label: 'Group', type: 'group', value: [{ value: 's1', label: 'Sub' }] }]
        },
        {
          windowClasses: CustomWindowClasses as unknown as ListConstructors['windowClasses']
        }
      )

      const firstItem = list.list[0]!
      const binds = list.getItemManagementFormMenu(firstItem, true)

      expect(customGet).toHaveBeenCalled()
      expect(binds.class).toContain('custom-static')
      expect(binds['data-status']).toBe('open')
      unmount()
    })
  })

  describe('Data projection, classes, and item binding builders', () => {
    it('computes full and lite list data and filterMode status classes', () => {
      ServerStorage.init(() => ({}))
      const props = reactive<ListProps>({
        list: [
          { value: '1', label: 'Alpha' },
          { value: '2', label: 'Beta' }
        ],
        lite: false,
        filterMode: true,
        highlight: 'alp'
      })
      const { list, unmount } = createListInScope(props)

      expect(list.list).toHaveLength(2)
      expect(list.classes).toEqual({
        'd1-list--highlightActive': true,
        'd1-list--searchActive': true
      })

      props.lite = true
      props.liteThreshold = 1
      expect(list.list).toHaveLength(2)
      expect(list.list[0]).not.toHaveProperty('highlight')
      unmount()
    })

    it('builds item, group, menu, and management bindings without overwriting item roles or handlers', () => {
      ServerStorage.init(() => ({}))
      const itemClick = vi.fn()
      const props: ListProps = {
        tag: 'button',
        divider: true,
        selectionStyle: 'checkbox',
        lazy: true,
        lazyMargin: '128px 0px',
        lazyCacheHeight: false,
        iconArrowDown: 'arrow_down',
        iconArrowRight: 'arrow_right',
        itemAttrs: { 'data-common': '1' },
        itemGroupAttrs: { 'data-group-attr': 'g' },
        itemMenuAttrs: { 'data-menu-attr': 'm' },
        itemManagementAttrs: { 'data-mgmt-attr': 'x' },
        list: [
          {
            index: 'grp',
            label: 'Group',
            type: 'group',
            value: [{ value: 'child1', label: 'Child 1' }]
          }
        ],
        selected: 'child1'
      }

      const { list, unmount } = createListInScope(props)
      const [groupItem] = list.list

      expect(list.isOpenGroup(groupItem!)).toBe(true)
      expect(list.i('data').getSubList(groupItem!).fullData.value).toHaveLength(1)

      const standardItem = list.getItem({
        index: 'c1',
        type: 'item',
        value: 'c1',
        label: 'C1',
        role: 'menuitem',
        onClick: itemClick
      })
      expect(standardItem.role).toBe('menuitem')
      expect(standardItem['data-item']).toBe(true)
      expect(standardItem['data-common']).toBe('1')
      expect(standardItem.lazy).toBe(true)
      expect(standardItem.lazyMargin).toBe('128px 0px')
      expect(standardItem.lazyCacheHeight).toBe(false)
      expect(Array.isArray(standardItem.onClick)).toBe(true)

      const groupBinds = list.getItemGroup({ index: 'g', type: 'group', value: 'g', label: 'G' })
      expect(groupBinds['data-group-attr']).toBe('g')
      expect(groupBinds.class).toContain('d1-list__group')

      const menuBinds = list.getItemMenu({ index: 'm', type: 'menu', value: 'm', label: 'M' })
      expect(menuBinds['data-menu-attr']).toBe('m')
      expect(menuBinds.class).toContain('d1-list__menu')

      const mgmtGroup = list.getItemManagementFormGroup(groupItem!, {
        isOpen: true,
        isShow: true,
        classes: {
          show: 'show',
          open: 'open',
          window: 'window',
          click: 'click',
          none: 'none',
          noneGlobal: 'none-global',
          close: 'close'
        },
        idControl: 'ctrl-1',
        idBody: 'body-1',
        binds: { 'id': 'ctrl-1', 'aria-expanded': 'true', 'aria-controls': 'body-1' },
        open: true
      })
      expect(mgmtGroup.iconTrailing).toBe('arrow_down')
      expect(mgmtGroup.selectedChild).toBe(true)
      expect(mgmtGroup['aria-haspopup']).toBeUndefined()
      expect(mgmtGroup.id).toBeUndefined()
      expect(mgmtGroup['aria-controls']).toBeUndefined()
      expect(mgmtGroup['aria-expanded']).toBeUndefined()
      expect(mgmtGroup.isOpen).toBeUndefined()
      expect(mgmtGroup.isShow).toBeUndefined()
      expect(mgmtGroup.idControl).toBeUndefined()
      expect(mgmtGroup.idBody).toBeUndefined()
      expect(mgmtGroup.selectionStyle).toBe('none')

      const mgmtGroupMenu = createListInScope({
        role: 'menu',
        roleItem: 'menuitem',
        iconArrowDown: 'arrow_down',
        list: [
          {
            index: 'grp',
            label: 'Group',
            type: 'group',
            value: [{ value: 'child1', label: 'Child 1' }]
          }
        ]
      })
      const mgmtMenuItem = mgmtGroupMenu.list.getItemManagementFormGroup(groupItem!, {
        isOpen: false,
        isShow: false,
        classes: {
          show: 'show',
          open: 'open',
          window: 'window',
          click: 'click',
          none: 'none',
          noneGlobal: 'none-global',
          close: 'close'
        },
        idControl: 'ctrl-2',
        idBody: 'body-2',
        binds: { id: 'ctrl-2' },
        open: false
      })
      expect(mgmtMenuItem.role).toBe('presentation')
      expect(mgmtMenuItem['aria-haspopup']).toBeUndefined()
      expect(mgmtMenuItem.id).toBeUndefined()
      mgmtGroupMenu.unmount()

      unmount()
    })

    it('propagates disabled, roleItem, keys, and group disabled resolution across all item builders', () => {
      ServerStorage.init(() => ({}))
      const onClickEmit = vi.fn()
      const { list, unmount } = createListInScope({
        disabled: true,
        roleItem: 'menuitem',
        list: [
          { value: 'plain', label: 'Plain' },
          { index: 'grp-1', type: 'group', label: 'Group', value: [{ value: 'sub', label: 'Sub' }] },
          { index: 'menu-1', type: 'menu', label: 'Menu', value: [{ value: 'sub-m', label: 'Sub M' }] }
        ]
      })

      expect(list.hasInstance('enabled')).toBe(false)
      expect(list.getItemDisabled({ value: 'a', label: 'A', type: 'item', index: 'a', disabled: false })).toBe(true)

      const itemBinds = list.getItem({ index: 'plain', type: 'item', value: 'plain', label: 'Plain' })
      ;(itemBinds.onClick as (event: MouseEvent, options?: Record<string, unknown>) => void)(
        new MouseEvent('click'),
        { value: 'plain', onClick: onClickEmit }
      )
      expect(list.hasInstance('enabled')).toBe(true)
      expect(onClickEmit).not.toHaveBeenCalled()
      expect(itemBinds.role).toBe('menuitem')
      expect(itemBinds.disabled).toBe(true)
      expect(itemBinds.key).toBe('plain')
      expect(itemBinds['data-item']).toBe(true)

      const groupBinds = list.getItemGroup({ index: 'grp-1', type: 'group', value: 'grp-1', label: 'Group' })
      expect(groupBinds.role).toBe('menuitem')
      expect(groupBinds.disabled).toBe(true)
      expect(groupBinds.key).toBe('grp-1')
      expect(groupBinds['data-item']).toBe(true)

      const menuBinds = list.getItemMenu({ index: 'menu-1', type: 'menu', value: 'menu-1', label: 'Menu' })
      expect(menuBinds.role).toBe('menuitem')
      expect(menuBinds.disabled).toBe(true)
      expect(menuBinds.key).toBe('menu-1')
      expect(menuBinds['data-item']).toBe(true)

      const managementMenuBinds = list.getItemManagementFormMenu(
        { index: 'menu-1', type: 'menu', value: 'menu-1', label: 'Menu' },
        false
      )
      expect(managementMenuBinds.role).toBe('menuitem')
      expect(managementMenuBinds.disabled).toBe(true)
      expect(managementMenuBinds.iconTrailing).toBeUndefined()

      unmount()
    })
  })

  describe('Control lifecycle and SSR isolation', () => {
    it('activates control on mount when control=true and cleans up watchers on unmount', async () => {
      ServerStorage.init(() => ({}))
      vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((callback) => {
        callback(0)
        return 1
      })
      vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

      const { list, unmount } = createListInScope({
        control: true,
        list: [{ value: 'one', label: 'One' }],
        selected: 'one'
      })

      await nextTick()
      expect(list.hasInstance('control')).toBe(true)
      expect(list.hasInstance('go')).toBe(true)

      unmount()
    })

    it('does not instantiate go or control on mount when control=true and disabled=true', async () => {
      ServerStorage.init(() => ({}))
      const { list, unmount } = createListInScope({
        control: true,
        disabled: true,
        list: [{ value: 'one', label: 'One' }],
        selected: 'one'
      })

      await nextTick()
      expect(list.hasInstance('control')).toBe(false)
      expect(list.hasInstance('go')).toBe(false)

      unmount()
    })

    it('isolates list IDs per ServerStorage context', () => {
      const storageA: Record<string, unknown> = {}
      const storageB: Record<string, unknown> = {}

      ServerStorage.init(() => storageA)
      const listA = createListInScope({ list: [{ value: '1', label: 'One' }] })
      const idA = listA.list.getItem(listA.list.list[0]!).listId

      ServerStorage.reset()
      ServerStorage.init(() => storageB)
      const listB = createListInScope({ list: [{ value: '1', label: 'One' }] })
      const idB = listB.list.getItem(listB.list.list[0]!).listId

      expect(idA).toBe(2)
      expect(idB).toBe(2)

      listA.unmount()
      listB.unmount()
    })
  })
})
