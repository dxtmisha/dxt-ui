import './testWarnings'
import { describe, expect, it } from 'vitest'

import { MotionFadeSlides } from '../MotionFadeSlides'

describe('MotionFadeSlides', () => {
  const slides = new MotionFadeSlides({
    first: () => 'First',
    second: () => 'Second',
    third: () => 'Third'
  })

  it.each([
    ['second', 1, 'third'],
    ['third', 1, 'first'],
    ['first', -1, 'third'],
    ['unknown', 1, 'first'],
    [undefined, -1, 'first']
  ])('should resolve %s shifted by %i to %s', (current, step, expected) => {
    expect(slides.getByStep(current, step)).toBe(expected)
  })

  it.each([
    ['second', true],
    ['unknown', false],
    [undefined, false]
  ])('should check the slide %s', (key, expected) => {
    expect(slides.is(key)).toBe(expected)
  })

  it('should return undefined without slots', () => {
    expect(new MotionFadeSlides().getByStep('first', 1)).toBeUndefined()
  })
})
