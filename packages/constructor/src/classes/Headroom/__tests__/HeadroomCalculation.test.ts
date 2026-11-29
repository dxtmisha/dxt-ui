// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import * as functionalBasic from '@dxtmisha/functional-basic'
import { HeadroomCalculation } from '../HeadroomCalculation'
import { HeadroomElement } from '../HeadroomElement'
import type { HeadroomEventItem, HeadroomPropsInclude } from '../../../types/headroomTypes'

vi.mock('@dxtmisha/functional-basic', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/functional-basic')>()

  return {
    ...actual,
    isDomRuntime: vi.fn(() => true)
  }
})

describe('HeadroomCalculation', () => {
  const naming = new DesignName('d-headroom')
  const originalScrollY = window.scrollY

  const createRect = (top: number, height: number): DOMRect => ({
    top,
    height,
    left: 0,
    right: 300,
    bottom: top + height,
    width: 300,
    x: 0,
    y: top,
    toJSON: () => ({})
  })

  const setWindowScrollY = (value: number): void => {
    Object.defineProperty(window, 'scrollY', {
      value,
      writable: true,
      configurable: true
    })
  }

  beforeEach(() => {
    vi.mocked(functionalBasic.isDomRuntime).mockReturnValue(true)
    setWindowScrollY(0)
  })

  afterEach(() => {
    document.body.innerHTML = ''
    setWindowScrollY(originalScrollY)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Initial state, getters & reactive metrics)', () => {
    it('initializes with zeroed reactive values and preserves exact TypeScript types', () => {
      const props = reactive<HeadroomPropsInclude>({})
      const element = new HeadroomElement(props, ref(undefined), naming)
      const calculation = new HeadroomCalculation(props, element)

      expect(calculation.value.value).toBe(0)
      expect(calculation.disappearsValue.value).toBe(0)
      expect(calculation.isSticky.value).toBe(false)
      expect(calculation.transformThreshold).toBe(0)
      expect(calculation.transformValue.value).toBe(0)
      expect(calculation.transformPercent.value).toBe(0)
      expect(calculation.eventItem).toEqual({
        value: 0,
        disappearsValue: 0,
        isSticky: false,
        transformThreshold: 0,
        transformValue: 0,
        transformPercent: 0,
        valueDifference: 0
      })

      expectTypeOf(calculation.eventItem).toEqualTypeOf<HeadroomEventItem>()
      expectTypeOf(calculation.transformThreshold).toEqualTypeOf<number>()
      expectTypeOf(calculation.update()).toEqualTypeOf<HeadroomCalculation>()
      expectTypeOf(calculation.reset()).toEqualTypeOf<HeadroomCalculation>()
    })

    it('tracks scroll value, valueDifference, capped transform metrics, and supports chaining & reset', () => {
      const props = reactive<HeadroomPropsInclude>({ transformThreshold: 100 })
      const element = new HeadroomElement(props, ref(undefined), naming)
      const calculation = new HeadroomCalculation(props, element)

      setWindowScrollY(50)
      expect(calculation.update()).toBe(calculation)

      expect(calculation.value.value).toBe(50)
      expect(calculation.isSticky.value).toBe(true)
      expect(calculation.transformValue.value).toBe(50)
      expect(calculation.transformPercent.value).toBe(0.5)
      expect(calculation.eventItem.valueDifference).toBe(-50)

      setWindowScrollY(160)
      expect(calculation.updateValue()).toBe(calculation)
      expect(calculation.updateDisappears()).toBe(calculation)

      expect(calculation.transformValue.value).toBe(100)
      expect(calculation.transformPercent.value).toBe(1)
      expect(calculation.eventItem.valueDifference).toBe(-110)

      setWindowScrollY(80)
      calculation.update()

      expect(calculation.transformValue.value).toBe(80)
      expect(calculation.transformPercent.value).toBe(0.8)
      expect(calculation.eventItem.valueDifference).toBe(80)

      expect(calculation.reset()).toBe(calculation)
      expect(calculation.value.value).toBe(0)
      expect(calculation.disappearsValue.value).toBe(0)
      expect(calculation.isSticky.value).toBe(false)
      expect(calculation.transformValue.value).toBe(0)
      expect(calculation.transformPercent.value).toBe(0)
      expect(calculation.eventItem.valueDifference).toBe(0)
    })

    it('reacts immediately to reactive props.transformThreshold changes', () => {
      const props = reactive<HeadroomPropsInclude>({ transformThreshold: 100 })
      const element = new HeadroomElement(props, ref(undefined), naming)
      const calculation = new HeadroomCalculation(props, element)

      setWindowScrollY(50)
      calculation.update()

      expect(calculation.transformValue.value).toBe(50)
      expect(calculation.transformPercent.value).toBe(0.5)

      props.transformThreshold = 200
      expect(calculation.transformThreshold).toBe(200)
      expect(calculation.transformValue.value).toBe(50)
      expect(calculation.transformPercent.value).toBe(0.25)

      props.transformThreshold = 25
      expect(calculation.transformValue.value).toBe(25)
      expect(calculation.transformPercent.value).toBe(1)

      props.transformThreshold = 0
      expect(calculation.transformValue.value).toBe(0)
      expect(calculation.transformPercent.value).toBe(0)
    })

    it('returns exact 1 for transformPercent on thresholds sensitive to reciprocal rounding', () => {
      const props = reactive<HeadroomPropsInclude>({ transformThreshold: 49 })
      const element = new HeadroomElement(props, ref(undefined), naming)
      const calculation = new HeadroomCalculation(props, element)

      for (const threshold of [49, 98, 196]) {
        props.transformThreshold = threshold
        setWindowScrollY(threshold)
        calculation.update()

        expect(calculation.transformValue.value).toBe(threshold)
        expect(calculation.transformPercent.value).toBe(1)
      }
    })

    it('supports pre-scrolled mount synchronization via updateValue() followed by update()', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 60))

      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new HeadroomCalculation(props, element)

      setWindowScrollY(200)
      calculation.updateValue()
      calculation.update()

      expect(calculation.value.value).toBe(200)
      expect(calculation.isSticky.value).toBe(true)
      expect(calculation.eventItem.valueDifference).toBe(0)
      expect(calculation.disappearsValue.value).toBe(0)
    })
  })

  describe('Disappears offset calculation & layout reflow avoidance', () => {
    it('calculates progressive hide, clamped max offset, smooth reveal, and resets to +0', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)

      let mockTop = 0
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockImplementation(() => createRect(mockTop, 60))

      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 0
      })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new HeadroomCalculation(props, element)

      // 40px scroll down: moveOffset = 0 + (-40) = -40
      setWindowScrollY(40)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(-40)

      // 300px scroll down with top = -50: clamped to -(60 + 64) = -124
      mockTop = -50
      setWindowScrollY(300)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(-124)

      // Scroll up 50px from 300 to 250 while top = -124: moveOffset = -124 + 50 = -74
      mockTop = -124
      setWindowScrollY(250)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(-74)

      // Scroll up 100px from 250 to 150 while top = -74: moveOffset = +26 >= 0 => 0
      mockTop = -74
      setWindowScrollY(150)
      calculation.update()
      expect(Object.is(calculation.disappearsValue.value, 0)).toBe(true)

      // Scroll back to 0: avoids -0
      mockTop = -20
      setWindowScrollY(0)
      calculation.update()
      expect(Object.is(calculation.disappearsValue.value, 0)).toBe(true)

      // Disabling disappears resets disappearsValue to 0
      props.disappears = false
      calculation.updateDisappears()
      expect(calculation.disappearsValue.value).toBe(0)
    })

    it('keeps disappears offset at 0 while element is still below top edge (e.g. under a banner)', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)

      let mockTop = 80
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockImplementation(() => createRect(mockTop, 60))

      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new HeadroomCalculation(props, element)

      // Scroll down 30px, element still at top = 50 -> moveOffset = 50 - 30 = +20 >= 0
      mockTop = 50
      setWindowScrollY(30)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(0)

      // Reach top edge (top = 0) after scrolling 50px more -> moveOffset = 0 - 50 = -50
      mockTop = 0
      setWindowScrollY(80)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(-50)
    })

    it('delays disappears until transformThreshold is reached and skips getPosition() reflows early', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)

      const rectSpy = vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 50))

      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 100
      })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new HeadroomCalculation(props, element)

      // At scroll = 0: early return without layout read
      setWindowScrollY(0)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(0)
      expect(rectSpy).not.toHaveBeenCalled()

      // Within transformThreshold (50 < 100): early return without layout read
      setWindowScrollY(50)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(0)
      expect(rectSpy).not.toHaveBeenCalled()

      // Past transformThreshold (150 >= 100): reads geometry and computes disappears offset
      setWindowScrollY(150)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(-100)
      expect(rectSpy).toHaveBeenCalledTimes(1)
    })

    it('computes disappears offset relative to custom scrollElement container', () => {
      const container = document.createElement('div')
      container.scrollTop = 0
      document.body.appendChild(container)

      const header = document.createElement('div')
      container.appendChild(header)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(120, 400))
      vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(createRect(120, 60))

      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        scrollElement: container
      })
      const element = new HeadroomElement(props, ref(header), naming)
      const calculation = new HeadroomCalculation(props, element)

      container.scrollTop = 35
      calculation.update()

      expect(calculation.value.value).toBe(35)
      expect(calculation.disappearsValue.value).toBe(-35)
    })

    it('returns 0 and skips getPosition() when main element is absent or disappears is false', () => {
      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const element = new HeadroomElement(props, ref(undefined), naming)
      const positionSpy = vi.spyOn(element, 'getPosition')
      const calculation = new HeadroomCalculation(props, element)

      setWindowScrollY(100)
      calculation.update()

      expect(calculation.disappearsValue.value).toBe(0)
      expect(positionSpy).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, negative overscroll, and numeric extremes', () => {
    it('prevents negative transform metrics and positive disappearsValue during negative overscroll bounce', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      const rectSpy = vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 60))

      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 100
      })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new HeadroomCalculation(props, element)

      // iOS/macOS elastic pull-down at top of page: scrollY = -30
      setWindowScrollY(-30)
      calculation.update()

      expect(calculation.isSticky.value).toBe(false)
      expect(calculation.transformValue.value).toBe(0)
      expect(calculation.transformPercent.value).toBe(0)
      expect(Object.is(calculation.disappearsValue.value, 0)).toBe(true)

      // Elastic bounce-back toward 0: scrollY = -10 (valueDifference = -20)
      props.transformThreshold = 0
      setWindowScrollY(-10)
      calculation.update()

      expect(calculation.isSticky.value).toBe(false)
      expect(calculation.transformValue.value).toBe(0)
      expect(calculation.transformPercent.value).toBe(0)
      expect(Object.is(calculation.disappearsValue.value, 0)).toBe(true)
      expect(rectSpy).not.toHaveBeenCalled()
    })

    it.each([
      0,
      -0,
      -10,
      -100,
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY
    ])('normalizes invalid or non-positive transformThreshold (%s) to 0', (invalidThreshold) => {
      const props = reactive<HeadroomPropsInclude>({
        transformThreshold: invalidThreshold
      })
      const element = new HeadroomElement(props, ref(undefined), naming)
      const calculation = new HeadroomCalculation(props, element)

      setWindowScrollY(50)
      calculation.update()

      expect(Object.is(calculation.transformThreshold, 0)).toBe(true)
      expect(Object.is(calculation.transformValue.value, 0)).toBe(true)
      expect(Object.is(calculation.transformPercent.value, 0)).toBe(true)
    })

    it('handles NaN scroll position safely without propagating NaN to derived states', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 60))

      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 100
      })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new HeadroomCalculation(props, element)

      setWindowScrollY(Number.NaN)
      calculation.update()

      expect(calculation.isSticky.value).toBe(false)
      expect(calculation.transformValue.value).toBe(0)
      expect(calculation.transformPercent.value).toBe(0)
      expect(calculation.disappearsValue.value).toBe(0)
    })

    it('clamps disappears offset to -64 when element height is 0 and normalizes -0 moveOffset', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)

      let mockTop = 0
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockImplementation(() => createRect(mockTop, 0))

      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new HeadroomCalculation(props, element)

      setWindowScrollY(200)
      calculation.update()
      expect(calculation.disappearsValue.value).toBe(-64)

      // Top = -0 and zero scroll difference yields +0 (never -0)
      mockTop = -0
      calculation.update()
      expect(Object.is(calculation.disappearsValue.value, 0)).toBe(true)
    })
  })

  describe('Protected extensibility hooks', () => {
    it('allows subclasses to override getDisappearsOffset and access protected state', () => {
      class CustomHeadroomCalculation extends HeadroomCalculation {
        getPreviousValue(): number {
          return this.valuePrevious.value
        }

        getDifferenceValue(): number {
          return this.valueDifference.value
        }

        readBaseOffset(): number {
          return super.getDisappearsOffset()
        }

        protected override getDisappearsOffset(): number {
          return -42
        }
      }

      const htmlElement = document.createElement('div')
      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const element = new HeadroomElement(props, ref(htmlElement), naming)
      const calculation = new CustomHeadroomCalculation(props, element)

      setWindowScrollY(25)
      calculation.update()

      expect(calculation.getPreviousValue()).toBe(0)
      expect(calculation.getDifferenceValue()).toBe(-25)
      expect(calculation.disappearsValue.value).toBe(-42)

      // Calling base getDisappearsOffset when element ref is cleared still returns 0 safely
      const emptyElement = new HeadroomElement(props, ref(undefined), naming)
      const emptyCalculation = new CustomHeadroomCalculation(props, emptyElement)
      expect(emptyCalculation.readBaseOffset()).toBe(0)
    })
  })

  describe('Immutability and instance isolation', () => {
    it('does not mutate frozen props, returns detached eventItem snapshots, and isolates instances', () => {
      const propsA: Readonly<HeadroomPropsInclude> = Object.freeze({
        disappears: true,
        transformThreshold: 100
      })
      const propsB: Readonly<HeadroomPropsInclude> = Object.freeze({
        disappears: false,
        transformThreshold: 200
      })

      const containerA = document.createElement('div')
      containerA.scrollTop = 60
      const containerB = document.createElement('div')
      containerB.scrollTop = 20

      const elementA = new HeadroomElement({ ...propsA, scrollElement: containerA }, ref(undefined), naming)
      const elementB = new HeadroomElement({ ...propsB, scrollElement: containerB }, ref(undefined), naming)

      const calculationA = new HeadroomCalculation(propsA, elementA)
      const calculationB = new HeadroomCalculation(propsB, elementB)

      calculationA.update()
      calculationB.update()

      const snapshotA = calculationA.eventItem
      snapshotA.value = 999
      snapshotA.isSticky = false
      snapshotA.transformPercent = 0

      expect(calculationA.eventItem.value).toBe(60)
      expect(calculationA.eventItem.isSticky).toBe(true)
      expect(calculationA.eventItem.transformPercent).toBe(0.6)

      expect(calculationB.eventItem.value).toBe(20)
      expect(calculationB.eventItem.transformPercent).toBe(0.1)
    })
  })

  describe('SSR & non-DOM runtime safety', () => {
    it('executes safely with zeroed scroll and disappears metrics when isDomRuntime returns false', () => {
      vi.mocked(functionalBasic.isDomRuntime).mockReturnValue(false)
      setWindowScrollY(150)

      const props: Readonly<HeadroomPropsInclude> = {
        disappears: true,
        transformThreshold: 100
      }
      const element = new HeadroomElement(props, ref(undefined), naming)
      const calculation = new HeadroomCalculation(props, element)

      expect(() => calculation.update()).not.toThrow()
      expect(calculation.value.value).toBe(0)
      expect(calculation.disappearsValue.value).toBe(0)
      expect(calculation.isSticky.value).toBe(false)
      expect(calculation.transformThreshold).toBe(100)
      expect(calculation.transformValue.value).toBe(0)
      expect(calculation.transformPercent.value).toBe(0)
      expect(calculation.eventItem).toEqual({
        value: 0,
        disappearsValue: 0,
        isSticky: false,
        transformThreshold: 100,
        transformValue: 0,
        transformPercent: 0,
        valueDifference: 0
      })
      expect(() => calculation.reset()).not.toThrow()
    })
  })
})
