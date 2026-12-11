import './testWarnings'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { computed } from 'vue'
import { ImageCalculation, MAX_IMAGE_OFFSET } from '../ImageCalculation'

describe('ImageCalculation', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it.each(['gallery', '', 'галерея', 'nhóm-ảnh'])('should initialize an isolated group %j with default bounds', (name) => {
      const calculation = new ImageCalculation(name)

      expect(calculation.is(name)).toBe(true)
      expect(calculation.is(`${name}-other`)).toBe(false)
      expect(calculation.isIn(new Set([name]))).toBe(true)
      expect(calculation.isIn(new Set())).toBe(false)
      expect(calculation.isSize()).toBe(false)
      expect([calculation.width, calculation.height, calculation.factorMax]).toEqual([0, 0, 1])
      expect([calculation.offsetWidth, calculation.offsetHeight]).toEqual([MAX_IMAGE_OFFSET, MAX_IMAGE_OFFSET])
    })

    it('should retain independent maxima for physical sizes and minima for offset dimensions', () => {
      const calculation = new ImageCalculation('gallery')

      expect(
        calculation
          .makeWidth(100)
          .makeHeight(200)
          .makeOffsetWidth(80)
          .makeOffsetHeight(60)
      ).toBe(calculation)

      calculation.makeWidth(50).makeHeight(150).makeOffsetWidth(90).makeOffsetHeight(70)
      expect([calculation.width, calculation.height, calculation.offsetWidth, calculation.offsetHeight])
        .toEqual([100, 200, 80, 60])

      calculation.makeWidth(300).makeHeight(400).makeOffsetWidth(40).makeOffsetHeight(30)
      expect([calculation.width, calculation.height, calculation.offsetWidth, calculation.offsetHeight])
        .toEqual([300, 400, 40, 30])
    })

    it('should report isSize() true when only one physical axis is positive', () => {
      const widthOnly = new ImageCalculation('width-only').makeWidth(120)
      expect(widthOnly.isSize()).toBe(true)
      expect(widthOnly.height).toBe(0)

      const heightOnly = new ImageCalculation('height-only').makeHeight(120)
      expect(heightOnly.isSize()).toBe(true)
      expect(heightOnly.width).toBe(0)
    })
  })

  describe('Boundary values and limit thresholds', () => {
    it.each([0, -1, -0.01, NaN, -Infinity])('should ignore non-positive or invalid physical dimension %s', (value) => {
      const calculation = new ImageCalculation('gallery')
      calculation.makeWidth(value).makeHeight(value)

      expect(calculation.isSize()).toBe(false)
      expect([calculation.width, calculation.height]).toEqual([0, 0])
    })

    it.each([MAX_IMAGE_OFFSET, MAX_IMAGE_OFFSET + 1, MAX_IMAGE_OFFSET + 100, NaN, Infinity])('should ignore offset dimensions at or above MAX_IMAGE_OFFSET (%s)', (value) => {
      const calculation = new ImageCalculation('gallery')
      calculation.makeOffsetWidth(value).makeOffsetHeight(value)

      expect([calculation.offsetWidth, calculation.offsetHeight]).toEqual([MAX_IMAGE_OFFSET, MAX_IMAGE_OFFSET])
    })

    it('should accept offset dimensions strictly below MAX_IMAGE_OFFSET (MAX_IMAGE_OFFSET - 1)', () => {
      const calculation = new ImageCalculation('gallery')
      calculation.makeOffsetWidth(MAX_IMAGE_OFFSET - 1).makeOffsetHeight(1)

      expect([calculation.offsetWidth, calculation.offsetHeight]).toEqual([MAX_IMAGE_OFFSET - 1, 1])
    })

    it('should update factorMax via makeFactorMax only when the candidate is strictly smaller', () => {
      const calculation = new ImageCalculation('gallery')

      calculation.makeFactorMax(1)
      expect(calculation.factorMax).toBe(1)

      calculation.makeFactorMax(1.5)
      expect(calculation.factorMax).toBe(1)

      calculation.makeFactorMax(0.75)
      expect(calculation.factorMax).toBe(0.75)

      calculation.makeFactorMax(0.8)
      expect(calculation.factorMax).toBe(0.75)
    })
  })

  describe('Statefulness, isolation, and Vue reactivity', () => {
    it('should preserve a zero scale for a collapsed container until the next calculation', () => {
      const calculation = new ImageCalculation('gallery')
      const other = new ImageCalculation('gallery')

      expectTypeOf(calculation.makeFactorMax).returns.toEqualTypeOf<ImageCalculation>()
      expectTypeOf(calculation.factorMax).toEqualTypeOf<number>()
      expect(calculation.makeFactorMax(0).makeFactorMax(0.5).factorMax).toBe(0)
      expect(other.factorMax).toBe(1)
      expect(calculation.reset().makeFactorMax(0.5).factorMax).toBe(0.5)
    })

    it('should invalidate reactive consumers when factorMax changes or reset() is called', () => {
      const calculation = new ImageCalculation('gallery')
      const scale = computed(() => calculation.factorMax * 100)

      expect(scale.value).toBe(100)
      expect(calculation.makeFactorMax(0.5)).toBe(calculation)
      calculation.makeFactorMax(0.8)
      expect(scale.value).toBe(50)

      calculation.factorMax = 0.25
      expect(scale.value).toBe(25)

      calculation.makeWidth(300).makeHeight(100).makeOffsetWidth(50).makeOffsetHeight(20)
      expect(calculation.reset()).toBe(calculation)

      expect(scale.value).toBe(100)
      expect(calculation.isSize()).toBe(false)
      expect([calculation.width, calculation.height, calculation.offsetWidth, calculation.offsetHeight])
        .toEqual([0, 0, MAX_IMAGE_OFFSET, MAX_IMAGE_OFFSET])
    })
  })
})
