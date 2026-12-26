// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'

import { TableVirtualHeights } from '../TableVirtualHeights'
import type { TableProps } from '../props'

describe('TableVirtualHeights', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }

    document.body.innerHTML = ''
  })

  function setupHeights(initialProps: TableProps = {}) {
    const scope = effectScope()
    const props = reactive<TableProps>(initialProps)
    const itemsContainer = document.createElement('tbody')
    document.body.appendChild(itemsContainer)
    const itemsRef = ref<HTMLElement | undefined>(itemsContainer)

    let heights!: TableVirtualHeights
    scope.run(() => {
      heights = new TableVirtualHeights(props, itemsRef)
    })

    cleanups.push(() => {
      scope.stop()
      itemsContainer.remove()
    })

    return { props, itemsContainer, itemsRef, heights }
  }

  it.each([
    { input: undefined, expected: undefined },
    { input: 0, expected: undefined },
    { input: -24, expected: undefined },
    { input: Number.NaN, expected: undefined },
    { input: Number.POSITIVE_INFINITY, expected: undefined },
    { input: '', expected: undefined },
    { input: '   ', expected: undefined },
    { input: '3rem', expected: undefined },
    { input: 'calc(2rem + 4px)', expected: undefined },
    { input: 'px', expected: undefined },
    { input: 44, expected: 44 },
    { input: '52', expected: 52 },
    { input: ' 60px ', expected: 60 },
    { input: '0px', expected: undefined },
    { input: '-12px', expected: undefined }
  ])('should parse defaultHeight=$input as $expected', ({ input, expected }) => {
    expect(TableVirtualHeights.parsePixelHeight(input)).toBe(expected)
  })

  it('should compute prefix sums, range heights, and binary-lifted offsets accurately', () => {
    const { heights } = setupHeights({ defaultHeight: 50 })
    const list = Array.from({ length: 100 }, (_, index) => ({ id: index }))

    expect(TableVirtualHeights.DEFAULT_ROW_HEIGHT).toBe(48)
    expect(heights.getDefaultHeight()).toBe(50)
    expect(heights.isMeasured()).toBe(false)

    heights.ensure(list)

    expect(heights.getPrefixSum(0)).toBe(0)
    expect(heights.getPrefixSum(10)).toBe(500)
    expect(heights.getPrefixSum(200)).toBe(5000)
    expect(heights.getRangeHeight(10, 10)).toBe(0)
    expect(heights.getRangeHeight(15, 10)).toBe(0)
    expect(heights.getRangeHeight(5, 15)).toBe(500)

    expect(heights.findIndexByOffset(-10)).toBe(0)
    expect(heights.findIndexByOffset(0)).toBe(0)
    expect(heights.findIndexByOffset(49)).toBe(0)
    expect(heights.findIndexByOffset(50)).toBe(1)
    expect(heights.findIndexByOffset(50000)).toBe(99)
  })

  it('should guard setRowHeight against out-of-range indices, non-positive values, and tiny deltas', () => {
    const { heights } = setupHeights({ defaultHeight: 50 })
    heights.setAllHeights(5, 50)

    expect(heights.setRowHeight(-1, 80)).toBe(false)
    expect(heights.setRowHeight(5, 80)).toBe(false)
    expect(heights.setRowHeight(1, 0)).toBe(false)
    expect(heights.setRowHeight(1, -10)).toBe(false)

    // Delta <= 0.5 marks the row measured without altering Fenwick sums
    expect(heights.isUnmeasuredInRange(1, 2)).toBe(true)
    expect(heights.setRowHeight(1, 50.4)).toBe(false)
    expect(heights.isUnmeasuredInRange(1, 2)).toBe(false)
    expect(heights.getRangeHeight(1, 2)).toBe(50)

    // Material change updates prefix sums and offset lookup
    expect(heights.setRowHeight(1, 120)).toBe(true)
    expect(heights.getPrefixSum(2)).toBe(170)
    expect(heights.findIndexByOffset(169)).toBe(1)
    expect(heights.findIndexByOffset(170)).toBe(2)
  })

  it('should calibrate default height from DOM rows, bump layoutVersion, and distinguish reset(false) vs reset(true)', () => {
    const { heights, itemsContainer } = setupHeights({ defaultHeight: 40 })
    const list = Array.from({ length: 10 }, (_, index) => ({ id: index }))
    heights.ensure(list)

    const rowA = document.createElement('tr')
    rowA.dataset.virtualIndex = '0'
    Object.defineProperty(rowA, 'offsetHeight', { configurable: true, get: () => 60 })

    const rowB = document.createElement('tr')
    rowB.dataset.virtualIndex = '1'
    Object.defineProperty(rowB, 'offsetHeight', { configurable: true, get: () => 100 })

    itemsContainer.append(rowA, rowB)

    expect(heights.layoutVersion.value).toBe(0)
    expect(heights.updateMeasured()).toBe(true)
    expect(heights.isMeasured()).toBe(true)
    expect(heights.layoutVersion.value).toBe(1)
    // Calibrated average: (60 + 100) / 2 = 80
    expect(heights.getDefaultHeight()).toBe(80)
    expect(heights.getRangeHeight(0, 1)).toBe(60)
    expect(heights.getRangeHeight(1, 2)).toBe(100)
    expect(heights.getRangeHeight(2, 10)).toBe(8 * 80)

    // Repeating with unchanged heights returns false and does not bump layoutVersion
    expect(heights.updateMeasured()).toBe(false)
    expect(heights.layoutVersion.value).toBe(1)

    // invalidateMeasurements clears measured flags so next pass recalibrates
    heights.invalidateMeasurements()
    expect(heights.isUnmeasuredInRange(0, 2)).toBe(true)

    // reset(false) preserves calibrated defaultRowHeight and hasMeasuredRows
    heights.reset(false)
    expect(heights.isMeasured()).toBe(true)
    expect(heights.getDefaultHeight()).toBe(80)

    // reset(true) clears calibration back to props.defaultHeight
    heights.reset(true)
    expect(heights.isMeasured()).toBe(false)
    expect(heights.getDefaultHeight()).toBe(40)
  })
})
