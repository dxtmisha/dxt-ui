import './testWarnings'
import { computed } from 'vue'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import { ServerStorage } from '@dxtmisha/functional'
import { ImageCalculationList } from '../ImageCalculationList'
import { ImageCalculation, MAX_IMAGE_OFFSET } from '../ImageCalculation'

/** Active SSR request context / Активный контекст SSR-запроса */
let request: Record<string, unknown>

beforeEach(() => {
  ServerStorage.reset()
  request = {}
  ServerStorage.init(() => request)
})

afterEach(() => ServerStorage.reset())

describe('ImageCalculationList', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it('should reuse group identity within a request while separating distinct group names', () => {
      const gallery = ImageCalculationList.get('gallery')

      expect(ImageCalculationList.get('gallery')).toBe(gallery)
      expect(ImageCalculationList.get('other')).not.toBe(gallery)
      expect(ImageCalculationList.isSize()).toBe(false)

      gallery.makeWidth(120)
      expect(ImageCalculationList.isSize()).toBe(true)
    })

    it('should reset every group to initial defaults without discarding group instances', () => {
      const gallery = ImageCalculationList.get('gallery')
      const other = ImageCalculationList.get('other')

      gallery.makeWidth(100).makeOffsetWidth(20).makeFactorMax(0.5)
      other.makeHeight(200).makeOffsetHeight(30).makeFactorMax(0.25)

      ImageCalculationList.reset()

      expect(ImageCalculationList.get('gallery')).toBe(gallery)
      expect(ImageCalculationList.get('other')).toBe(other)
      expect(ImageCalculationList.isSize()).toBe(false)

      for (const calculation of [gallery, other]) {
        expect([calculation.width, calculation.height, calculation.factorMax]).toEqual([0, 0, 1])
        expect([calculation.offsetWidth, calculation.offsetHeight]).toEqual([MAX_IMAGE_OFFSET, MAX_IMAGE_OFFSET])
      }
    })

    it('should discard unused groups and reset retained instances only in the current request', () => {
      const firstRequest = request
      const first = ImageCalculationList.get('gallery').makeWidth(240)
      request = {}
      const removed = ImageCalculationList.get('gallery').makeWidth(120)
      const retained = ImageCalculationList.get('').makeFactorMax(0.5)
      const groups = new Set([''])

      ImageCalculationList.reset(groups)

      expect(removed.width).toBe(0)
      expect(ImageCalculationList.get('gallery')).not.toBe(removed)
      expect(ImageCalculationList.get('')).toBe(retained)
      expect(retained.factorMax).toBe(1)
      expect(groups).toEqual(new Set(['']))

      ImageCalculationList.reset(new Set())
      expect(ImageCalculationList.get('')).not.toBe(retained)
      request = firstRequest
      expect(ImageCalculationList.get('gallery')).toBe(first)
      expect(first.width).toBe(240)
    })

    it('should preserve exact return types for static methods', () => {
      expectTypeOf(ImageCalculationList.get('gallery')).toEqualTypeOf<ImageCalculation>()
      expectTypeOf(ImageCalculationList.isSize()).toEqualTypeOf<boolean>()
      expectTypeOf(ImageCalculationList.reset()).toEqualTypeOf<void>()
    })

    it('should preserve Vue reactivity on factorMax across reset and subsequent updates', () => {
      const gallery = ImageCalculationList.get('gallery')
      const factor = computed(() => ImageCalculationList.get('gallery').factorMax)

      expect(factor.value).toBe(1)

      gallery.makeFactorMax(0.4)
      expect(factor.value).toBe(0.4)

      ImageCalculationList.reset()
      expect(factor.value).toBe(1)

      gallery.makeWidth(320).makeFactorMax(0.6)
      expect(ImageCalculationList.isSize()).toBe(true)
      expect(factor.value).toBe(0.6)
    })
  })

  describe('Boundary values, empty states, and multi-group size aggregation', () => {
    it('should report isSize() true when at least one group has width or height > 0', () => {
      const first = ImageCalculationList.get('first')
      const second = ImageCalculationList.get('second')

      expect(ImageCalculationList.isSize()).toBe(false)

      second.makeHeight(50)
      expect(first.isSize()).toBe(false)
      expect(second.isSize()).toBe(true)
      expect(ImageCalculationList.isSize()).toBe(true)
    })

    it('should keep isSize() false when only offset dimensions or factorMax are modified', () => {
      const gallery = ImageCalculationList.get('gallery')

      gallery.makeOffsetWidth(120).makeOffsetHeight(80).makeFactorMax(0.5)

      expect(gallery.isSize()).toBe(false)
      expect(ImageCalculationList.isSize()).toBe(false)
    })

    it('should safely reset an empty request without creating groups or emitting warnings', () => {
      ImageCalculationList.reset()
      expect(ImageCalculationList.isSize()).toBe(false)
    })

    it('should treat empty and whitespace-only strings as distinct group names', () => {
      const empty = ImageCalculationList.get('')
      const spaces = ImageCalculationList.get('   ')
      const tabs = ImageCalculationList.get('\t\n')

      expect(empty).not.toBe(spaces)
      expect(empty).not.toBe(tabs)
      expect(spaces).not.toBe(tabs)
      expect(ImageCalculationList.get('   ')).toBe(spaces)
    })
  })

  describe('Security and prototype integrity', () => {
    it.each([
      '__proto__',
      'constructor',
      'prototype',
      'toString'
    ])('should safely manage special Object.prototype property name %j without prototype pollution', (groupName) => {
      const group = ImageCalculationList.get(groupName)

      group.makeWidth(150)

      expect(group).toBeInstanceOf(ImageCalculation)
      expect(group.is(groupName)).toBe(true)
      expect(ImageCalculationList.get(groupName)).toBe(group)
      expect(({} as Record<string, unknown>)[groupName]).not.toBe(group)
    })
  })

  describe('Multilingual and Unicode group names', () => {
    it.each([
      '',
      'галерея',
      'bộ-sưu-tập',
      '画廊',
      '🖼️-gallery'
    ])('should store and retrieve calculation groups with name %j', (groupName) => {
      const group = ImageCalculationList.get(groupName)
      expect(group.is(groupName)).toBe(true)
      expect(ImageCalculationList.get(groupName)).toBe(group)
    })
  })

  describe('Statefulness, SSR safety, and request isolation', () => {
    it('should isolate identical group names and mutations between concurrent SSR requests', () => {
      const firstRequest = request
      const firstGroup = ImageCalculationList.get('gallery').makeWidth(100)

      request = {}
      const secondGroup = ImageCalculationList.get('gallery')

      expect(secondGroup).not.toBe(firstGroup)
      expect(secondGroup.width).toBe(0)

      secondGroup.makeWidth(200)
      request = firstRequest

      expect(ImageCalculationList.get('gallery')).toBe(firstGroup)
      expect(firstGroup.width).toBe(100)
    })
  })
})
