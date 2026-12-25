// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionFadeSize } from '../MotionFadeSize'
import type { MotionFadeProps } from '../props'

describe('MotionFadeSize', () => {
  const naming = new DesignName('d1.motion-fade')

  afterEach(() => vi.unstubAllGlobals())

  const create = (props: MotionFadeProps) => {
    const element = document.createElement('div')
    const slide = document.createElement('div')
    const size = { width: '100px', height: '40px' }
    const cancel = vi.fn()
    const animate = vi.fn(() => ({ cancel }))

    slide.className = 'd1-motionFade__slide--active'
    element.appendChild(slide)
    element.animate = animate as unknown as HTMLElement['animate']
    slide.animate = animate as unknown as HTMLElement['animate']

    vi.stubGlobal('getComputedStyle', () => ({
      ...size,
      transitionDuration: '0.3s',
      transitionTimingFunction: 'linear'
    }))

    return {
      animate,
      cancel,
      size,
      helper: new MotionFadeSize(props, ref(element), naming)
    }
  }

  it('should do nothing when the animation is disabled', async () => {
    const { helper, size, animate } = create({})

    helper.start()?.()
    size.height = '80px'
    await nextTick()

    expect(animate).not.toHaveBeenCalled()
  })

  it('should not animate an unchanged size', async () => {
    const { helper, animate } = create({ animationSize: true })

    helper.start()?.()
    await nextTick()

    expect(animate).not.toHaveBeenCalled()
  })

  it('should hold the slide widths when the width changes and cancel on the next run', async () => {
    const { helper, size, animate, cancel } = create({ animationSize: true })

    const play = helper.start()

    size.width = '200px'
    play?.()
    await nextTick()

    // Root, outgoing and incoming slide / Корень, уходящий и входящий слайды
    expect(animate).toHaveBeenCalledTimes(3)

    helper.start()?.()
    await nextTick()

    expect(cancel).toHaveBeenCalledTimes(3)
  })
})
