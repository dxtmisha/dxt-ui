// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { MaskDesign } from '../MaskDesign'
import { defaultsMask, type MaskProps } from '../props'
import type {
  MaskClasses,
  MaskComponents,
  MaskExpose
} from '../types'

const mountedCleanups: Array<() => void> = []

afterEach(() => {
  mountedCleanups.splice(0).reverse().forEach(unmount => unmount())
  ServerStorage.reset()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

/**
 * Mounts full Mask component integration setup in jsdom.
 *
 * Монтирует полную интеграцию компонента Mask в jsdom.
 * @param initialProps initial mask properties / начальные свойства маски
 * @returns container, reactive props, emitted events log, and exposed API / контейнер, реактивные свойства, журнал событий и экспонированный API
 */
async function mountMask(initialProps: MaskProps = {}) {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)

  const props = reactive<MaskProps>({
    ...(defaultsMask as MaskProps),
    ...initialProps
  })
  const emitted: Array<unknown[]> = []
  let exposed!: MaskExpose & { elementHtml: { value: HTMLInputElement | undefined } }

  const Component = defineComponent({
    setup() {
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-mask': true,
          'd1-mask--visible': props.visible,
          'd1-mask--visiblePartly': props.visiblePartly,
          [`d1-mask--align--${props.align}`]: Boolean(props.align),
          [`d1-mask--dir--${props.dir}`]: Boolean(props.dir)
        }
      }))

      const design = new MaskDesign<
        MaskComponents,
        MaskExpose,
        MaskClasses,
        MaskProps
      >(
        'd1.mask',
        props,
        {
          emits: (...args: unknown[]) => {
            emitted.push(args)
          },
          classes: classesToken
        }
      )

      exposed = design.expose() as unknown as MaskExpose & {
        elementHtml: { value: HTMLInputElement | undefined }
      }

      const render = design.render()
      return () => h(render)
    }
  })

  const container = document.createElement('div')
  document.body.appendChild(container)

  const app = createApp(Component)
  app.mount(container)
  await nextTick()

  mountedCleanups.push(() => {
    app.unmount()
    container.remove()
  })

  return {
    container,
    props,
    emitted,
    exposed
  }
}

