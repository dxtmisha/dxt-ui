// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { AreaInclude } from '../../../classes/AreaInclude'
import { getAreaValue } from '../../../functions/getAreaValue'
import { PageMain } from '../PageMain'
import type { PageMainProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

describe('PageMain (isolated class)', () => {
  describe('Standard functional requirements', () => {
    it('should eagerly instantiate AreaInclude during setup and provide reactive area context', async () => {
      const props = reactive<PageMainProps>({ area: 'page' })
      let pageMainInstance: PageMain | undefined

      const Child = defineComponent({
        setup() {
          return () => h('span', { class: 'child-area' }, getAreaValue() ?? 'undefined')
        }
      })

      const Parent = defineComponent({
        setup() {
          const element = ref<HTMLElement | undefined>(undefined)
          const naming = new DesignName('d1.pageMain')
          pageMainInstance = new PageMain(props, element, naming)

          return () => h('div', [h(Child)])
        }
      })

      const host = document.createElement('div')
      const app = createApp(Parent)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(pageMainInstance).toBeDefined()
      expect(pageMainInstance?.hasInstance('area')).toBe(true)
      expect(pageMainInstance?.i('area')).toBeInstanceOf(AreaInclude)
      expect(pageMainInstance?.isMounted.value).toBe(true)
      expect(pageMainInstance?.tag).toBe('main')
      expect(host.querySelector('.child-area')?.textContent).toBe('page')

      props.area = 'section'
      await nextTick()
      expect(host.querySelector('.child-area')?.textContent).toBe('section')

      props.area = undefined
      await nextTick()
      expect(host.querySelector('.child-area')?.textContent).toBe('undefined')
    })

    it('should resolve default and custom tag values', () => {
      const props = reactive<PageMainProps>({})
      let pageMainInstance: PageMain | undefined

      const Host = defineComponent({
        setup() {
          pageMainInstance = new PageMain(
            props,
            ref<HTMLElement | undefined>(undefined),
            new DesignName('d1.pageMain')
          )

          return () => h('div')
        }
      })

      const host = document.createElement('div')
      const app = createApp(Host)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(pageMainInstance?.tag).toBe('main')

      props.tag = 'section'
      expect(pageMainInstance?.tag).toBe('section')

      props.tag = ''
      expect(pageMainInstance?.tag).toBe('main')

      props.tag = '   '
      expect(pageMainInstance?.tag).toBe('main')
    })

    it('should support Dependency Injection via constructors override for AreaInclude', () => {
      const constructorSpy = vi.fn()

      class CustomAreaInclude extends AreaInclude {
        constructor(props: Readonly<PageMainProps>) {
          super(props)
          constructorSpy(props)
        }
      }

      let pageMainInstance: PageMain | undefined
      const props = reactive<PageMainProps>({ area: 'custom-area' })

      const Host = defineComponent({
        setup() {
          const element = ref<HTMLElement | undefined>(undefined)
          const naming = new DesignName('d1.pageMain')

          pageMainInstance = new PageMain(
            props,
            element,
            naming,
            undefined,
            undefined,
            undefined,
            { area: CustomAreaInclude }
          )

          return () => h('div')
        }
      })

      const host = document.createElement('div')
      const app = createApp(Host)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(constructorSpy).toHaveBeenCalledTimes(1)
      expect(constructorSpy).toHaveBeenCalledWith(props)
      expect(pageMainInstance?.hasInstance('area')).toBe(true)
      expect(pageMainInstance?.i('area')).toBeInstanceOf(CustomAreaInclude)
    })
  })

  describe('Boundary values, isolation, and lifecycle cleanup', () => {
    it('should isolate state across two independent PageMain instances', () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      let firstInstance: PageMain | undefined
      let secondInstance: PageMain | undefined

      const Child = defineComponent({
        props: {
          marker: {
            type: String,
            required: true
          }
        },
        setup(props) {
          return () => h('span', { class: props.marker }, getAreaValue() ?? 'none')
        }
      })

      const createBranch = (area: string, marker: string, onInit: (instance: PageMain) => void) => defineComponent({
        setup() {
          const instance = new PageMain(
            reactive<PageMainProps>({ area }),
            ref<HTMLElement | undefined>(undefined),
            new DesignName('d1.pageMain')
          )
          onInit(instance)

          return () => h('div', [h(Child, { marker })])
        }
      })

      const FirstBranch = createBranch('first', 'first-area', (instance) => {
        firstInstance = instance
      })
      const SecondBranch = createBranch('second', 'second-area', (instance) => {
        secondInstance = instance
      })

      const Host = defineComponent({
        setup() {
          return () => h('div', [h(FirstBranch), h(SecondBranch)])
        }
      })

      const host = document.createElement('div')
      const app = createApp(Host)
      app.mount(host)
      cleanups.push(() => app.unmount())

      expect(firstInstance?.hasInstance('area')).toBe(true)
      expect(secondInstance?.hasInstance('area')).toBe(true)
      expect(firstInstance?.i('area')).not.toBe(secondInstance?.i('area'))
      expect(host.querySelector('.first-area')?.textContent).toBe('first')
      expect(host.querySelector('.second-area')?.textContent).toBe('second')
      expect(warnSpy).not.toHaveBeenCalled()
    })

    it('should emit zero Vue warnings and clean up on unmount', async () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const props = reactive<PageMainProps>({ area: 'initial' })
      let mountState: PageMain | undefined

      const Host = defineComponent({
        setup() {
          mountState = new PageMain(
            props,
            ref<HTMLElement | undefined>(undefined),
            new DesignName('d1.pageMain')
          )

          return () => h('div')
        }
      })

      const host = document.createElement('div')
      const app = createApp(Host)
      app.mount(host)

      expect(mountState?.isMounted.value).toBe(true)
      expect(warnSpy).not.toHaveBeenCalled()

      app.unmount()

      props.area = 'after-unmount'
      await nextTick()
      expect(warnSpy).not.toHaveBeenCalled()
    })
  })
})
