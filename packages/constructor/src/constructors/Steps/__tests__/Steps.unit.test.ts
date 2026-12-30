// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Steps, type StepsConstructors } from '../Steps'
import { StepsState } from '../StepsState'
import type { StepsItem } from '../basicTypes'
import type { StepsProps } from '../props'

const baseItems: StepsItem[] = [
  { label: 'Cart' },
  { label: 'Delivery' },
  { label: 'Payment' },
  { label: 'Done' }
]

describe('Steps (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []
  const elements: HTMLElement[] = []

  const createOrchestrator = (
    initialProps: Partial<StepsProps> = {},
    constructors?: Partial<StepsConstructors>
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<StepsProps>({
      value: 1,
      iconFinish: 'check',
      iconError: 'close',
      items: baseItems.map(entry => ({ ...entry })),
      ...initialProps
    })
    const element = ref<HTMLElement | undefined>(undefined)
    const naming = new DesignName('d1.steps')
    const emits = vi.fn()

    const instance = scope.run(() => new Steps(
      props,
      element,
      naming,
      undefined,
      undefined,
      emits,
      constructors
    ))!

    return { props, element, naming, emits, instance }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }

    while (elements.length > 0) {
      elements.pop()?.remove()
    }
  })

  it('lazily instantiates skeleton only when isSkeleton becomes true and supports DI overrides', () => {
    const { props, instance } = createOrchestrator()

    expect(instance.hasInstance('skeleton')).toBe(false)
    expect(instance.getSkeletonClass('classBackground')).toEqual({})
    expect(instance.hasInstance('skeleton')).toBe(false)

    props.isSkeleton = true
    expect(instance.getSkeletonClass('classBackground')).toEqual({ 'd1-skeleton__background': true })
    expect(instance.getSkeletonClass('classText')).toEqual({ 'd1-skeleton__text': true })
    expect(instance.getSkeletonClass('classBorder')).toEqual({ 'd1-skeleton__border': true })
    expect(instance.hasInstance('skeleton')).toBe(true)

    props.isSkeleton = false
    expect(instance.getSkeletonClass('classBackground')).toEqual({})

    // Dependency injection override for state constructor
    class CustomStepsState extends StepsState {
      override getCurrent(): number {
        return 2
      }
    }

    const overridden = createOrchestrator({}, { state: CustomStepsState })
    expect(overridden.instance.i('state').getCurrent()).toBe(2)
  })

  it('computes root aria, binds, and root/item classes across statuses and modes', () => {
    const { props, instance } = createOrchestrator({
      value: 1,
      clickable: true,
      linear: true,
      items: [
        { label: 'Cart' },
        { label: 'Delivery' },
        { label: 'Payment', disabled: true },
        { label: 'Done' }
      ]
    })

    expect(instance.aria).toEqual({ 'aria-label': 'Navigation' })
    expect(instance.binds).toEqual({ 'aria-label': 'Navigation' })

    expect(instance.getItemStatusText('finish')).toBe('Completed')
    expect(instance.getItemStatusText('error')).toBe('Error')
    expect(instance.getItemStatusText('process')).toBeUndefined()
    expect(instance.getItemStatusText('wait')).toBeUndefined()

    props.textCompleted = 'Done'
    props.textError = 'Failed'
    expect(instance.getItemStatusText('finish')).toBe('Done')
    expect(instance.getItemStatusText('error')).toBe('Failed')

    props.textNavigation = 'Checkout steps'
    expect(instance.aria).toEqual({ 'aria-label': 'Checkout steps' })

    props.ariaLabel = 'Order progress'
    expect(instance.aria).toEqual({ 'aria-label': 'Order progress' })

    props.ariaLabel = ''
    expect(instance.aria).toEqual({})

    expect(instance.getItemClasses(0)).toEqual({
      'd1-steps--status--finish': true,
      'd1-steps--active': false,
      'd1-steps--disabled': false,
      'd1-steps--clickable': true
    })
    expect(instance.getItemClasses(1)).toEqual({
      'd1-steps--status--process': true,
      'd1-steps--active': true,
      'd1-steps--disabled': false,
      'd1-steps--clickable': true
    })
    expect(instance.getItemClasses(2)).toEqual({
      'd1-steps--status--wait': true,
      'd1-steps--active': false,
      'd1-steps--disabled': true,
      'd1-steps--clickable': false
    })
    expect(instance.getItemClasses(3)).toEqual({
      'd1-steps--status--wait': true,
      'd1-steps--active': false,
      'd1-steps--disabled': false,
      'd1-steps--clickable': false
    })
  })

  it('builds item ARIA with aria-current="step" and aria-invalid="true"', () => {
    const { props, instance } = createOrchestrator({
      value: 1,
      items: [
        { label: 'Cart' },
        { label: 'Delivery' },
        { label: 'Payment', status: 'error' }
      ]
    })

    expect(instance.getItemAria(0)).toEqual({})
    expect(instance.getItemAria(1)).toEqual({ 'aria-current': 'step' })
    expect(instance.getItemAria(2)).toEqual({ 'aria-invalid': 'true' })

    props.status = 'error'
    expect(instance.getItemAria(1)).toEqual({
      'aria-current': 'step',
      'aria-invalid': 'true'
    })
  })

  it('differentiates disabled, linear, and readonly aria-disabled in getItemButtonBinds and triggers click', () => {
    const { props, emits, instance } = createOrchestrator({
      value: 1,
      clickable: true,
      linear: true,
      items: [
        { label: 'Cart' },
        { label: 'Delivery' },
        { label: 'Payment', disabled: true },
        { label: 'Done' }
      ]
    })

    const pastButton = instance.getItemButtonBinds(0)
    expect(pastButton.type).toBe('button')
    expect(pastButton.disabled).toBe(false)
    expect(pastButton['aria-disabled']).toBeUndefined()

    const disabledItemButton = instance.getItemButtonBinds(2)
    expect(disabledItemButton.disabled).toBe(true)
    expect(disabledItemButton['aria-disabled']).toBeUndefined()

    const linearBlockedButton = instance.getItemButtonBinds(3)
    expect(linearBlockedButton.disabled).toBe(true)
    expect(linearBlockedButton['aria-disabled']).toBeUndefined()

    // Clicking reachable step triggers click + change
    ;(pastButton.onClick as () => void)()
    expect(emits).toHaveBeenCalledWith('click', 0, expect.objectContaining({ index: 0, status: 'finish' }))
    expect(emits).toHaveBeenCalledWith('change', 0, expect.objectContaining({ index: 0, status: 'process' }))

    // Readonly keeps non-disabled, non-linear buttons focusable with aria-disabled="true"
    emits.mockClear()
    props.linear = false
    props.readonly = true
    const readonlyButton = instance.getItemButtonBinds(0)
    expect(readonlyButton.disabled).toBe(false)
    expect(readonlyButton['aria-disabled']).toBe('true')
    ;(readonlyButton.onClick as () => void)()
    expect(emits).not.toHaveBeenCalled()

    // Readonly + individually disabled item uses native disabled without duplicate aria-disabled
    const readonlyDisabledButton = instance.getItemButtonBinds(2)
    expect(readonlyDisabledButton.disabled).toBe(true)
    expect(readonlyDisabledButton['aria-disabled']).toBeUndefined()

    // Component disabled uses native disabled without aria-disabled
    props.readonly = false
    props.disabled = true
    const componentDisabledButton = instance.getItemButtonBinds(0)
    expect(componentDisabledButton.disabled).toBe(true)
    expect(componentDisabledButton['aria-disabled']).toBeUndefined()
  })

  it('resolves indicator icons for dot, custom icon, finish, error, and numbered steps', () => {
    const customIconObject = { icon: 'star', turn: true }
    const { props, instance } = createOrchestrator({
      value: 1,
      items: [
        { label: 'Cart' },
        { label: 'Delivery', icon: customIconObject },
        { label: 'Payment', status: 'error' },
        { label: 'Done' }
      ]
    })

    expect(instance.getItemIcon(props.items![0], 0)).toBe('check')
    expect(instance.getItemIcon(props.items![1], 1)).toEqual(customIconObject)
    expect(instance.getItemIcon(props.items![2], 2)).toBe('close')
    expect(instance.getItemIcon(props.items![3], 3)).toBeUndefined()

    props.dot = true
    expect(instance.getItemIcon(props.items![0], 0)).toBeUndefined()
    expect(instance.getItemIcon(props.items![1], 1)).toBeUndefined()
    expect(instance.getItemIcon(props.items![2], 2)).toBeUndefined()
  })

  it('exposes complete slotData with functional select callback', () => {
    const { props, instance } = createOrchestrator({ value: 1, clickable: true })
    const slotData = instance.getSlotData(props.items![0], 0)

    expect(slotData).toMatchObject({
      index: 0,
      item: props.items![0],
      status: 'finish',
      active: false,
      completed: true,
      disabled: false,
      clickable: true
    })

    slotData.select()
    expect(instance.i('state').getCurrent()).toBe(0)
  })

  it('navigates with ArrowRight/ArrowLeft/ArrowDown/ArrowUp/Home/End, skips disabled items, and focuses scoped step buttons', () => {
    const { element, emits, instance } = createOrchestrator({
      value: 0,
      clickable: true,
      items: [
        { label: 'Step 0' },
        { label: 'Step 1', disabled: true },
        { label: 'Step 2' },
        { label: 'Step 3' }
      ]
    })

    const container = document.createElement('nav')
    document.body.append(container)
    elements.push(container)

    // Include a decoy slot button to verify scoped selector `button.d1-steps__button`
    const decoyButton = document.createElement('button')
    decoyButton.className = 'slot-action'
    container.append(decoyButton)

    const stepButtons: HTMLButtonElement[] = []
    for (let index = 0; index < 4; index++) {
      const button = document.createElement('button')
      button.className = 'd1-steps__button'
      container.append(button)
      stepButtons.push(button)
    }

    element.value = container

    const dispatchKey = (index: number, key: string, init: KeyboardEventInit = {}) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true, ...init })
      ;(instance.getItemButtonBinds(index).onKeydown as (keyboardEvent: KeyboardEvent) => void)(event)
      return event
    }

    // ArrowRight skips disabled step 1 -> lands on step 2 and focuses stepButtons[2]
    const rightEvent = dispatchKey(0, 'ArrowRight')
    expect(rightEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(2)
    expect(document.activeElement).toBe(stepButtons[2])

    // ArrowDown moves 2 -> 3
    const downEvent = dispatchKey(2, 'ArrowDown')
    expect(downEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(3)
    expect(document.activeElement).toBe(stepButtons[3])

    // ArrowUp moves 3 -> 2
    const upEvent = dispatchKey(3, 'ArrowUp')
    expect(upEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(2)
    expect(document.activeElement).toBe(stepButtons[2])

    // ArrowLeft skips disabled step 1 -> lands on step 0
    const leftEvent = dispatchKey(2, 'ArrowLeft')
    expect(leftEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(0)
    expect(document.activeElement).toBe(stepButtons[0])

    // End jumps to last clickable step (3)
    const endEvent = dispatchKey(0, 'End')
    expect(endEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(3)
    expect(document.activeElement).toBe(stepButtons[3])

    // End while already at last clickable step does not preventDefault or emit
    emits.mockClear()
    const repeatEndEvent = dispatchKey(3, 'End')
    expect(repeatEndEvent.defaultPrevented).toBe(false)
    expect(emits).not.toHaveBeenCalled()

    // Home jumps to first clickable step (0)
    const homeEvent = dispatchKey(3, 'Home')
    expect(homeEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(0)
    expect(document.activeElement).toBe(stepButtons[0])
  })

  it('skips disabled edge items on Home and End', () => {
    const { instance } = createOrchestrator({
      value: 2,
      clickable: true,
      items: [
        { label: 'Step 0', disabled: true },
        { label: 'Step 1' },
        { label: 'Step 2' },
        { label: 'Step 3', disabled: true }
      ]
    })

    const triggerKey = (index: number, key: string) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true })
      ;(instance.getItemButtonBinds(index).onKeydown as (keyboardEvent: KeyboardEvent) => void)(event)
      return event
    }

    expect(triggerKey(2, 'Home').defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(1)

    expect(triggerKey(1, 'End').defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(2)
  })

  it('reverses ArrowLeft and ArrowRight in RTL direction while preserving ArrowUp and ArrowDown', () => {
    const { element, instance } = createOrchestrator({
      value: 1,
      clickable: true
    })

    const container = document.createElement('nav')
    container.dir = 'rtl'
    document.body.append(container)
    elements.push(container)
    element.value = container

    const triggerKey = (index: number, key: string) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true })
      ;(instance.getItemButtonBinds(index).onKeydown as (keyboardEvent: KeyboardEvent) => void)(event)
      return event
    }

    // In RTL: ArrowRight moves backwards (1 -> 0)
    expect(triggerKey(1, 'ArrowRight').defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(0)

    // In RTL: ArrowLeft moves forwards (0 -> 1)
    expect(triggerKey(0, 'ArrowLeft').defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(1)

    // Vertical arrows are unchanged in RTL
    expect(triggerKey(1, 'ArrowDown').defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(2)
    expect(triggerKey(2, 'ArrowUp').defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(1)
  })

  it('ignores IME composition, meta modifier keys, linear future steps, readonly, and non-clickable mode in keydown', () => {
    const { props, emits, instance } = createOrchestrator({
      value: 1,
      clickable: true,
      linear: true
    })

    const triggerKey = (index: number, key: string, init: KeyboardEventInit = {}) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true, ...init })
      ;(instance.getItemButtonBinds(index).onKeydown as (keyboardEvent: KeyboardEvent) => void)(event)
      return event
    }

    // IME isComposing guard
    const composingEvent = triggerKey(1, 'ArrowLeft', { isComposing: true })
    expect(composingEvent.defaultPrevented).toBe(false)
    expect(emits).not.toHaveBeenCalled()

    // Meta / Alt / Ctrl keys ignored
    expect(triggerKey(1, 'ArrowLeft', { altKey: true }).defaultPrevented).toBe(false)
    expect(triggerKey(1, 'ArrowLeft', { ctrlKey: true }).defaultPrevented).toBe(false)
    expect(triggerKey(1, 'ArrowLeft', { metaKey: true }).defaultPrevented).toBe(false)
    expect(emits).not.toHaveBeenCalled()

    // Linear mode blocks ArrowRight past current (1)
    expect(triggerKey(1, 'ArrowRight').defaultPrevented).toBe(false)
    expect(instance.i('state').getCurrent()).toBe(1)

    // Linear mode End from 0 jumps to current (1), not 3
    expect(triggerKey(0, 'End').defaultPrevented).toBe(true)
    expect(instance.i('state').getCurrent()).toBe(1)

    // Readonly blocks keyboard navigation completely
    emits.mockClear()
    props.linear = false
    props.readonly = true
    expect(triggerKey(1, 'ArrowLeft').defaultPrevented).toBe(false)
    expect(emits).not.toHaveBeenCalled()

    // Non-clickable mode ignores keyboard navigation
    props.readonly = false
    props.clickable = false
    expect(triggerKey(1, 'ArrowLeft').defaultPrevented).toBe(false)
    expect(emits).not.toHaveBeenCalled()
  })
})
