// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Swatch } from '../Swatch'
import { SwatchState } from '../SwatchState'
import type { SwatchItem } from '../basicTypes'
import type { SwatchProps } from '../props'
import type { SwatchSlots } from '../types'

const sampleItems: SwatchItem[] = [
  { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
  { value: 'duotone', label: 'Ocean / Sand', color: '#1d4ed8', colorSecondary: '#f5deb3' },
  { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true },
  { value: 'slate', label: 'Slate', color: '#475569', disabled: true },
  { value: 'cream', label: 'Cream', color: '#f5f0e6' }
]

describe('Swatch (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []
  const hosts: HTMLDivElement[] = []

  const createOrchestrator = (
    initialProps: Partial<SwatchProps> = {},
    slots?: SwatchSlots
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<SwatchProps>({
      items: sampleItems,
      iconCheck: 'check',
      selectedLabelShow: true,
      ...initialProps
    })
    const element = ref<HTMLDivElement | undefined>(undefined)
    const naming = new DesignName('d1.swatch')
    const emits = vi.fn()

    const instance = scope.run(() => new Swatch(
      props,
      element,
      naming,
      undefined,
      slots,
      emits
    ))!

    return { props, element, naming, emits, instance }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }

    while (hosts.length > 0) {
      hosts.pop()?.remove()
    }
  })

  it('sanitizes valid CSS color formats and rejects CSS injection payloads', () => {
    // Valid color formats
    expect(Swatch.sanitizeColor('#2e6f40')).toBe('#2e6f40')
    expect(Swatch.sanitizeColor('  #fff  ')).toBe('#fff')
    expect(Swatch.sanitizeColor('rgb(255, 0, 128)')).toBe('rgb(255, 0, 128)')
    expect(Swatch.sanitizeColor('rgba(16, 185, 129, 0.5)')).toBe('rgba(16, 185, 129, 0.5)')
    expect(Swatch.sanitizeColor('hsl(210 100% 50% / 0.8)')).toBe('hsl(210 100% 50% / 0.8)')
    expect(Swatch.sanitizeColor('oklch(0.65 0.15 240)')).toBe('oklch(0.65 0.15 240)')
    expect(Swatch.sanitizeColor('rebeccapurple')).toBe('rebeccapurple')
    expect(Swatch.sanitizeColor('var(--custom-accent)')).toBe('var(--custom-accent)')

    // Invalid / empty inputs
    expect(Swatch.sanitizeColor(undefined)).toBeUndefined()
    expect(Swatch.sanitizeColor('')).toBeUndefined()
    expect(Swatch.sanitizeColor('   ')).toBeUndefined()

    // Injection payloads
    expect(Swatch.sanitizeColor('red; background-image: url(https://evil.example/x)')).toBeUndefined()
    expect(Swatch.sanitizeColor('url(https://evil.example/pixel.png)')).toBeUndefined()
    expect(Swatch.sanitizeColor('URL (https://evil.example/pixel.png)')).toBeUndefined()
    expect(Swatch.sanitizeColor('red } body { display: none')).toBeUndefined()
    expect(Swatch.sanitizeColor('red /* comment */')).toBeUndefined()
    expect(Swatch.sanitizeColor('expression(alert(1))')).toBeUndefined()
    expect(Swatch.sanitizeColor('@import "evil.css"')).toBeUndefined()
    expect(Swatch.sanitizeColor('red\ncolor: blue')).toBeUndefined()
    expect(Swatch.sanitizeColor('red\\3b color: blue')).toBeUndefined()
    expect(Swatch.sanitizeColor('<script>alert(1)</script>')).toBeUndefined()
    expect(Swatch.sanitizeColor('red" onclick="alert(1)')).toBeUndefined()
  })

  it('lazily instantiates label, skeleton, and text dependencies only when required', () => {
    const simpleItems: SwatchItem[] = [
      { value: 's', label: 'S' },
      { value: 'm', label: 'M' }
    ]
    const { props, instance } = createOrchestrator({ items: simpleItems })

    expect(instance.hasInstance('label')).toBe(false)
    expect(instance.hasInstance('skeleton')).toBe(false)
    expect(instance.hasInstance('text')).toBe(false)

    // Evaluating ariaList, classes, getItemBinds (no outOfStock), getSkeletonClass (isSkeleton=false) must stay lazy
    expect(instance.ariaList).toEqual({ role: 'radiogroup' })
    expect(instance.classes).toEqual({ 'd1-swatch--multiple': false })
    expect(instance.getItemBinds(simpleItems[0]!, 0)['aria-label']).toBe('S')
    expect(instance.getSkeletonClass('classBackground')).toEqual({})

    expect(instance.hasInstance('label')).toBe(false)
    expect(instance.hasInstance('skeleton')).toBe(false)
    expect(instance.hasInstance('text')).toBe(false)

    // Enabling label instantiates label and binds aria-labelledby
    props.label = 'Size'
    expect(instance.ariaList['aria-labelledby']).toBeTruthy()
    expect(instance.hasInstance('label')).toBe(true)

    // Enabling skeleton instantiates skeleton and returns requested utility class
    props.isSkeleton = true
    expect(instance.getSkeletonClass('classBackground')).toEqual({ 'd1-skeleton__background': true })
    expect(instance.getSkeletonClass('classTextVariant')).toEqual({ 'd1-skeleton__textVariant': true })
    expect(instance.hasInstance('skeleton')).toBe(true)

    // Disabling skeleton removes utility classes cleanly
    props.isSkeleton = false
    expect(instance.getSkeletonClass('classBackground')).toEqual({})

    // Evaluating an out-of-stock item lazily instantiates text
    const outOfStockItem: SwatchItem = { value: 'l', label: 'L', outOfStock: true }
    expect(instance.getItemBinds(outOfStockItem, 2)['aria-label']).toBe('L, Unavailable')
    expect(instance.hasInstance('text')).toBe(true)
  })

  it('computes roving tabindex and radiogroup vs group ARIA attributes including readonly and disabled', async () => {
    const { props, instance } = createOrchestrator({ label: 'Color', value: 'duotone' })

    // Single mode: radiogroup + aria-labelledby
    expect(instance.ariaList.role).toBe('radiogroup')
    expect(instance.ariaList['aria-labelledby']).toBeTruthy()
    expect(instance.ariaList['aria-readonly']).toBeUndefined()

    // Explicit ariaLabel takes precedence over aria-labelledby
    props.ariaLabel = 'Choose product finish'
    expect(instance.ariaList['aria-label']).toBe('Choose product finish')
    expect(instance.ariaList['aria-labelledby']).toBeUndefined()

    // Roving tabindex: selected enabled item ('duotone' at index 1) gets 0; all others get -1
    expect(instance.getItemBinds(sampleItems[0]!, 0)).toMatchObject({
      'role': 'radio',
      'aria-checked': 'false',
      'tabindex': -1,
      'disabled': false
    })
    expect(instance.getItemBinds(sampleItems[1]!, 1)).toMatchObject({
      'role': 'radio',
      'aria-checked': 'true',
      'tabindex': 0,
      'disabled': false
    })
    expect(instance.getItemBinds(sampleItems[2]!, 2)).toMatchObject({
      'role': 'radio',
      'aria-checked': 'false',
      'tabindex': -1,
      'disabled': true,
      'aria-label': 'Navy, Unavailable'
    })
    expect(instance.getItemBinds(sampleItems[4]!, 4).tabindex).toBe(-1)

    // When selection is cleared, first enabled item (index 0) receives tabindex="0"
    instance.i('state').clear()
    expect(instance.getItemBinds(sampleItems[0]!, 0).tabindex).toBe(0)
    expect(instance.getItemBinds(sampleItems[1]!, 1).tabindex).toBe(-1)

    // When selected item is disabled (e.g. outOfStock), first enabled item still gets tabindex="0"
    props.items = [
      { value: 'a', label: 'A', disabled: true },
      { value: 'b', label: 'B' },
      { value: 'c', label: 'C' }
    ]
    props.value = 'a'
    await nextTick()
    expect(instance.getItemBinds(props.items[0]!, 0).tabindex).toBe(-1)
    expect(instance.getItemBinds(props.items[1]!, 1).tabindex).toBe(0)
    expect(instance.getItemBinds(props.items[2]!, 2).tabindex).toBe(-1)

    // Readonly mode: aria-readonly on list, buttons remain focusable with aria-disabled="true"
    props.readonly = true
    expect(instance.ariaList['aria-readonly']).toBe('true')
    expect(instance.getItemBinds(props.items[1]!, 1)).toMatchObject({
      'disabled': false,
      'aria-disabled': 'true',
      'tabindex': 0
    })

    // Multiple mode: role="group", aria-pressed, no role="radio" / aria-checked / tabindex
    props.readonly = false
    props.multiple = true
    props.value = ['b']
    await nextTick()
    expect(instance.ariaList.role).toBe('group')
    expect(instance.classes['d1-swatch--multiple']).toBe(true)

    const multiSelectedBinds = instance.getItemBinds(props.items[1]!, 1)
    expect(multiSelectedBinds['aria-pressed']).toBe('true')
    expect(multiSelectedBinds.role).toBeUndefined()
    expect(multiSelectedBinds['aria-checked']).toBeUndefined()
    expect(multiSelectedBinds.tabindex).toBeUndefined()

    expect(instance.getItemBinds(props.items[2]!, 2)['aria-pressed']).toBe('false')
  })

  it('includes visible text swatch caption in aria-label while excluding it for visual swatches', () => {
    const items: SwatchItem[] = [
      { value: '500g', label: '500 g', caption: 'Popular' },
      { value: '1kg', label: '1 kg', caption: 'Best value', outOfStock: true },
      { value: 'blank', label: 'Blank', caption: '   ' },
      { value: 'red', label: 'Red', color: '#dc2626', caption: 'Unused on color' }
    ]
    const { instance } = createOrchestrator({ items })

    expect(instance.getItemBinds(items[0]!, 0)['aria-label']).toBe('500 g, Popular')
    expect(instance.getItemBinds(items[1]!, 1)['aria-label']).toBe('1 kg, Best value, Unavailable')
    expect(instance.getItemBinds(items[2]!, 2)['aria-label']).toBe('Blank')
    expect(instance.getItemBinds(items[3]!, 3)['aria-label']).toBe('Red')
  })

  it('computes item visual status, classes, sanitized styles, and slotData accurately', () => {
    const items: SwatchItem[] = [
      { value: 'split', label: 'Split', color: '#112233', colorSecondary: '#ddeeff' },
      { value: 'photo', label: 'Photo', image: '/texture.jpg' },
      { value: 'bad', label: 'Malicious', color: 'red; background: url(https://evil.test/x)', colorSecondary: 'blue}' },
      { value: 'text', label: 'XL', outOfStock: true }
    ]
    const { instance } = createOrchestrator({ items, value: 'split' })

    expect(instance.isVisualSwatch(items[0]!)).toBe(true)
    expect(instance.isVisualSwatch(items[1]!)).toBe(true)
    expect(instance.isVisualSwatch(items[2]!)).toBe(false)
    expect(instance.isVisualSwatch(items[3]!)).toBe(false)

    expect(instance.getItemClasses(items[0]!)).toEqual({
      'd1-swatch--selected': true,
      'd1-swatch--disabled': false,
      'd1-swatch--outOfStock': false,
      'd1-swatch--visual': true,
      'd1-swatch--split': true
    })

    expect(instance.getItemStyles(items[0]!)).toEqual({
      '--d1-swatch-sys-color': '#112233',
      '--d1-swatch-sys-color-secondary': '#ddeeff'
    })

    expect(instance.getItemStyles(items[2]!)).toEqual({})
    expect(instance.getItemClasses(items[2]!)['d1-swatch--visual']).toBe(false)
    expect(instance.getItemClasses(items[2]!)['d1-swatch--split']).toBe(false)

    const slotData = instance.getSlotData(items[1]!, 1)
    expect(slotData).toMatchObject({
      item: items[1],
      index: 1,
      selected: false,
      disabled: false,
      outOfStock: false
    })
    slotData.select()
    expect(instance.i('state').getValue()).toBe('photo')
  })

  it('handles ArrowLeft/Right/Up/Down/Home/End navigation, skips disabled/outOfStock, respects RTL and IME/meta guards', async () => {
    const { props, element, instance } = createOrchestrator({ value: 'forest' })

    const root = document.createElement('div')
    // Extra non-item button inside header/slot to verify selector isolates button.d1-swatch__item
    const extraButton = document.createElement('button')
    extraButton.className = 'size-guide-button'
    root.append(extraButton)

    const itemButtons: HTMLButtonElement[] = sampleItems.map(() => {
      const button = document.createElement('button')
      button.className = 'd1-swatch__item'
      root.append(button)
      return button
    })
    document.body.append(root)
    hosts.push(root)
    element.value = root

    const dispatchKey = (index: number, key: string, options: KeyboardEventInit = {}) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true, ...options })
      const handler = instance.getItemBinds(sampleItems[index]!, index).onKeydown as (keyboardEvent: KeyboardEvent) => void
      handler(event)
      return event
    }

    // ArrowRight from index 0 ('forest') -> index 1 ('duotone')
    const rightEvent = dispatchKey(0, 'ArrowRight')
    expect(rightEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getValue()).toBe('duotone')
    expect(document.activeElement).toBe(itemButtons[1])

    // ArrowDown from index 1 ('duotone') skips index 2 (outOfStock) and index 3 (disabled) -> index 4 ('cream')
    const downEvent = dispatchKey(1, 'ArrowDown')
    expect(downEvent.defaultPrevented).toBe(true)
    expect(instance.i('state').getValue()).toBe('cream')
    expect(document.activeElement).toBe(itemButtons[4])

    // ArrowRight from last index 4 wraps around -> index 0 ('forest')
    dispatchKey(4, 'ArrowRight')
    expect(instance.i('state').getValue()).toBe('forest')
    expect(document.activeElement).toBe(itemButtons[0])

    // ArrowLeft from index 0 wraps backwards -> index 4 ('cream')
    dispatchKey(0, 'ArrowLeft')
    expect(instance.i('state').getValue()).toBe('cream')
    expect(document.activeElement).toBe(itemButtons[4])

    // ArrowUp from index 4 skips disabled/outOfStock -> index 1 ('duotone')
    dispatchKey(4, 'ArrowUp')
    expect(instance.i('state').getValue()).toBe('duotone')
    expect(document.activeElement).toBe(itemButtons[1])

    // Home -> index 0; End -> index 4
    dispatchKey(1, 'Home')
    expect(instance.i('state').getValue()).toBe('forest')
    expect(document.activeElement).toBe(itemButtons[0])

    dispatchKey(0, 'End')
    expect(instance.i('state').getValue()).toBe('cream')
    expect(document.activeElement).toBe(itemButtons[4])

    // RTL reverses ArrowLeft / ArrowRight
    root.dir = 'rtl'
    dispatchKey(0, 'ArrowRight')
    expect(instance.i('state').getValue()).toBe('cream')
    expect(document.activeElement).toBe(itemButtons[4])

    dispatchKey(4, 'ArrowLeft')
    expect(instance.i('state').getValue()).toBe('forest')
    expect(document.activeElement).toBe(itemButtons[0])

    // IME composing and modifier keys must be ignored without preventDefault
    root.dir = 'ltr'
    const composingEvent = dispatchKey(0, 'ArrowRight', { isComposing: true })
    expect(composingEvent.defaultPrevented).toBe(false)
    expect(instance.i('state').getValue()).toBe('forest')

    const altArrowEvent = dispatchKey(0, 'ArrowLeft', { altKey: true })
    expect(altArrowEvent.defaultPrevented).toBe(false)
    expect(instance.i('state').getValue()).toBe('forest')

    const metaArrowEvent = dispatchKey(0, 'ArrowRight', { metaKey: true })
    expect(metaArrowEvent.defaultPrevented).toBe(false)
    expect(instance.i('state').getValue()).toBe('forest')

    // Multiple mode moves focus without mutating selection
    props.multiple = true
    props.value = ['forest']
    await nextTick()
    dispatchKey(0, 'ArrowRight')
    expect(instance.i('state').getValue()).toEqual(['forest'])
    expect(document.activeElement).toBe(itemButtons[1])
  })

  it('ignores keyboard navigation safely when items are empty or all disabled, and supports DI constructor overrides', () => {
    // Empty items and all-disabled items must not call preventDefault()
    const emptyCase = createOrchestrator({ items: [] })
    const allDisabledCase = createOrchestrator({
      items: [
        { value: 'a', label: 'A', disabled: true },
        { value: 'b', label: 'B', outOfStock: true }
      ]
    })

    const homeEvent = new KeyboardEvent('keydown', { key: 'Home', cancelable: true })
    const arrowEvent = new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true })
    const unrelatedEvent = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true })

    ;(allDisabledCase.instance.getItemBinds(allDisabledCase.props.items![0]!, 0).onKeydown as (event: KeyboardEvent) => void)(homeEvent)
    ;(allDisabledCase.instance.getItemBinds(allDisabledCase.props.items![0]!, 0).onKeydown as (event: KeyboardEvent) => void)(arrowEvent)
    ;(allDisabledCase.instance.getItemBinds(allDisabledCase.props.items![0]!, 0).onKeydown as (event: KeyboardEvent) => void)(unrelatedEvent)

    expect(homeEvent.defaultPrevented).toBe(false)
    expect(arrowEvent.defaultPrevented).toBe(false)
    expect(unrelatedEvent.defaultPrevented).toBe(false)
    expect(emptyCase.instance.i('state').getItems()).toEqual([])

    // Dependency injection override via constructors argument
    class CustomSwatchState extends SwatchState {
      override getSelectedLabel(): string {
        return 'Custom DI Label'
      }
    }

    const scope = effectScope()
    scopes.push(scope)
    const customInstance = scope.run(() => new Swatch(
      reactive<SwatchProps>({ items: sampleItems }),
      ref<HTMLDivElement | undefined>(undefined),
      new DesignName('d1.swatch'),
      undefined,
      undefined,
      undefined,
      { state: CustomSwatchState }
    ))!

    expect(customInstance.i('state')).toBeInstanceOf(CustomSwatchState)
    expect(customInstance.i('state').getSelectedLabel()).toBe('Custom DI Label')
  })
})
