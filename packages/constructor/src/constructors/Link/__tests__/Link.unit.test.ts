// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { LabelInclude } from '../../../classes/LabelInclude'
import type { LabelProps } from '../../../types/labelTypes'
import { IconTrailingInclude, type IconTrailingPropsInclude } from '../../Icon'
import type { SkeletonPropsInclude } from '../../Skeleton'
import { Link, type LinkConstructors } from '../Link'
import type { LinkPropsBasic } from '../props'

/**
 * Inspectable subclass of Link exposing internal lazy-instantiated instances.
 *
 * Проверяемый подкласс Link, предоставляющий доступ к внутренним лениво созданным экземплярам.
 */
class InspectableLink extends Link {
  /**
   * Returns internal instances map for lazy-evaluation verification.
   *
   * Возвращает внутреннюю карту экземпляров для проверки ленивой инициализации.
   * @returns instantiated constructors map / карта созданных экземпляров конструкторов
   */
  get instantiatedItems(): Partial<Record<keyof LinkConstructors, unknown>> {
    return this.instances
  }
}

describe('Link (unit)', () => {
  const naming = new DesignName('d1.link')
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should bind button role, tabindex 0, and keydown when href and to are absent', () => {
      const scope = effectScope()
      cleanups.push(() => scope.stop())
      const element = ref<HTMLAnchorElement>()
      const props: LinkPropsBasic = reactive({
        label: 'Action link',
        value: 'action-value'
      })

      scope.run(() => {
        const link = new Link(props, element, naming)

        expect(link.aria).toEqual({
          tabindex: '0',
          role: 'button'
        })
        expect(link.binds.href).toBeUndefined()
        expect(link.binds['data-value']).toBe('action-value')
        expect(typeof link.eventList.onClick).toBe('function')
        expect(typeof link.eventList.onKeydown).toBe('function')
      })
    })

    it('should omit role, tabindex, and onKeydown when href or to is provided', () => {
      const scope = effectScope()
      cleanups.push(() => scope.stop())
      const element = ref<HTMLAnchorElement>()
      const props: LinkPropsBasic = reactive({
        href: 'https://example.com',
        ariaLabel: 'Open example'
      })

      scope.run(() => {
        const link = new Link(props, element, naming)

        expect(link.aria).toEqual({
          'aria-label': 'Open example'
        })
        expect(link.binds.href).toBe('https://example.com')
        expect(link.binds.role).toBeUndefined()
        expect(link.binds.tabindex).toBeUndefined()
        expect(link.eventList.onKeydown).toBeUndefined()
      })
    })

    it('should omit href and apply disabled/readonly ARIA attributes properly', () => {
      const scope = effectScope()
      cleanups.push(() => scope.stop())
      const element = ref<HTMLAnchorElement>()
      const props: LinkPropsBasic = reactive({
        href: 'https://example.com',
        disabled: true
      })

      scope.run(() => {
        const link = new Link(props, element, naming)

        expect(link.binds.href).toBeUndefined()
        expect(link.aria).toEqual({
          'role': 'link',
          'aria-disabled': 'true',
          'tabindex': '-1'
        })

        props.disabled = false
        props.readonly = true

        expect(link.binds.href).toBeUndefined()
        expect(link.aria).toEqual({
          'role': 'link',
          'aria-disabled': 'true',
          'tabindex': '0'
        })

        props.disabled = true
        expect(link.aria).toEqual({
          'role': 'link',
          'aria-disabled': 'true',
          'tabindex': '-1'
        })
      })
    })

    it('should handle disabled and readonly button-role links', () => {
      const scope = effectScope()
      cleanups.push(() => scope.stop())
      const element = ref<HTMLAnchorElement>()
      const props: LinkPropsBasic = reactive({
        readonly: true
      })

      scope.run(() => {
        const link = new Link(props, element, naming)

        expect(link.aria).toEqual({
          'tabindex': '0',
          'role': 'button',
          'aria-disabled': 'true'
        })

        props.disabled = true
        expect(link.aria).toEqual({
          'tabindex': '-1',
          'role': 'button',
          'aria-disabled': 'true'
        })
      })
    })

    it('should compute static anchor class and dynamic icon status class', () => {
      const scope = effectScope()
      cleanups.push(() => scope.stop())
      const element = ref<HTMLAnchorElement>()
      const props: LinkPropsBasic = reactive({})

      scope.run(() => {
        const link = new Link(props, element, naming)

        expect(link.classes).toEqual({
          'd1-link--icon': false,
          'd1-a--static': true
        })

        props.icon = 'arrow_back'
        expect(link.classes).toEqual({
          'd1-link--icon': true,
          'd1-a--static': true
        })

        props.icon = undefined
        props.iconTrailing = 'arrow_forward'
        expect(link.classes).toEqual({
          'd1-link--icon': false,
          'd1-a--static': true
        })
      })
    })
  })

  describe('Lazy instantiation and Dependency Injection', () => {
    it('should keep optional icon and label helpers uninstantiated until needed', () => {
      const scope = effectScope()
      cleanups.push(() => scope.stop())
      const element = ref<HTMLAnchorElement>()
      const props: LinkPropsBasic = reactive({
        href: '/docs'
      })

      scope.run(() => {
        const link = new InspectableLink(props, element, naming)

        expect(link.classes['d1-link--icon']).toBe(false)
        expect(link.instantiatedItems.icon).toBeUndefined()
        expect(link.instantiatedItems.label).toBeUndefined()

        props.icon = 'book'
        expect(link.classes['d1-link--icon']).toBe(true)
        expect(link.instantiatedItems.icon).toBeInstanceOf(IconTrailingInclude)
        expect(link.instantiatedItems.label).toBeUndefined()

        props.label = 'Docs'
        expect(link.callInstance('label', item => item.is, false)).toBe(true)
        expect(link.instantiatedItems.label).toBeInstanceOf(LabelInclude)
      })
    })

    it('should support dependency constructor overrides via DI', () => {
      const scope = effectScope()
      cleanups.push(() => scope.stop())
      const element = ref<HTMLAnchorElement>()
      const props: LinkPropsBasic = reactive({
        icon: 'star',
        label: 'Custom'
      })
      const customIconRender = vi.fn(() => [])

      class CustomIconInclude<
        Props extends IconTrailingPropsInclude = IconTrailingPropsInclude
      > extends IconTrailingInclude<Props> {
        override readonly render = customIconRender
      }

      class CustomLabelInclude<
        Props extends LabelProps & SkeletonPropsInclude = LabelProps & SkeletonPropsInclude
      > extends LabelInclude<Props> {
        override get is(): boolean {
          return true
        }
      }

      scope.run(() => {
        const link = new Link(
          props,
          element,
          naming,
          undefined,
          undefined,
          undefined,
          {
            icon: CustomIconInclude,
            label: CustomLabelInclude
          }
        )

        expect(link.callInstance('icon', item => item.render(), [])).toEqual([])
        expect(customIconRender).toHaveBeenCalledTimes(1)
        expect(link.callInstance('label', item => item.is, false)).toBe(true)
      })
    })
  })
})
