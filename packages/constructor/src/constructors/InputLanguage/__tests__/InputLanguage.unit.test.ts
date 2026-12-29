// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createApp, defineComponent, effectScope, h, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import type { InputCountryConstructors } from '../../InputCountry'
import { MenuLanguageList } from '../../MenuLanguage'
import { InputLanguage } from '../InputLanguage'
import type { InputLanguageProps } from '../props'

describe('InputLanguage (Unit)', () => {
  const naming = new DesignName('d1.inputLanguage')

  describe('Inheritance, Lazy Initialization and DI Overrides', () => {
    it('should use MenuLanguageList by default and lazily instantiate form only when name is provided', () => {
      const container = document.createElement('div')
      let withoutNameInstance: InputLanguage | undefined
      let withNameInstance: InputLanguage | undefined

      const app = createApp(defineComponent({
        setup() {
          withoutNameInstance = new InputLanguage(
            reactive<InputLanguageProps>({ list: ['en', 'vi', 'ru'] }),
            ref<HTMLElement | undefined>(),
            naming
          )
          withNameInstance = new InputLanguage(
            reactive<InputLanguageProps>({ name: 'language', list: ['en', 'vi', 'ru'] }),
            ref<HTMLElement | undefined>(),
            naming
          )
          return () => h('div')
        }
      }))

      app.mount(container)

      expect(withoutNameInstance?.hasInstance('form')).toBe(false)
      expect(withoutNameInstance?.hasInstance('list')).toBe(false)
      expect(withoutNameInstance?.i('list')).toBeInstanceOf(MenuLanguageList)
      expect(withNameInstance?.hasInstance('form')).toBe(true)

      app.unmount()
    })

    it('should allow overriding list constructor via constructors map', () => {
      const scope = effectScope()
      scope.run(() => {
        class CustomLanguageList extends MenuLanguageList {}

        const constructors: Partial<InputCountryConstructors> = {
          list: CustomLanguageList
        }

        const inputLanguage = new InputLanguage(
          reactive<InputLanguageProps>({ list: ['en', 'vi'] }),
          ref<HTMLElement | undefined>(),
          naming,
          undefined,
          undefined,
          undefined,
          constructors
        )

        expect(inputLanguage.i('list')).toBeInstanceOf(CustomLanguageList)
      })
      scope.stop()
    })
  })

  describe('Language List, Search Metadata and Flag Icon', () => {
    it('should populate searchable language items and resolve selected language flag icon', () => {
      const scope = effectScope()
      scope.run(() => {
        const props = reactive<InputLanguageProps>({
          list: ['en', 'vi', 'ru'],
          language: 'en',
          value: 'vi'
        })

        const inputLanguage = new InputLanguage(
          props,
          ref<HTMLElement | undefined>(),
          naming
        )

        const items = inputLanguage.i('menu').binds.value.list as Array<Record<string, unknown>>
        const vietnameseItem = items.find(entry => entry.value === 'vi')

        expect(items).toHaveLength(3)
        expect(vietnameseItem).toBeDefined()
        expect(String(vietnameseItem?.search ?? '')).toContain('vi')
        expect(String(vietnameseItem?.search ?? '')).toContain('Tiếng Việt')
        expect(inputLanguage.i('item').icon).toBe('f-vn')
        expect(inputLanguage.i('field').binds.value.icon).toBe('f-vn')

        props.iconShow = false
        expect(inputLanguage.i('field').binds.value.icon).toBeUndefined()
      })
      scope.stop()
    })

    it('should restore the full language list when list prop is empty', () => {
      const scope = effectScope()
      scope.run(() => {
        const inputLanguage = new InputLanguage(
          reactive<InputLanguageProps>({ list: [] }),
          ref<HTMLElement | undefined>(),
          naming
        )

        const items = inputLanguage.i('menu').binds.value.list as Array<Record<string, unknown>>
        expect(items.length).toBeGreaterThan(3)
      })
      scope.stop()
    })
  })
})
