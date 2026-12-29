// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createApp, defineComponent, effectScope, h, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MenuCountryList } from '../../MenuCountry'
import { InputCountry, type InputCountryConstructors } from '../InputCountry'
import { InputCountryItem } from '../InputCountryItem'
import type { InputCountryProps } from '../props'

describe('InputCountry (Unit)', () => {
  const naming = new DesignName('d1.inputCountry')

  describe('Lazy Initialization and DI Overrides', () => {
    it('should lazily skip optional dependencies until accessed and create form only when name is provided', () => {
      const container = document.createElement('div')
      let withoutNameInstance: InputCountry | undefined
      let withNameInstance: InputCountry | undefined

      const app = createApp(defineComponent({
        setup() {
          withoutNameInstance = new InputCountry(
            reactive<InputCountryProps>({ list: ['VN', 'US'] }),
            ref<HTMLElement | undefined>(),
            naming
          )
          withNameInstance = new InputCountry(
            reactive<InputCountryProps>({ name: 'country', list: ['VN', 'US'] }),
            ref<HTMLElement | undefined>(),
            naming
          )
          return () => h('div')
        }
      }))

      app.mount(container)

      expect(withoutNameInstance?.hasInstance('event')).toBe(true)
      expect(withoutNameInstance?.hasInstance('validation')).toBe(true)
      expect(withoutNameInstance?.hasInstance('form')).toBe(false)
      expect(withoutNameInstance?.hasInstance('flag')).toBe(false)
      expect(withoutNameInstance?.hasInstance('list')).toBe(false)
      expect(withoutNameInstance?.hasInstance('item')).toBe(false)
      expect(withNameInstance?.hasInstance('form')).toBe(true)

      app.unmount()
    })

    it('should allow overriding dependencies via constructors map', () => {
      const scope = effectScope()
      scope.run(() => {
        class CustomCountryList extends MenuCountryList {}
        class CustomCountryItem extends InputCountryItem {
          override get icon(): string {
            return 'custom-flag'
          }
        }

        const constructors: Partial<InputCountryConstructors> = {
          list: CustomCountryList,
          item: CustomCountryItem
        }

        const inputCountry = new InputCountry(
          reactive<InputCountryProps>({ value: 'VN', list: ['VN'] }),
          ref<HTMLElement | undefined>(),
          naming,
          undefined,
          undefined,
          undefined,
          constructors
        )

        expect(inputCountry.i('list')).toBeInstanceOf(CustomCountryList)
        expect(inputCountry.i('item')).toBeInstanceOf(CustomCountryItem)
        expect(inputCountry.i('field').binds.value.icon).toBe('custom-flag')
      })
      scope.stop()
    })
  })

  describe('Country List, Flag Icon Resolution and Defaults', () => {
    it('should populate menu binds with country items, search defaults, and visible window', () => {
      const scope = effectScope()
      scope.run(() => {
        const inputCountry = new InputCountry(
          reactive<InputCountryProps>({ list: ['VN', 'US', 'JP'], language: 'en' }),
          ref<HTMLElement | undefined>(),
          naming
        )

        const menuBinds = inputCountry.i('menu').binds.value
        const items = menuBinds.list as Array<Record<string, unknown>>

        expect(items).toHaveLength(3)
        expect(items.map(entry => entry.value)).toEqual(expect.arrayContaining(['VN', 'US', 'JP']))
        expect(menuBinds.showSearch).toBe(true)
        expect(menuBinds.filterMode).toBe(false)
        expect(menuBinds.highlightLengthStart).toBe(1)
        expect((menuBinds.windowAttrs as Record<string, unknown>)?.hide).toBe(false)
      })
      scope.stop()
    })

    it('should resolve selected country flag icon and spaceValue for single selection', () => {
      const scope = effectScope()
      scope.run(() => {
        const props = reactive<InputCountryProps>({
          list: ['VN', 'US'],
          language: 'en',
          value: 'VN'
        })

        const inputCountry = new InputCountry(
          props,
          ref<HTMLElement | undefined>(),
          naming
        )

        expect(inputCountry.i('item').icon).toBe('f-vn')
        expect(inputCountry.i('field').binds.value.icon).toBe('f-vn')
        expect(inputCountry.i('field').binds.value.spaceValue).toBe('Vietnam')

        // Disable flag icon via iconShow: false
        props.iconShow = false
        expect(inputCountry.i('item').icon).toBeUndefined()
        expect(inputCountry.i('field').binds.value.icon).toBeUndefined()

        // Preserve fallback props.icon when iconShow is false or value is empty
        props.icon = 'public'
        expect(inputCountry.i('field').binds.value.icon).toBe('public')

        props.iconShow = true
        expect(inputCountry.i('field').binds.value.icon).toBe('f-vn')

        inputCountry.i('value').clear()
        expect(inputCountry.i('item').icon).toBeUndefined()
        expect(inputCountry.i('field').binds.value.icon).toBe('public')
      })
      scope.stop()
    })

    it('should not override Field leading icon or instantiate item in multiple selection mode', () => {
      const scope = effectScope()
      scope.run(() => {
        const inputCountry = new InputCountry(
          reactive<InputCountryProps>({
            list: ['VN', 'US'],
            multiple: true,
            value: ['VN', 'US'],
            icon: 'public'
          }),
          ref<HTMLElement | undefined>(),
          naming
        )

        expect(inputCountry.i('field').binds.value.icon).toBe('public')
        expect(inputCountry.i('field').binds.value.spaceValue).toBeUndefined()
        expect(inputCountry.hasInstance('item')).toBe(false)
        expect(inputCountry.i('item').selectedItem.value).toBeUndefined()
        expect(inputCountry.i('item').icon).toBeUndefined()
      })
      scope.stop()
    })

    it('should resolve nested multi-code country items when showPhoneCode is enabled', () => {
      const scope = effectScope()
      scope.run(() => {
        const inputCountry = new InputCountry(
          reactive<InputCountryProps>({
            list: ['DO', 'VN'],
            language: 'en',
            showPhoneCode: true,
            value: 'DO'
          }),
          ref<HTMLElement | undefined>(),
          naming
        )

        expect(inputCountry.i('item').icon).toBe('f-do')
        expect(inputCountry.i('field').binds.value.icon).toBe('f-do')
        expect(inputCountry.i('item').label).toBeTruthy()
      })
      scope.stop()
    })

    it('should restore the full country list when list prop is empty', () => {
      const scope = effectScope()
      scope.run(() => {
        const inputCountry = new InputCountry(
          reactive<InputCountryProps>({ list: [] }),
          ref<HTMLElement | undefined>(),
          naming
        )

        const items = inputCountry.i('menu').binds.value.list as Array<Record<string, unknown>>
        expect(items.length).toBeGreaterThan(10)
      })
      scope.stop()
    })
  })
})
