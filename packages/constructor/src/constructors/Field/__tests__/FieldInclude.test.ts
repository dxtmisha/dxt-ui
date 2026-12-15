// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi } from 'vitest'
import { DesignName } from '@dxtmisha/functional'
import type { FieldArrowInclude } from '../../../classes/Field/FieldArrowInclude'
import type { FieldEventInclude } from '../../../classes/Field/FieldEventInclude'
import type { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import { FieldInclude } from '../FieldInclude'

describe('FieldInclude', () => {
  it('should merge attributes and bindings correctly including custom fieldAttrs handlers', () => {
    const customClick = vi.fn()
    const customKeydown = vi.fn()

    const mockValue = {
      is: () => true,
      item: { value: 'input-value' },
      boolean: true,
      length: 11
    } as unknown as FieldValueInclude

    const mockArrow = {
      disabledPrevious: true,
      disabledNext: false,
      isCarousel: () => true,
      isStepper: () => false,
      align: () => 'left' as const
    } as unknown as FieldArrowInclude

    const fieldInclude = new FieldInclude(
      {
        focus: true,
        label: 'My Label',
        fieldAttrs: {
          onClick: customClick,
          onKeydown: customKeydown
        }
      },
      new DesignName('field.class'),
      undefined,
      undefined,
      undefined,
      () => mockValue,
      undefined,
      () => mockArrow
    )

    const attrs = (fieldInclude as unknown as { getAttrs: () => Record<string, unknown> }).getAttrs()
    expect(attrs.isValue).toBe(true)
    expect(attrs.value).toBe('input-value')
    expect(attrs.cancelShow).toBe(true)
    expect(attrs.counter).toBe(11)
    expect(attrs.disabledPrevious).toBe(true)
    expect(attrs.disabledNext).toBe(false)

    const binds = (fieldInclude as unknown as { toBinds: () => Record<string, unknown> }).toBinds()
    expect(binds.focus).toBe(true)
    expect(binds.label).toBe('My Label')
    expect(binds.arrowCarousel).toBe(true)
    expect(binds.arrowStepper).toBe(false)
    expect(binds.arrowAlign).toBe('left')
    expect(Array.isArray(binds.onClick)).toBe(true)
    expect(Array.isArray(binds.onKeydown)).toBe(true)
  })

  it('should preserve extra bindings such as iconTrailing when props.iconTrailing is undefined', () => {
    const fieldInclude = new FieldInclude(
      { label: 'Password' },
      new DesignName('field.class'),
      undefined,
      () => ({
        iconTrailing: 'visibility_off',
        maxlength: 20
      })
    )

    const binds = (fieldInclude as unknown as { toBinds: () => Record<string, unknown> }).toBinds()
    expect(binds.iconTrailing).toBe('visibility_off')
    expect(binds.maxlength).toBe(20)
  })

  it('should preserve attrs and extra fields in getAttrs without undefined overwrites when value and arrow factories are omitted', () => {
    const fieldInclude = new FieldInclude(
      { label: 'Slider' },
      new DesignName('field.class'),
      undefined,
      () => ({
        isValue: true,
        value: '42',
        counter: 2,
        disabledPrevious: true,
        disabledNext: false
      })
    )

    const attrs = (fieldInclude as unknown as {
      getAttrs: (input?: Record<string, unknown>) => Record<string, unknown>
    }).getAttrs({ cancelShow: true })

    expect(attrs.isValue).toBe(true)
    expect(attrs.value).toBe('42')
    expect(attrs.cancelShow).toBe(true)
    expect(attrs.counter).toBe(2)
    expect(attrs.disabledPrevious).toBe(true)
    expect(attrs.disabledNext).toBe(false)
  })

  it('should forward warning, ID, HTML, captionDecorative, and textCancel properties from FieldPropsInclude', () => {
    const fieldInclude = new FieldInclude(
      {
        id: 'phone-id',
        warning: true,
        warningMessage: 'Check number',
        warningId: 'warn-id',
        helperId: 'help-id',
        validationId: 'val-id',
        hasHtmlCode: true,
        labelId: 'lbl-id',
        prefixId: 'pre-id',
        suffixId: 'suf-id',
        captionDecorative: true,
        counterId: 'cnt-id',
        textCancel: 'Clear input'
      },
      new DesignName('field.class')
    )

    const binds = (fieldInclude as unknown as { toBinds: () => Record<string, unknown> }).toBinds()
    expect(binds).toMatchObject({
      id: 'phone-id',
      warning: true,
      warningMessage: 'Check number',
      warningId: 'warn-id',
      helperId: 'help-id',
      validationId: 'val-id',
      hasHtmlCode: true,
      labelId: 'lbl-id',
      prefixId: 'pre-id',
      suffixId: 'suf-id',
      captionDecorative: true,
      counterId: 'cnt-id',
      textCancel: 'Clear input'
    })
  })

  it('should trigger all scoreboard action callbacks and respect IME composition guard on keydown', () => {
    const onIcon = vi.fn()
    const onTrailing = vi.fn()
    const onNext = vi.fn()
    const onPrevious = vi.fn()

    const mockEvent = {
      isEnabled: () => true,
      onClear: vi.fn(),
      on: vi.fn()
    } as unknown as FieldEventInclude

    const mockArrow = {
      next: vi.fn(),
      previous: vi.fn()
    } as unknown as FieldArrowInclude

    const fieldInclude = new FieldInclude(
      {},
      new DesignName('field.class'),
      undefined,
      undefined,
      undefined,
      undefined,
      () => mockEvent,
      () => mockArrow,
      onIcon,
      onTrailing,
      onNext,
      onPrevious
    )

    const mockInput = document.createElement('input')
    mockInput.setAttribute('data-input', 'test-id')
    const focusSpy = vi.spyOn(mockInput, 'focus')
    const mockRoot = document.createElement('label')
    mockRoot.appendChild(mockInput)
    ;(fieldInclude as unknown as { element: { value: unknown } }).element.value = {
      elementHtml: mockRoot
    }

    const mockTarget = document.createElement('div')
    mockTarget.setAttribute('data-element', 'scoreboard')

    const dispatchScoreboardClick = (type: string) => {
      const event = new MouseEvent('click')
      const stopSpy = vi.spyOn(event, 'stopPropagation')
      Object.defineProperty(event, 'target', { value: mockTarget })
      ;(fieldInclude as unknown as { on: (event: MouseEvent, options: { type: string }) => void }).on(event, { type })
      expect(stopSpy).toHaveBeenCalled()
    }

    dispatchScoreboardClick('icon')
    expect(onIcon).toHaveBeenCalledTimes(1)

    dispatchScoreboardClick('icon-trailing')
    expect(onTrailing).toHaveBeenCalledTimes(1)

    dispatchScoreboardClick('cancel')
    expect(mockEvent.onClear).toHaveBeenCalledTimes(1)
    expect(focusSpy).toHaveBeenCalledTimes(1)

    dispatchScoreboardClick('next')
    expect(onNext).toHaveBeenCalledTimes(1)
    expect(mockArrow.next).toHaveBeenCalledTimes(1)
    expect(mockEvent.on).toHaveBeenCalledTimes(1)

    dispatchScoreboardClick('previous')
    expect(onPrevious).toHaveBeenCalledTimes(1)
    expect(mockArrow.previous).toHaveBeenCalledTimes(1)
    expect(mockEvent.on).toHaveBeenCalledTimes(2)

    // IME composition Enter must be ignored
    const composingEvent = new KeyboardEvent('keydown', { key: 'Enter', isComposing: true })
    Object.defineProperty(composingEvent, 'target', { value: mockTarget })
    ;(fieldInclude as unknown as { onKeydown: (event: KeyboardEvent, options?: { type: string }) => void }).onKeydown(composingEvent, { type: 'icon' })
    expect(onIcon).toHaveBeenCalledTimes(1)

    // Non-composing Enter triggers action
    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', isComposing: false })
    Object.defineProperty(enterEvent, 'target', { value: mockTarget })
    const preventSpy = vi.spyOn(enterEvent, 'preventDefault')
    ;(fieldInclude as unknown as { onKeydown: (event: KeyboardEvent, options?: { type: string }) => void }).onKeydown(enterEvent, { type: 'icon' })
    expect(onIcon).toHaveBeenCalledTimes(2)
    expect(preventSpy).toHaveBeenCalled()
  })

  it('should safely ignore undefined options, non-scoreboard targets, disabled events, and lazy undefined factories without calling preventDefault', () => {
    const onIcon = vi.fn()
    const onNext = vi.fn()
    const disabledEvent = {
      isEnabled: () => false,
      onClear: vi.fn(),
      on: vi.fn()
    } as unknown as FieldEventInclude

    const fieldIncludeDisabled = new FieldInclude(
      {},
      new DesignName('field.class'),
      undefined,
      undefined,
      undefined,
      () => undefined,
      () => disabledEvent,
      () => undefined,
      onIcon,
      undefined,
      onNext
    )

    const scoreboardTarget = document.createElement('div')
    scoreboardTarget.setAttribute('data-element', 'scoreboard')

    // Missing options must not throw
    const nativeClick = new MouseEvent('click')
    Object.defineProperty(nativeClick, 'target', { value: scoreboardTarget })
    expect(() => {
      ;(fieldIncludeDisabled as unknown as { on: (event: MouseEvent, options?: { type: string }) => void }).on(nativeClick)
    }).not.toThrow()

    // Disabled event must block click and not preventDefault on Enter
    const disabledEnter = new KeyboardEvent('keydown', { key: 'Enter', isComposing: false })
    Object.defineProperty(disabledEnter, 'target', { value: scoreboardTarget })
    const disabledPreventSpy = vi.spyOn(disabledEnter, 'preventDefault')
    ;(fieldIncludeDisabled as unknown as { onKeydown: (event: KeyboardEvent, options?: { type: string }) => void }).onKeydown(disabledEnter, { type: 'icon' })
    expect(onIcon).not.toHaveBeenCalled()
    expect(disabledPreventSpy).not.toHaveBeenCalled()

    // Native Enter without options or outside scoreboard must not call preventDefault
    const enabledInclude = new FieldInclude(
      {},
      new DesignName('field.class'),
      undefined,
      undefined,
      undefined,
      () => undefined,
      () => undefined,
      () => undefined,
      onIcon,
      undefined,
      onNext
    )

    const outsideTarget = document.createElement('button')
    const outsideEnter = new KeyboardEvent('keydown', { key: 'Enter', isComposing: false })
    Object.defineProperty(outsideEnter, 'target', { value: outsideTarget })
    const outsidePreventSpy = vi.spyOn(outsideEnter, 'preventDefault')
    ;(enabledInclude as unknown as { onKeydown: (event: KeyboardEvent, options?: { type: string }) => void }).onKeydown(outsideEnter, { type: 'icon' })
    expect(onIcon).not.toHaveBeenCalled()
    expect(outsidePreventSpy).not.toHaveBeenCalled()

    const noOptionsEnter = new KeyboardEvent('keydown', { key: 'Enter', isComposing: false })
    Object.defineProperty(noOptionsEnter, 'target', { value: scoreboardTarget })
    const noOptionsPreventSpy = vi.spyOn(noOptionsEnter, 'preventDefault')
    ;(enabledInclude as unknown as { onKeydown: (event: KeyboardEvent, options?: { type: string }) => void }).onKeydown(noOptionsEnter)
    expect(noOptionsPreventSpy).not.toHaveBeenCalled()

    // Scoreboard next click with lazy undefined arrow factory must still fire onNext without throwing
    const nextClick = new MouseEvent('click')
    Object.defineProperty(nextClick, 'target', { value: scoreboardTarget })
    expect(() => {
      ;(enabledInclude as unknown as { on: (event: MouseEvent, options?: { type: string }) => void }).on(nextClick, { type: 'next' })
    }).not.toThrow()
    expect(onNext).toHaveBeenCalledTimes(1)
  })
})
