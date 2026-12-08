import { describe, it, expect, expectTypeOf, vi, beforeEach } from 'vitest'
import { computed, effectScope, ref, type ComputedRef } from 'vue'
import { MaskValueBasic } from '../MaskValueBasic'
import type { MaskCharacter } from '../MaskCharacter'
import type { MaskItem } from '../MaskItem'
import type { MaskSpecial } from '../MaskSpecial'

const createHarness = (
  initialOptions: {
    maskChars?: string[]
    enteredChars?: string[]
    specialChars?: string[]
  } = {}
) => {
  const maskChars = ref<string[]>(initialOptions.maskChars ?? ['+', '1', ' ', '*', '*', '*'])
  const enteredChars = ref<string[]>(initialOptions.enteredChars ?? ['5', '6', '7'])
  const specialSet = new Set(initialOptions.specialChars ?? ['*'])

  const isSpecialSpy = vi.fn((char: string) => specialSet.has(char))

  const characterMock = {
    item: enteredChars
  } as unknown as MaskCharacter

  const maskMock = {
    item: computed(() => maskChars.value)
  } as unknown as MaskItem

  const specialMock = {
    isSpecial: isSpecialSpy
  } as unknown as MaskSpecial

  const instance = new MaskValueBasic(
    () => characterMock,
    () => maskMock,
    () => specialMock
  )

  return {
    instance,
    maskChars,
    enteredChars,
    isSpecialSpy
  }
}

describe('MaskValueBasic', () => {
  let harness: ReturnType<typeof createHarness>

  beforeEach(() => {
    harness = createHarness()
  })

  it('should assemble static mask characters and entered characters into basic value', () => {
    expect(harness.instance.item.value).toBe('+1 567')
    expect(harness.instance.is()).toBe(true)
    expect(harness.instance.getLength()).toBe(6)
  })

  it('should retrieve characters by index and return undefined for negative or out-of-range indices', () => {
    expect(harness.instance.getChar(0)).toBe('+')
    expect(harness.instance.getChar(1)).toBe('1')
    expect(harness.instance.getChar(2)).toBe(' ')
    expect(harness.instance.getChar(3)).toBe('5')
    expect(harness.instance.getChar(5)).toBe('7')
    expect(harness.instance.getChar(-1)).toBeUndefined()
    expect(harness.instance.getChar(6)).toBeUndefined()
    expect(harness.instance.getChar(99)).toBeUndefined()
  })

  it('should stop assembling when entered characters are exhausted before subsequent special slots', () => {
    harness.enteredChars.value = ['5']

    expect(harness.instance.item.value).toBe('+1 5')
    expect(harness.instance.getLength()).toBe(4)
  })

  it('should retain leading static prefix when no characters are entered and stop at first special slot', () => {
    harness.enteredChars.value = []

    expect(harness.instance.item.value).toBe('+1 ')
    expect(harness.instance.is()).toBe(true)
    expect(harness.instance.getLength()).toBe(3)
  })

  it('should include static separators and trailing suffix once preceding special slots are filled', () => {
    const currencyHarness = createHarness({
      maskChars: ['n', 'n', ',', 'f', 'f', ' ', '₽'],
      enteredChars: ['1', '2', '3', '4'],
      specialChars: ['n', 'f']
    })

    expect(currencyHarness.instance.item.value).toBe('12,34 ₽')
    expect(currencyHarness.instance.getLength()).toBe(7)

    currencyHarness.enteredChars.value = ['1', '2']
    expect(currencyHarness.instance.item.value).toBe('12,')
    expect(currencyHarness.instance.getLength()).toBe(3)
  })

  it('should ignore extra entered characters beyond available special slots in mask', () => {
    harness.enteredChars.value = ['5', '6', '7', '8', '9']

    expect(harness.instance.item.value).toBe('+1 567')
    expect(harness.instance.getLength()).toBe(6)
  })

  it('should return empty string and is() false when mask is empty or starts with special slot and has no input', () => {
    harness.maskChars.value = []
    harness.enteredChars.value = []

    expect(harness.instance.item.value).toBe('')
    expect(harness.instance.is()).toBe(false)
    expect(harness.instance.getLength()).toBe(0)
    expect(harness.instance.getChar(0)).toBeUndefined()

    harness.maskChars.value = ['*', '*', '*']
    expect(harness.instance.item.value).toBe('')
    expect(harness.instance.is()).toBe(false)
  })

  it('should reactively update computed item on mask or character changes and clean up scope', () => {
    const scope = effectScope()
    let trackedValue!: ComputedRef<string>

    scope.run(() => {
      trackedValue = computed(() => harness.instance.item.value)
    })

    expect(trackedValue.value).toBe('+1 567')

    harness.enteredChars.value = ['9', '0']
    expect(trackedValue.value).toBe('+1 90')

    harness.maskChars.value = ['*', '-', '*']
    expect(trackedValue.value).toBe('9-0')

    scope.stop()
  })

  it('should keep state isolated across separate instances', () => {
    const first = createHarness({
      maskChars: ['*', '*'],
      enteredChars: ['1', '2']
    })
    const second = createHarness({
      maskChars: ['*', '*'],
      enteredChars: ['8', '9']
    })

    expect(first.instance.item.value).toBe('12')
    expect(second.instance.item.value).toBe('89')
  })

  it('should preserve 4-byte Unicode surrogate pairs in chars, getChar, getLength, and getSelectionOffset', () => {
    const emojiHarness = createHarness({
      maskChars: ['+', ' ', '*', '*', '*'],
      enteredChars: ['🚀', '🔥', '✨']
    })

    expect(emojiHarness.instance.chars.value).toEqual(['+', ' ', '🚀', '🔥', '✨'])
    expect(emojiHarness.instance.item.value).toBe('+ 🚀🔥✨')
    expect(emojiHarness.instance.getLength()).toBe(5)
    expect(emojiHarness.instance.getChar(2)).toBe('🚀')
    expect(emojiHarness.instance.getChar(3)).toBe('🔥')
    expect(emojiHarness.instance.getChar(4)).toBe('✨')
    expect(emojiHarness.instance.getSelectionOffset(0)).toBe(0)
    expect(emojiHarness.instance.getSelectionOffset(2)).toBe(2)
    expect(emojiHarness.instance.getSelectionOffset(3)).toBe(4)
    expect(emojiHarness.instance.getSelectionOffset(4)).toBe(6)
    expect(emojiHarness.instance.getSelectionOffset(5)).toBe(7)
    expect(emojiHarness.instance.getSelectionOffset(2, 'a🚀b')).toBe(3)
    expect(emojiHarness.instance.getSelectionOffset(-1, 'a🚀b')).toBe(0)
  })

  it('should match public TypeScript property and method signatures', () => {
    expectTypeOf(harness.instance.chars).toEqualTypeOf<ComputedRef<string[]>>()
    expectTypeOf(harness.instance.item).toEqualTypeOf<ComputedRef<string>>()
    expectTypeOf(harness.instance.is).returns.toEqualTypeOf<boolean>()
    expectTypeOf(harness.instance.getChar).returns.toEqualTypeOf<string | undefined>()
    expectTypeOf(harness.instance.getLength).returns.toEqualTypeOf<number>()
    expectTypeOf(harness.instance.getSelectionOffset).returns.toEqualTypeOf<number>()
  })
})
