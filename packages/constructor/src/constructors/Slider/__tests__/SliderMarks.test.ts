// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { DesignName } from '@dxtmisha/functional'
import { SliderFocusType } from '../basicTypes'
import { SliderMarks } from '../SliderMarks'
import { SliderMarksData } from '../SliderMarksData'
import type { SliderPropsBasic } from '../props'

function createSliderMarks(props: Partial<SliderPropsBasic> = {}) {
  const fullProps = { ...props } as SliderPropsBasic
  const naming = new DesignName('dxt.slider')
  const marksData = new SliderMarksData(fullProps, naming)
  const marks = new SliderMarks(fullProps, () => marksData)

  return { marks, marksData }
}

describe('SliderMarks', () => {
  it('should return marks data instance', () => {
    const { marks, marksData } = createSliderMarks()
    expect(marks.getData()).toBe(marksData)
  })

  it('should retrieve item from mark list by mark or value and fallback if not found', () => {
    const { marks } = createSliderMarks({
      marks: [
        { mark: 20, value: 200, label: 'Twenty' },
        { mark: 80, value: 800, label: 'Eighty' }
      ]
    })

    expect(marks.getItem(20).label).toBe('Twenty')
    expect(marks.getItem(800, 'value').label).toBe('Eighty')
    expect(marks.getItem(50)).toEqual({ mark: 50, value: 50, label: '50' })
  })

  it('should navigate next and prev values using step without floating-point drift', () => {
    const { marks } = createSliderMarks({
      min: 0,
      max: 1,
      step: 0.1,
      magnet: false
    })

    expect(marks.getMarkNeighbor(0.2, true)).toBe(0.3)
    expect(marks.getMarkNeighbor(0.3, false)).toBe(0.2)
  })

  it('should navigate next and prev values using mark items when magnet is enabled', () => {
    const { marks } = createSliderMarks({
      marks: [0, 25, 75, 100],
      magnet: true
    })

    expect(marks.getMarkNeighbor(25, true)).toBe(75)
    expect(marks.getMarkNeighbor(75, false)).toBe(25)
    expect(marks.getMarkNeighbor(100, true)).toBe(100)
    expect(marks.getMarkNeighbor(0, false)).toBe(0)
  })

  it('should treat min and max as magnet stops when the marks do not reach them', () => {
    const { marks } = createSliderMarks({ min: 0, max: 100, marks: [20, 33], magnet: true })

    expect(marks.getNearest(5)).toBe(0)
    expect(marks.getNearest(90)).toBe(100)
    expect(marks.getMarkNeighbor(0, true)).toBe(20)
    expect(marks.getMarkNeighbor(33, true)).toBe(100)
    expect(marks.getMarkNeighbor(100, false)).toBe(33)
    expect(marks.getMarkNeighbor(20, false)).toBe(0)
  })

  it('should keep a magnet range thumb on a mark when the other thumb blocks it', () => {
    const { marks } = createSliderMarks({ multiple: true, marks: [0, 50, 100], magnet: true })

    expect(marks.checkValue(100, 0, 100, SliderFocusType.min)).toBe(50)
    expect(marks.checkValue(50, 0, 50, SliderFocusType.min)).toBe(0)
    expect(marks.checkValue(0, 0, 100, SliderFocusType.max)).toBe(50)
    expect(marks.checkValue(50, 50, 100, SliderFocusType.max)).toBe(100)
  })

  it('should keep an off-mark magnet value that does not touch the other thumb', () => {
    const { marks } = createSliderMarks({ multiple: true, marks: [0, 50, 100], magnet: true })

    expect(marks.checkValue(10, 10, 40, SliderFocusType.min)).toBe(10)
    expect(marks.checkValue(40, 10, 40, SliderFocusType.max)).toBe(40)
  })

  it('should not stop on magnet marks outside min and max', () => {
    const { marks } = createSliderMarks({ min: 0, max: 100, marks: [-50, 50, 150], magnet: true })

    expect(marks.getNearest(90)).toBe(100)
    expect(marks.getMarkNeighbor(50, true)).toBe(100)
    expect(marks.getMarkNeighbor(50, false)).toBe(0)
  })

  it('should snap to nearest mark only when magnet is enabled', () => {
    const withMagnet = createSliderMarks({
      marks: [0, 30, 80, 100],
      magnet: true
    })
    expect(withMagnet.marks.getNearest(20)).toBe(30)
    expect(withMagnet.marks.getNearest(70)).toBe(80)

    const withoutMagnet = createSliderMarks({
      marks: [0, 30, 80, 100],
      magnet: false
    })
    expect(withoutMagnet.marks.getNearest(20)).toBe(20)
  })

  it('should restrict target value within min/max bounds in single mode', () => {
    const { marks } = createSliderMarks({
      min: 0,
      max: 100,
      multiple: false
    })

    expect(marks.checkValue(50, 0, 100, SliderFocusType.max)).toBe(50)
    expect(marks.checkValue(-20, 0, 100, SliderFocusType.max)).toBe(0)
    expect(marks.checkValue(150, 0, 100, SliderFocusType.max)).toBe(100)
  })

  it('should restrict min/max values respecting minimumDistance without exceeding outer range bounds', () => {
    const { marks } = createSliderMarks({
      min: 0,
      max: 100,
      minimumDistance: 10,
      multiple: true
    })

    expect(marks.checkValue(55, 20, 60, SliderFocusType.min)).toBe(50)
    expect(marks.checkValue(45, 40, 80, SliderFocusType.max)).toBe(50)

    // Extreme boundary: minCurrent + minimumDistance > maxNumber must never exceed maxNumber
    expect(marks.checkValue(98, 95, 100, SliderFocusType.max)).toBe(100)
    // Extreme boundary: maxCurrent - minimumDistance < minNumber must never go below minNumber
    expect(marks.checkValue(2, 0, 5, SliderFocusType.min)).toBe(0)
  })

  it('should calculate value from percentage via toMark', () => {
    const { marks } = createSliderMarks({
      min: 0,
      max: 100,
      step: 5
    })

    expect(marks.toMark(50)).toBe(50)
    expect(marks.toMark(23)).toBe(25)
  })

  it('should reach every magnet mark by pointer when the step is coarser than the marks', () => {
    const { marks } = createSliderMarks({ min: 0, max: 1, step: 1, marks: [0, 0.25, 0.5, 0.75, 1], magnet: true })

    expect(marks.toMark(50)).toBe(0.5)
    expect(marks.toMark(30)).toBe(0.25)
    expect(marks.toMark(70)).toBe(0.75)
  })

  it('should choose the nearest magnet mark from the pointer position, not from the step grid', () => {
    const { marks } = createSliderMarks({ step: 30, marks: [0, 40, 100], magnet: true })

    expect(marks.toMark(16)).toBe(0)
    expect(marks.toMark(24)).toBe(40)
  })

  it('should keep the exact minimum distance between magnet thumbs on decimal marks', () => {
    const { marks } = createSliderMarks({
      multiple: true,
      min: 0,
      max: 0.4,
      step: 0.1,
      minimumDistance: 0.1,
      marks: [0, 0.1, 0.2, 0.3, 0.4],
      magnet: true
    })

    expect(marks.checkValue(0.2, 0, 0.3, SliderFocusType.min)).toBe(0.2)
    expect(marks.checkValue(0.3, 0.2, 0.4, SliderFocusType.max)).toBe(0.3)
  })

  it('should keep step navigation when magnet is enabled without marks', () => {
    const { marks } = createSliderMarks({ min: 0, max: 100, step: 5, magnet: true })

    expect(marks.getMarkNeighbor(50, true)).toBe(55)
    expect(marks.getMarkNeighbor(50, false)).toBe(45)
  })
})
