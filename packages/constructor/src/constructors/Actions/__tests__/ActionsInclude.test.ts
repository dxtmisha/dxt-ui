// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ActionsInclude } from '../ActionsInclude'
import type { EventClickValue } from '../../../types/eventClickTypes'
import type { ActionsEmitsInclude, ActionsPropsInclude } from '../basicTypes'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('ActionsInclude (Embedding Helper)', () => {
  const naming = new DesignName('d1.modal')

  describe('Static is()', () => {
    it('should return false for undefined, empty props and empty lists', () => {
      expect(ActionsInclude.is()).toBe(false)
      expect(ActionsInclude.is({})).toBe(false)
      expect(ActionsInclude.is({ actionsList: [], actionsSecondary: [] })).toBe(false)
      expect(ActionsInclude.is({ actionsAttrs: { list: [], listSecondary: [] } })).toBe(false)
    })

    it('should return true when actions are in actionsList, actionsSecondary or actionsAttrs', () => {
      expect(ActionsInclude.is({ actionsList: [{ label: 'OK' }] })).toBe(true)
      expect(ActionsInclude.is({ actionsSecondary: [{ label: 'Cancel' }] })).toBe(true)
      expect(ActionsInclude.is({ actionsAttrs: { list: [{ label: 'OK' }] } })).toBe(true)
      expect(ActionsInclude.is({ actionsAttrs: { listSecondary: [{ label: 'Cancel' }] } })).toBe(true)
    })

    it('should return false when actionsHide is enabled even if actions are present', () => {
      expect(ActionsInclude.is({ actionsHide: true, actionsList: [{ label: 'OK' }] })).toBe(false)
      expect(ActionsInclude.is({ actionsHide: true, actionsSecondary: [{ label: 'Cancel' }] })).toBe(false)
      expect(ActionsInclude.is({ actionsHide: true, actionsAttrs: { list: [{ label: 'OK' }] } })).toBe(false)
      expect(ActionsInclude.is({ actionsHide: true, actionsAttrs: { listSecondary: [{ label: 'Cancel' }] } })).toBe(false)
    })
  })

  describe('Static isSecondary()', () => {
    it('should return false when secondary actions are missing or empty', () => {
      expect(ActionsInclude.isSecondary()).toBe(false)
      expect(ActionsInclude.isSecondary({})).toBe(false)
      expect(ActionsInclude.isSecondary({ actionsList: [{ label: 'OK' }] })).toBe(false)
      expect(ActionsInclude.isSecondary({ actionsSecondary: [] })).toBe(false)
      expect(ActionsInclude.isSecondary({ actionsAttrs: { listSecondary: [] } })).toBe(false)
      expect(ActionsInclude.isSecondary({
        actionsSecondary: [],
        actionsAttrs: { listSecondary: [{ label: 'Fallback' }] }
      })).toBe(false)
    })

    it('should return true when actionsSecondary or actionsAttrs.listSecondary is non-empty', () => {
      expect(ActionsInclude.isSecondary({ actionsSecondary: [{ label: 'Cancel' }] })).toBe(true)
      expect(ActionsInclude.isSecondary({ actionsAttrs: { listSecondary: [{ label: 'Cancel' }] } })).toBe(true)
    })
  })

  describe('Static getSkeletonProps()', () => {
    it('should mark the buttons of both lists without changing the source lists', () => {
      const actionsList = [{ label: 'OK' }]
      const result = ActionsInclude.getSkeletonProps({
        actionsList,
        actionsAttrs: {
          listSecondary: [{ label: 'Cancel' }],
          buttonAttrs: { primary: true }
        }
      })

      expect(result.actionsList).toEqual([{ label: 'OK', isSkeleton: true }])
      expect(result.actionsSecondary).toEqual([{ label: 'Cancel', isSkeleton: true }])
      expect(result.actionsAttrs?.buttonAttrs).toEqual({ primary: true })
      expect(actionsList).toEqual([{ label: 'OK' }])
    })

    it('should leave missing lists undefined and keep actionsHide', () => {
      const result = ActionsInclude.getSkeletonProps({ actionsHide: true })

      expect(result.actionsHide).toBe(true)
      expect(result.actionsList).toBeUndefined()
      expect(result.actionsSecondary).toBeUndefined()
    })
  })

  describe('Visibility logic (is getter)', () => {
    it('should return false when props are undefined, empty, or contain empty arrays', () => {
      const includeUndefined = new ActionsInclude(undefined, naming)
      expect(includeUndefined.is).toBe(false)

      const includeEmpty = new ActionsInclude(reactive<ActionsPropsInclude>({}), naming)
      expect(includeEmpty.is).toBe(false)

      const includeEmptyArrays = new ActionsInclude(
        reactive<ActionsPropsInclude>({
          actionsList: [],
          actionsSecondary: []
        }),
        naming
      )
      expect(includeEmptyArrays.is).toBe(false)
    })

    it('should return true when actionsList is provided in props', () => {
      const props: ActionsPropsInclude = reactive({
        actionsList: [{ label: 'OK' }]
      })
      const include = new ActionsInclude(props, naming)

      expect(include.is).toBe(true)
    })

    it('should return true when actionsSecondary is provided in props', () => {
      const props: ActionsPropsInclude = reactive({
        actionsSecondary: [{ label: 'Cancel' }]
      })
      const include = new ActionsInclude(props, naming)

      expect(include.is).toBe(true)
    })

    it('should return false when actionsHide is true even if lists are present', () => {
      const props: ActionsPropsInclude = reactive({
        actionsHide: true,
        actionsList: [{ label: 'Confirm' }],
        actionsSecondary: [{ label: 'Dismiss' }]
      })
      const include = new ActionsInclude(props, naming)

      expect(include.is).toBe(false)
    })

    it('should reactively track visibility and bindings when props are passed as a getter function', async () => {
      const listRef = ref<ActionsPropsInclude['actionsList']>()
      const hideRef = ref(false)
      const include = new ActionsInclude(
        () => ({
          actionsHide: hideRef.value,
          actionsList: listRef.value
        }),
        naming
      )

      expect(include.is).toBe(false)

      listRef.value = [{ label: 'Apply' }]
      await nextTick()
      expect(include.is).toBe(true)
      expect(include.binds.value.list).toEqual([{ label: 'Apply' }])

      hideRef.value = true
      await nextTick()
      expect(include.is).toBe(false)
    })
  })

  describe('Bindings resolution (toBinds)', () => {
    it('should resolve and forward action lists and attach onClick handler', () => {
      const props: ActionsPropsInclude = reactive({
        actionsList: [{ label: 'Primary Action' }],
        actionsSecondary: [{ label: 'Secondary Action' }]
      })
      const include = new ActionsInclude(props, naming)

      const binds = include.binds.value
      expect(binds.list).toEqual([{ label: 'Primary Action' }])
      expect(binds.listSecondary).toEqual([{ label: 'Secondary Action' }])
      expect(typeof binds.onClick).toBe('function')
    })

    it('should prefer actionsList / actionsSecondary from props over existing binds and support extra', () => {
      const props: ActionsPropsInclude = reactive({
        actionsList: [{ label: 'Overridden Primary' }],
        actionsSecondary: [{ label: 'Overridden Secondary' }],
        actionsAttrs: {
          list: [{ label: 'Old Primary' }],
          listSecondary: [{ label: 'Old Secondary' }]
        }
      })
      const include = new ActionsInclude(props, naming)

      const binds = include.binds.value
      expect(binds.list).toEqual([{ label: 'Overridden Primary' }])
      expect(binds.listSecondary).toEqual([{ label: 'Overridden Secondary' }])

      const extraOnly = new ActionsInclude(
        reactive<ActionsPropsInclude>({}),
        naming,
        undefined,
        { list: [{ label: 'From Extra' }] }
      )
      expect(extraOnly.is).toBe(true)
      expect(extraOnly.binds.value.list).toEqual([{ label: 'From Extra' }])

      const attrsOnly = new ActionsInclude(
        reactive<ActionsPropsInclude>({
          actionsAttrs: {
            list: [{ label: 'From Attrs' }],
            listSecondary: [{ label: 'From Attrs Secondary' }]
          }
        }),
        naming
      )
      expect(attrsOnly.is).toBe(true)
      expect(attrsOnly.binds.value.list).toEqual([{ label: 'From Attrs' }])
      expect(attrsOnly.binds.value.listSecondary).toEqual([{ label: 'From Attrs Secondary' }])
    })
  })

  describe('Event forwarding and mergeProps composition', () => {
    it('should emit "actions" and "actionsLite" on parent emitter and compose actionsAttrs.onClick', () => {
      const onEmits = vi.fn()
      const customAttrsClick = vi.fn()
      const props: ActionsPropsInclude = reactive({
        actionsAttrs: {
          onClick: customAttrsClick
        },
        actionsList: [{ label: 'Clickable' }]
      })
      const include = new ActionsInclude(
        props,
        naming,
        undefined,
        undefined,
        undefined,
        (type: keyof ActionsEmitsInclude, ...args: any[]) => onEmits(type, ...args)
      )

      const mouseEvent = new MouseEvent('click')
      const payload: EventClickValue = {
        type: 'click',
        value: 'item-1',
        detail: { key: 'test-detail' }
      }

      const boundOnClick = include.binds.value.onClick
      if (Array.isArray(boundOnClick)) {
        boundOnClick.forEach(handler => handler(mouseEvent, payload))
      } else {
        (boundOnClick as ((event: MouseEvent, value: EventClickValue) => void) | undefined)?.(mouseEvent, payload)
      }

      expect(customAttrsClick).toHaveBeenCalledTimes(1)
      expect(customAttrsClick).toHaveBeenCalledWith(mouseEvent, payload)
      expect(onEmits).toHaveBeenCalledTimes(2)
      expect(onEmits).toHaveBeenNthCalledWith(1, 'actions', mouseEvent, payload)
      expect(onEmits).toHaveBeenNthCalledWith(2, 'actionsLite', payload)
    })
  })

  describe('Route navigation forwarding', () => {
    it('should bind onClickTo and re-emit it as actionsTo', () => {
      const emits = vi.fn()
      const include = new ActionsInclude(reactive<ActionsPropsInclude>({}), naming, undefined, undefined, undefined, emits)
      const value = { type: 'button', value: 'save', detail: undefined }
      const binds = include.binds.value as { onClickTo?: (options: EventClickValue) => void }

      binds.onClickTo?.(value)

      expect(emits.mock.calls).toEqual([['actionsTo', value]])
    })
  })
})