describe('Mask (integration)', () => {
  it('should render full masked DOM hierarchy and update reactively on props.value change', async () => {
    const { container, props, exposed } = await mountMask({
      mask: '+7 (***) ***-**-**',
      value: '999',
      name: 'phone'
    })

    const root = container.querySelector('.d1-mask')
    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')
    const hidden = container.querySelector<HTMLInputElement>('input[type="hidden"]')

    expect(root?.classList.contains('d1-mask--value')).toBe(true)
    expect(input?.value).toBe('+7 (999) ')
    expect(hidden?.value).toBe('+7 (999) ')
    expect(exposed.getValue()).toBe('+7 (999) ')

    props.value = '9991234567'
    await nextTick()

    expect(input?.value).toBe('+7 (999) 123-45-67')
    expect(hidden?.value).toBe('+7 (999) 123-45-67')
    expect(exposed.getValue()).toBe('+7 (999) 123-45-67')
  })

  it('should handle numeric zero (0) initial value and numeric formatting', async () => {
    const { container, exposed } = await mountMask({
      type: 'number',
      value: 0
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')
    expect(input?.value).toBe('0')
    expect(exposed.getValue()).toBe('0')
  })

  it('should preserve negative numbers, decimal numbers with fraction, and negative formatted/currency values', async () => {
    const { container: negativeContainer, exposed: negativeExposed } = await mountMask({
      type: 'number',
      value: -42
    })
    const negativeInput = negativeContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(negativeInput.value).toBe('-42')
    expect(negativeExposed.getValue()).toBe('-42')

    const { container: decimalContainer, exposed: decimalExposed } = await mountMask({
      type: 'number',
      fraction: true,
      value: 3.14
    })
    const decimalInput = decimalContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(decimalInput.value).toBe('3.14')
    expect(decimalExposed.getValue()).toBe('3.14')

    const { container: formatContainer, exposed: formatExposed } = await mountMask({
      type: 'number-format',
      language: 'en-US',
      fraction: 2,
      value: -9876.54
    })
    const formatInput = formatContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(formatInput.value).toBe('-9,876.54')
    expect(formatExposed.getValue()).toBe('-9876.54')

    const { container: currencyEnContainer, exposed: currencyEnExposed } = await mountMask({
      type: 'currency',
      currency: 'USD',
      language: 'en-US',
      value: -1234.56
    })
    const currencyEnInput = currencyEnContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(currencyEnInput.value).toContain('-')
    expect(currencyEnInput.value).toContain('1,234.56')
    expect(currencyEnExposed.getValue()).toBe('-1234.56')

    const { container: currencyRuContainer, exposed: currencyRuExposed } = await mountMask({
      type: 'currency',
      currency: 'RUB',
      language: 'ru-RU',
      value: -4990
    })
    const currencyRuInput = currencyRuContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(currencyRuInput.value).toMatch(/[-\u2212]/)
    expect(currencyRuExposed.getValue()).toBe('-4990.0')
  })

  it('should toggle negative sign on keyboard minus and clear sign with Backspace', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      type: 'number'
    })
    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    input.dispatchEvent(new FocusEvent('focus'))

    input.setSelectionRange(0, 0)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '-', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '-', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()
    expect(input.value).toBe('-')

    input.setSelectionRange(1, 1)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '4', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '4', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()
    expect(input.value).toBe('-4')
    expect(exposed.getValue()).toBe('-4')

    input.setSelectionRange(1, 1)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()
    expect(input.value).toBe('4')
    expect(exposed.getValue()).toBe('4')

    vi.useRealTimers()
  })

  it('should handle currency and date mask types', async () => {
    const { container: currencyContainer, exposed: currencyExposed } = await mountMask({
      type: 'currency',
      currency: 'USD',
      language: 'en-US',
      value: '1234.56'
    })

    expect(currencyContainer.querySelector('.d1-mask')?.classList.contains('d1-mask--end')).toBe(true)
    expect(currencyExposed.getValue()).toBe('1234.56')

    const { exposed: dateExposed } = await mountMask({
      type: 'date',
      language: 'en-US',
      value: '2026-09-23'
    })

    expect(dateExposed.getValue()).toContain('2026-09-23')
  })

  it('should support fullOnly mode returning empty value until mask is complete', async () => {
    const { props, exposed } = await mountMask({
      mask: '****',
      fullOnly: true,
      value: '12'
    })

    expect(exposed.getValue()).toBe('')

    props.value = '1234'
    await nextTick()

    expect(exposed.getValue()).toBe('1234')
  })

  it('should process user keyboard input, backspace deletion, blur change emission, and clear', async () => {
    vi.useFakeTimers()
    const { container, emitted, exposed } = await mountMask({
      mask: '**-**'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    input.dispatchEvent(new FocusEvent('focus'))

    input.selectionStart = 0
    input.selectionEnd = 0
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '1', bubbles: true }))
    vi.runAllTimers()
    await nextTick()

    input.selectionStart = 1
    input.selectionEnd = 1
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '2', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '2', bubbles: true }))
    vi.runAllTimers()
    await nextTick()

    expect(exposed.getValue()).toBe('12-')
    expect(emitted.some(args => args[0] === 'input')).toBe(true)
    expect(emitted.some(args => args[0] === 'inputLite')).toBe(true)

    input.selectionStart = 3
    input.selectionEnd = 3
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }))
    vi.runAllTimers()
    await nextTick()

    expect(exposed.getValue()).toBe('1')

    input.dispatchEvent(new FocusEvent('blur'))
    expect(emitted.some(args => args[0] === 'change')).toBe(true)
    expect(emitted.some(args => args[0] === 'blur')).toBe(true)

    expect(exposed.clear()).toBe(true)
    vi.runAllTimers()
    await nextTick()
    expect(exposed.getValue()).toBe('')
    vi.useRealTimers()
  })

  it('should coalesce rapid buffered keystrokes even when goSelection(false) follows goSelection(true)', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      mask: '+7 (***) ***'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    input.dispatchEvent(new FocusEvent('focus'))

    for (const digit of ['9', '0', '0', '1', '2', '3']) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: digit, bubbles: true }))
      input.dispatchEvent(new InputEvent('beforeinput', { data: digit, bubbles: true }))
    }

    await nextTick()
    vi.runAllTimers()
    await nextTick()

    expect(exposed.getValue()).toBe('+7 (900) 123')
    vi.useRealTimers()
  })

  it('should support align and dir reactive modifiers without setting dir on root', async () => {
    const { container, props } = await mountMask({
      mask: '***',
      align: 'center',
      dir: 'rtl'
    })

    const root = container.querySelector('.d1-mask')
    expect(root?.classList.contains('d1-mask--align--center')).toBe(true)
    expect(root?.classList.contains('d1-mask--dir--rtl')).toBe(true)
    expect(root?.getAttribute('dir')).toBeNull()
    expect(root?.classList.contains('d1-mask--end')).toBe(true)

    props.align = 'left'
    props.dir = 'ltr'
    await nextTick()
    expect(root?.classList.contains('d1-mask--align--left')).toBe(true)
    expect(root?.classList.contains('d1-mask--dir--ltr')).toBe(true)
    expect(root?.getAttribute('dir')).toBeNull()
    expect(root?.classList.contains('d1-mask--end')).toBe(false)
  })

  it('should sync character container scrollLeft when input scrolls horizontally', async () => {
    const { container } = await mountMask({
      mask: '+1-***-***-****',
      value: '2025550147'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    const character = container.querySelector<HTMLElement>('.d1-mask__character')!

    expect(input).not.toBeNull()
    expect(character).not.toBeNull()

    Object.defineProperty(input, 'scrollLeft', {
      value: 36,
      writable: true,
      configurable: true
    })

    input.dispatchEvent(new Event('scroll'))
    await nextTick()

    expect(character.scrollLeft).toBe(36)
  })

  it('should force reset when mask changes even if value equals valueDefault, and ignore identical array mask references', async () => {
    const { props, exposed } = await mountMask({
      mask: ['+*-~**-***-**-**'],
      special: {
        '~': { match: /[123456790]/, pattern: '[123456790]+' },
        '*': { match: /[0-9]/ }
      },
      value: '7',
      valueDefault: '7'
    })

    expect(exposed.getValue()).toBe('+7-')

    // Simulate imperative setValue with old mask still active (drops '8'), then mask and valueDefault update
    exposed.setValue('1876')
    expect(exposed.getValue()).toBe('+1-76')

    props.value = '1876'
    props.valueDefault = '1876'
    props.mask = ['+*-***-***-****']
    await nextTick()

    expect(exposed.getValue()).toBe('+1-876-')

    // Re-assigning a fresh array with identical mask patterns must not reset locally entered value
    exposed.setValue('18765550199')
    expect(exposed.getValue()).toBe('+1-876-555-0199')

    props.mask = ['+*-***-***-****']
    await nextTick()

    expect(exposed.getValue()).toBe('+1-876-555-0199')
  })

  it('should dynamically validate calendar max day for date masks and reject invalid rollover dates', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      type: 'date',
      language: 'en-US'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    const typeDigits = async (digits: string): Promise<void> => {
      exposed.clear()
      vi.runAllTimers()
      await nextTick()
      input.dispatchEvent(new FocusEvent('focus'))
      input.setSelectionRange(0, 0)

      for (const digit of digits) {
        input.dispatchEvent(new KeyboardEvent('keydown', { key: digit, bubbles: true }))
        input.dispatchEvent(new InputEvent('beforeinput', { data: digit, bubbles: true }))
        await nextTick()
        vi.runAllTimers()
      }

      await nextTick()
    }

    await typeDigits('02302023')
    expect(input.value).toBe('02/30/2023')
    expect(container.querySelectorAll('.d1-mask__character__item--error').length).toBe(2)
    expect(exposed.getValue()).toBe('')

    await typeDigits('02292023')
    expect(input.value).toBe('02/29/2023')
    expect(container.querySelectorAll('.d1-mask__character__item--error').length).toBe(2)
    expect(exposed.getValue()).toBe('')

    await typeDigits('02292024')
    expect(input.value).toBe('02/29/2024')
    expect(container.querySelectorAll('.d1-mask__character__item--error').length).toBe(0)
    expect(exposed.getValue()).toBe('2024-02-29')

    vi.useRealTimers()
  })

  it('should block keyboard mutations and Backspace when input is readOnly', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      mask: '***-***',
      value: '654321',
      inputAttrs: { readOnly: true }
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.readOnly).toBe(true)
    expect(input.value).toBe('654-321')

    input.dispatchEvent(new FocusEvent('focus'))
    input.selectionStart = 3
    input.selectionEnd = 3
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '9', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '9', bubbles: true }))
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    vi.runAllTimers()
    await nextTick()

    expect(input.value).toBe('654-321')
    expect(exposed.getValue()).toBe('654-321')
    vi.useRealTimers()
  })

  it('should expand rubber group with defaultValue and handle transitionChar and maxLength without premature reset', async () => {
    vi.useFakeTimers()
    const { container, props, emitted, exposed } = await mountMask({
      mask: '*-##',
      special: {
        '*': {
          rubber: true,
          transitionChar: ['-', '.'],
          maxLength: 5
        },
        '#': {
          defaultValue: '0',
          match: /[0-9]/
        }
      }
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    input.dispatchEvent(new FocusEvent('focus'))

    const typeAndSync = async (key: string): Promise<void> => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      input.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
      const lastInputLite = [...emitted].reverse().find(args => args[0] === 'inputLite')
      if (lastInputLite) {
        props.value = String((lastInputLite[1] as { value?: string }).value ?? '')
        await nextTick()
        vi.runAllTimers()
      }
    }

    for (const key of ['1', '2', '3', '.', '4', '5']) {
      await typeAndSync(key)
    }

    expect(input.value).toBe('123-45')
    expect(exposed.getValue()).toBe('123-45')

    vi.useRealTimers()
  })

  it('should not materialize placeholder zeros on focus in number-format with dynamic fraction', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      type: 'number-format',
      fraction: true,
      language: 'en-US'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.value).toBe('0.0')

    input.dispatchEvent(new FocusEvent('focus'))
    vi.runAllTimers()
    await nextTick()

    expect(exposed.getValue()).toBe('0')
    expect(container.querySelector('.d1-mask')?.classList.contains('d1-mask--value')).toBe(false)

    input.setSelectionRange(0, 0)
    for (const key of ['1', '2', '3', '4', '5', '.', '6', '7', '8']) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      input.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    expect(exposed.getValue()).toBe('12345.678')
    vi.useRealTimers()
  })

  it('should reformat date mask on language change even when value equals valueDefault', async () => {
    const { container, props, exposed } = await mountMask({
      type: 'date',
      language: 'en-US',
      value: '2026-09-23',
      valueDefault: '2026-09-23'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.value).toBe('09/23/2026')
    expect(exposed.getValue()).toBe('2026-09-23')

    props.language = 'ru-RU'
    await nextTick()

    expect(input.value).toBe('23.09.2026')
    expect(container.querySelectorAll('.d1-mask__character__item--error').length).toBe(0)
    expect(exposed.getValue()).toBe('2026-09-23')
  })

  it('should preserve empty state and lone minus sign when switching language on number-format mask', async () => {
    vi.useFakeTimers()
    const { container, props, exposed } = await mountMask({
      type: 'number-format',
      fraction: 2,
      language: 'en-US'
    })

    const root = container.querySelector('.d1-mask')!
    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.value).toBe('0.00')
    expect(root.classList.contains('d1-mask--value')).toBe(false)

    props.language = 'ru-RU'
    await nextTick()
    expect(input.value).toBe('0,00')
    expect(root.classList.contains('d1-mask--value')).toBe(false)

    input.dispatchEvent(new FocusEvent('focus'))
    input.setSelectionRange(0, 0)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '-', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '-', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()
    expect(input.value).toBe('-0,00')
    expect(root.classList.contains('d1-mask--value')).toBe(false)

    props.language = 'en-US'
    await nextTick()
    expect(input.value).toBe('-0.00')
    expect(root.classList.contains('d1-mask--value')).toBe(false)
    expect(exposed.getValue()).toBe('-0')
    vi.useRealTimers()
  })

  it('should clear negative sign when deleting a partial selection covering minus and replacing with a digit', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      type: 'number-format',
      fraction: 2,
      language: 'en-US',
      value: '-12.34'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.value).toBe('-12.34')

    input.dispatchEvent(new FocusEvent('focus'))
    input.setSelectionRange(0, 3)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '5', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '5', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()

    expect(input.value).toBe('5.34')
    expect(exposed.getValue()).toBe('5.34')

    input.setSelectionRange(0, 0)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '-', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '-', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()
    expect(input.value).toBe('-5.34')

    input.setSelectionRange(0, 1)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()
    expect(input.value).toBe('5.34')
    expect(exposed.getValue()).toBe('5.34')

    vi.useRealTimers()
  })

  it('should auto-insert leading zero when typing decimal separator first on empty numeric mask (negative and positive)', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      type: 'number-format',
      fraction: true,
      language: 'en-US'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    input.dispatchEvent(new FocusEvent('focus'))
    input.setSelectionRange(0, 0)

    for (const key of ['-', '.', '2', '3']) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      input.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    expect(input.value).toBe('-0.23')
    expect(exposed.getValue()).toBe('-0.23')

    const { container: ruContainer, exposed: ruExposed } = await mountMask({
      type: 'number-format',
      fraction: 2,
      language: 'ru-RU'
    })

    const ruInput = ruContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    ruInput.dispatchEvent(new FocusEvent('focus'))
    ruInput.setSelectionRange(0, 0)

    for (const key of [',', '2', '3']) {
      ruInput.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      ruInput.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    expect(ruInput.value).toBe('0,23')
    expect(ruExposed.getValue()).toBe('0.23')

    vi.useRealTimers()
  })

  it('should render, edit, and backspace 4-byte Unicode emoji surrogate pairs without U+FFFD replacement', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      mask: '******************************',
      match: /.+/,
      value: 'Học tiếng Việt / Привет 🚀🔥✨'
    })

    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    const renderedChars = Array.from(container.querySelectorAll('.d1-mask__character__item'))
      .map(element => element.textContent)

    expect(input.value).toBe('Học tiếng Việt / Привет 🚀🔥✨')
    expect(exposed.getValue()).toBe('Học tiếng Việt / Привет 🚀🔥✨')
    expect(renderedChars).toContain('🚀')
    expect(renderedChars).toContain('🔥')
    expect(renderedChars).toContain('✨')
    expect(renderedChars.join('')).not.toContain('\uFFFD')

    // Backspace from end deletes '✨', then '🔥' cleanly without splitting surrogate pair
    input.dispatchEvent(new FocusEvent('focus'))
    input.setSelectionRange(input.value.length, input.value.length)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()

    expect(input.value).toBe('Học tiếng Việt / Привет 🚀🔥')
    expect(exposed.getValue()).toBe('Học tiếng Việt / Привет 🚀🔥')
    expect(input.selectionStart).toBe(input.value.length)

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()

    expect(input.value).toBe('Học tiếng Việt / Привет 🚀')
    expect(exposed.getValue()).toBe('Học tiếng Việt / Привет 🚀')
    expect(input.selectionStart).toBe(input.value.length)

    vi.useRealTimers()
  })

  it('should preserve inputAttrs.placeholder and default to empty string when omitted', async () => {
    const { container: withPlaceholder } = await mountMask({
      mask: '+1-***-***-****',
      inputAttrs: { placeholder: 'Enter phone number' }
    })
    expect(withPlaceholder.querySelector('input.d1-mask__input')?.getAttribute('placeholder')).toBe('Enter phone number')

    const { container: withoutPlaceholder } = await mountMask({
      mask: '+1-***-***-****'
    })
    expect(withoutPlaceholder.querySelector('input.d1-mask__input')?.getAttribute('placeholder')).toBe('')
  })

  it('should preserve user-entered date across locale switches when mounted empty without name', async () => {
    vi.useFakeTimers()
    const { container, props, exposed } = await mountMask({
      type: 'date',
      language: 'en-US'
    })
    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    input.dispatchEvent(new FocusEvent('focus'))
    input.setSelectionRange(0, 0)

    for (const key of Array.from('09232026')) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      input.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    expect(input.value).toBe('09/23/2026')
    expect(exposed.getValue()).toBe('2026-09-23')

    props.language = 'ru-RU'
    await nextTick()
    await nextTick()

    expect(input.value).toBe('23.09.2026')
    expect(exposed.getValue()).toBe('2026-09-23')
    vi.useRealTimers()
  })

  it('should position caret for immediate typing after clear() on right-aligned currency mask', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      type: 'currency',
      currency: 'USD',
      language: 'en-US',
      value: '123'
    })
    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.value).toBe('$123.00')

    expect(exposed.clear()).toBe(true)
    vi.runAllTimers()
    await nextTick()
    expect(input.value).toBe('$0.00')
    expect(input.selectionStart).toBe(1)

    input.dispatchEvent(new KeyboardEvent('keydown', { key: '5', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '5', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()

    expect(input.value).toBe('$5.00')
    expect(exposed.getValue()).toBe('5.0')
    vi.useRealTimers()
  })

  it('should drop stale characters from a longer date type when switching to month and backspacing', async () => {
    vi.useFakeTimers()
    const { container, props, exposed } = await mountMask({
      type: 'day-month',
      language: 'en-US',
      value: '09-23'
    })
    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.value).toBe('09/23')

    props.type = 'month'
    props.value = '09'
    await nextTick()
    await nextTick()
    expect(input.value).toBe('09')

    input.dispatchEvent(new FocusEvent('focus'))
    input.setSelectionRange(2, 2)

    for (let step = 0; step < 2; step++) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
      input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    expect(input.value).toBe('')
    expect(
      Array.from(container.querySelectorAll('.d1-mask__character__item'))
        .map(element => element.textContent)
        .join('')
    ).toBe('mm')

    for (const key of ['0', '7']) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      input.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    expect(input.value).toBe('07')
    expect(exposed.getValue()).toBe('07')
    vi.useRealTimers()
  })

  it('should sync caret position on post-flush immediately after Backspace clearing currency without waiting for rAF', async () => {
    vi.useFakeTimers()
    const { container, exposed } = await mountMask({
      type: 'currency',
      currency: 'EUR',
      language: 'en-US',
      value: '150.50'
    })
    const input = container.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(input.value).toBe('€150.50')

    input.dispatchEvent(new FocusEvent('focus'))
    input.setSelectionRange(0, input.value.length)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }))
    await nextTick()

    expect(input.value).toBe('€0.00')
    expect(input.selectionStart).toBe(1)

    input.dispatchEvent(new KeyboardEvent('keydown', { key: '2', bubbles: true }))
    input.dispatchEvent(new InputEvent('beforeinput', { data: '2', bubbles: true }))
    await nextTick()
    vi.runAllTimers()
    await nextTick()

    expect(input.value).toBe('€2.00')
    expect(exposed.getValue()).toBe('2.0')
    vi.useRealTimers()
  })

  it('should return integer standardized values for zero-decimal currencies and number-format with fraction=0', async () => {
    const { container: vndContainer, exposed: vndExposed } = await mountMask({
      type: 'currency',
      currency: 'VND',
      language: 'vi-VN',
      value: 150000
    })
    const vndInput = vndContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(vndInput.value).toContain('150.000')
    expect(vndExposed.getValue()).toBe('150000')

    const { container: jpyContainer, exposed: jpyExposed } = await mountMask({
      type: 'currency',
      currency: 'JPY',
      language: 'ja-JP',
      value: -1500
    })
    const jpyInput = jpyContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    expect(jpyInput.value).toMatch(/[-\u2212]/)
    expect(jpyExposed.getValue()).toBe('-1500')

    const { exposed: nfExposed } = await mountMask({
      type: 'number-format',
      language: 'en-US',
      fraction: 0,
      value: 42
    })
    expect(nfExposed.getValue()).toBe('42')
  })

  it('should include isFull=false in emitted validation payloads when group or global check fails', async () => {
    vi.useFakeTimers()

    const { container: groupContainer, emitted: groupEmitted } = await mountMask({
      mask: 'AAA-***',
      special: {
        'A': { match: /[0-9a-z]/, pattern: '[0-9]{3}' },
        '*': { match: /[0-9]/ }
      }
    })
    const groupInput = groupContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    groupInput.dispatchEvent(new FocusEvent('focus'))
    groupInput.setSelectionRange(0, 0)

    for (const key of ['a', 'b', 'c']) {
      groupInput.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      groupInput.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    const lastGroupInputLite = [...groupEmitted].reverse().find(args => args[0] === 'inputLite')
    expect(lastGroupInputLite?.[1]).toMatchObject({
      status: false,
      value: 'abc-',
      isFull: false
    })

    const { container: globalContainer, emitted: globalEmitted } = await mountMask({
      mask: '***-***',
      check: '^999-999$'
    })
    const globalInput = globalContainer.querySelector<HTMLInputElement>('input.d1-mask__input')!
    globalInput.dispatchEvent(new FocusEvent('focus'))
    globalInput.setSelectionRange(0, 0)

    for (const key of ['1', '2', '3', '4', '5', '6']) {
      globalInput.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      globalInput.dispatchEvent(new InputEvent('beforeinput', { data: key, bubbles: true }))
      await nextTick()
      vi.runAllTimers()
      await nextTick()
    }

    const lastGlobalInputLite = [...globalEmitted].reverse().find(args => args[0] === 'inputLite')
    expect(lastGlobalInputLite?.[1]).toMatchObject({
      status: false,
      value: '123-456',
      isFull: false
    })

    vi.useRealTimers()
  })
})
