// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { LabelInclude } from '../../../classes/LabelInclude'
import { TextInclude } from '../../../classes/TextInclude'
import type { LabelProps } from '../../../types/labelTypes'
import {
  IconInclude,
  IconLiteInclude,
  type IconLitePropsInclude,
  type IconPropsInclude
} from '../../Icon'
import { SkeletonInclude, type SkeletonPropsInclude } from '../../Skeleton'
import { Tag } from '../Tag'
import type { TagProps } from '../props'
import type { TagComponents } from '../types'
import { MockIcon } from './testComponents'

describe('Tag (Logic Orchestrator)', () => {
  const naming = new DesignName('d1.tag')

  afterEach(() => {
    TextInclude.initText({ close: 'Close' })
    vi.restoreAllMocks()
  })

  describe('Lazy instantiation and Dependency Injection', () => {
    it('does not instantiate optional helpers for a plain static tag', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({})

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        expect(tag.tag).toBe('span')
        expect(tag.aria).toEqual({})
        expect(tag.binds).toEqual({})
        expect(tag.classes).toEqual({})

        expect(tag.hasInstance('enabled')).toBe(false)
        expect(tag.hasInstance('icon')).toBe(false)
        expect(tag.hasInstance('iconClose')).toBe(false)
        expect(tag.hasInstance('label')).toBe(false)
        expect(tag.hasInstance('skeleton')).toBe(false)
        expect(tag.hasInstance('text')).toBe(false)
      })

      scope.stop()
    })

    it('supports constructors DI overrides for every dependency', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({
        icon: 'star',
        iconClose: 'close',
        closable: true,
        label: 'Featured',
        isSkeleton: true
      })

      class CustomEnabledInclude extends EnabledInclude {}
      class CustomIconInclude<
        Props extends IconPropsInclude = IconPropsInclude
      > extends IconInclude<Props> {}
      class CustomIconLiteInclude<
        Props extends IconLitePropsInclude = IconLitePropsInclude
      > extends IconLiteInclude<Props> {}
      class CustomLabelInclude<
        Props extends LabelProps & SkeletonPropsInclude = LabelProps & SkeletonPropsInclude
      > extends LabelInclude<Props> {}
      class CustomSkeletonInclude extends SkeletonInclude {}
      class CustomTextInclude extends TextInclude {}

      scope.run(() => {
        const tag = new Tag(
          props,
          element,
          naming,
          undefined,
          undefined,
          undefined,
          {
            enabled: CustomEnabledInclude,
            icon: CustomIconInclude,
            iconClose: CustomIconLiteInclude,
            label: CustomLabelInclude,
            skeleton: CustomSkeletonInclude,
            text: CustomTextInclude
          }
        )

        expect(tag.i('enabled')).toBeInstanceOf(CustomEnabledInclude)
        expect(tag.i('icon')).toBeInstanceOf(CustomIconInclude)
        expect(tag.i('iconClose')).toBeInstanceOf(CustomIconLiteInclude)
        expect(tag.i('label')).toBeInstanceOf(CustomLabelInclude)
        expect(tag.i('skeleton')).toBeInstanceOf(CustomSkeletonInclude)
        expect(tag.i('text')).toBeInstanceOf(CustomTextInclude)
      })

      scope.stop()
    })
  })

  describe('tag getter fallback', () => {
    it.each([
      { input: undefined, expected: 'span', label: 'undefined' },
      { input: '', expected: 'span', label: 'empty string' },
      { input: '   ', expected: 'span', label: 'whitespace string' },
      { input: 'div', expected: 'div', label: 'div' },
      { input: '  section  ', expected: 'section', label: 'padded section' },
      { input: 'li', expected: 'li', label: 'li' }
    ])('resolves tag=$label to "$expected"', ({ input, expected }) => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({ tag: input })

      scope.run(() => {
        const tag = new Tag(props, element, naming)
        expect(tag.tag).toBe(expected)
      })

      scope.stop()
    })
  })

  describe('aria and binds', () => {
    it('omits role and aria-label when ariaLabel is missing, empty, or whitespace-only', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({})

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        expect(tag.aria).toEqual({})
        expect(tag.binds).toEqual({})

        props.ariaLabel = ''
        expect(tag.aria).toEqual({})

        props.ariaLabel = '   '
        expect(tag.aria).toEqual({})
      })

      scope.stop()
    })

    it('assigns role="img" for non-closable and role="group" for closable generic tags when ariaLabel is provided', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({
        ariaLabel: '  Status: In stock  '
      })

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        // Default generic tag: span, non-closable -> role="img"
        expect(tag.aria).toEqual({
          'role': 'img',
          'aria-label': 'Status: In stock'
        })
        expect(tag.binds).toEqual(tag.aria)

        // Closable on span -> role="group"
        props.closable = true
        expect(tag.aria).toEqual({
          'role': 'group',
          'aria-label': 'Status: In stock'
        })

        // Case-insensitive generic tag: DIV
        props.tag = '  DIV  '
        expect(tag.aria).toEqual({
          'role': 'group',
          'aria-label': 'Status: In stock'
        })

        props.closable = false
        expect(tag.aria).toEqual({
          'role': 'img',
          'aria-label': 'Status: In stock'
        })
      })

      scope.stop()
    })

    it('omits role on semantic non-generic tags while preserving trimmed aria-label', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({
        tag: 'section',
        ariaLabel: '  Sale badge  ',
        closable: true
      })

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        expect(tag.aria).toEqual({ 'aria-label': 'Sale badge' })

        props.tag = 'li'
        props.closable = false
        expect(tag.aria).toEqual({ 'aria-label': 'Sale badge' })
      })

      scope.stop()
    })

    it('returns aria-hidden="true" when hide is true without instantiating enabled', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({
        hide: true,
        ariaLabel: 'Hidden tag',
        closable: true
      })

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        expect(tag.aria).toEqual({ 'aria-hidden': 'true' })
        expect(tag.binds).toEqual({ 'aria-hidden': 'true' })
        expect(tag.hasInstance('enabled')).toBe(false)
      })

      scope.stop()
    })
  })

  describe('getCloseBinds() and TextInclude localization', () => {
    it('builds button bindings for enabled, disabled, readonly, and combined disabled+readonly states', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({ closable: true })

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        // Active state
        expect(tag.getCloseBinds()).toEqual({
          'type': 'button',
          'disabled': undefined,
          'aria-label': 'Close',
          'onClick': tag.onClose
        })
        expect('aria-disabled' in tag.getCloseBinds()).toBe(false)

        // Disabled state: native disabled attribute, no redundant aria-disabled
        props.disabled = true
        expect(tag.getCloseBinds()).toEqual({
          'type': 'button',
          'disabled': true,
          'aria-label': 'Close',
          'onClick': tag.onClose
        })
        expect('aria-disabled' in tag.getCloseBinds()).toBe(false)

        // Combined disabled + readonly: native disabled wins, still no aria-disabled
        props.readonly = true
        expect(tag.getCloseBinds()).toEqual({
          'type': 'button',
          'disabled': true,
          'aria-label': 'Close',
          'onClick': tag.onClose
        })
        expect('aria-disabled' in tag.getCloseBinds()).toBe(false)

        // Readonly only: focusable button with aria-disabled="true"
        props.disabled = false
        expect(tag.getCloseBinds()).toEqual({
          'type': 'button',
          'disabled': undefined,
          'aria-disabled': 'true',
          'aria-label': 'Close',
          'onClick': tag.onClose
        })
      })

      scope.stop()
    })

    it('resolves close aria-label from local textClose prop, function getter, and global TextInclude', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({ closable: true })

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        expect(tag.getCloseBinds()['aria-label']).toBe('Close')

        TextInclude.initText({ close: 'Закрыть' })
        expect(tag.getCloseBinds()['aria-label']).toBe('Закрыть')

        props.textClose = 'Remove filter'
        expect(tag.getCloseBinds()['aria-label']).toBe('Remove filter')

        props.textClose = () => 'Dismiss label'
        expect(tag.getCloseBinds()['aria-label']).toBe('Dismiss label')

        props.textClose = ''
        expect(tag.getCloseBinds()['aria-label']).toBe('Закрыть')
      })

      scope.stop()
    })
  })

  describe('onClose handler', () => {
    it('stops event propagation and emits close with the MouseEvent payload when enabled', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({ closable: true })
      const emits = vi.fn()

      scope.run(() => {
        const tag = new Tag(props, element, naming, undefined, undefined, emits)
        const event = new MouseEvent('click', { bubbles: true })
        const stopPropagation = vi.spyOn(event, 'stopPropagation')

        tag.onClose(event)

        expect(stopPropagation).toHaveBeenCalledTimes(1)
        expect(emits).toHaveBeenCalledTimes(1)
        expect(emits).toHaveBeenCalledWith('close', event)
      })

      scope.stop()
    })

    it('blocks close emission when disabled or readonly while still stopping propagation', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({ closable: true, disabled: true })
      const emits = vi.fn()

      scope.run(() => {
        const tag = new Tag(props, element, naming, undefined, undefined, emits)

        const disabledEvent = new MouseEvent('click', { bubbles: true })
        const disabledStop = vi.spyOn(disabledEvent, 'stopPropagation')
        tag.onClose(disabledEvent)
        expect(disabledStop).toHaveBeenCalledTimes(1)
        expect(emits).not.toHaveBeenCalled()

        props.disabled = false
        props.readonly = true
        const readonlyEvent = new MouseEvent('click', { bubbles: true })
        const readonlyStop = vi.spyOn(readonlyEvent, 'stopPropagation')
        tag.onClose(readonlyEvent)
        expect(readonlyStop).toHaveBeenCalledTimes(1)
        expect(emits).not.toHaveBeenCalled()

        props.readonly = false
        const activeEvent = new MouseEvent('click', { bubbles: true })
        tag.onClose(activeEvent)
        expect(emits).toHaveBeenCalledTimes(1)
        expect(emits).toHaveBeenCalledWith('close', activeEvent)
      })

      scope.stop()
    })
  })

  describe('Reactive iconClose (IconLiteInclude)', () => {
    it('keeps iconClose uninstantiated when not closable or iconClose is empty/whitespace/empty object', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const components = new DesignComponents<TagComponents, TagProps>({ icon: MockIcon })
      const props = reactive<TagProps>({ closable: false, iconClose: 'close' })

      scope.run(() => {
        const tag = new Tag(props, element, naming, components)

        expect(tag.callInstanceArray('iconClose', item => item.renderIcon())).toEqual([])
        expect(tag.hasInstance('iconClose')).toBe(false)

        props.closable = true
        props.iconClose = ''
        expect(tag.callInstanceArray('iconClose', item => item.renderIcon())).toEqual([])
        expect(tag.hasInstance('iconClose')).toBe(false)

        props.iconClose = '   '
        expect(tag.callInstanceArray('iconClose', item => item.renderIcon())).toEqual([])
        expect(tag.hasInstance('iconClose')).toBe(false)

        props.iconClose = {}
        expect(tag.callInstanceArray('iconClose', item => item.renderIcon())).toEqual([])
        expect(tag.hasInstance('iconClose')).toBe(false)
      })

      scope.stop()
    })

    it('reactively updates and clears iconClose after instantiation via IconLiteInclude', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const components = new DesignComponents<TagComponents, TagProps>({ icon: MockIcon })
      const props = reactive<TagProps>({ closable: true, iconClose: 'close' })

      scope.run(() => {
        const tag = new Tag(props, element, naming, components)

        expect(tag.callInstanceArray('iconClose', item => item.renderIcon())).toHaveLength(1)
        expect(tag.hasInstance('iconClose')).toBe(true)
        expect(tag.i('iconClose')).toBeInstanceOf(IconLiteInclude)
        expect(tag.i('iconClose').iconBind.icon).toBe('close')
        expect(tag.i('iconClose').iconBind.animationType).toBeUndefined()

        props.iconClose = { icon: 'cancel' }
        expect(tag.i('iconClose').isIcon()).toBe(true)
        expect(tag.i('iconClose').iconBind.icon).toBe('cancel')

        props.iconClose = '   '
        expect(tag.i('iconClose').isIcon()).toBe(false)
        expect(tag.callInstanceArray('iconClose', item => item.renderIcon())).toEqual([])

        props.iconClose = {}
        expect(tag.i('iconClose').isIcon()).toBe(false)

        props.iconClose = 'clear'
        expect(tag.i('iconClose').isIcon()).toBe(true)
        expect(tag.i('iconClose').iconBind.icon).toBe('clear')
      })

      scope.stop()
    })
  })

  describe('Skeleton classes', () => {
    it('lazily instantiates SkeletonInclude and toggles skeleton class reactively', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TagProps>({ label: 'Loading' })

      scope.run(() => {
        const tag = new Tag(props, element, naming)

        expect(tag.classes).toEqual({})
        expect(tag.hasInstance('skeleton')).toBe(false)

        props.isSkeleton = true
        expect(tag.classes).toEqual({ 'd1-skeleton__background': true })
        expect(tag.hasInstance('skeleton')).toBe(true)

        props.isSkeleton = false
        expect(tag.classes).toEqual({})
      })

      scope.stop()
    })
  })
})
