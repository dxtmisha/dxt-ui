// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionFade } from '../MotionFade'
import type { MotionFadeProps } from '../props'

describe('MotionFade (unit)', () => {
  const naming = new DesignName('d1.motion-fade')

  it('should expose the move class and the bindings of the outgoing slide', () => {
    const scope = effectScope()

    scope.run(() => {
      const props = reactive<MotionFadeProps>({ selected: 'first' })
      const motion = new MotionFade(props, ref<HTMLDivElement>(), naming, undefined, {
        first: () => 'First',
        second: () => 'Second'
      })

      expect(motion.classes['d1-motionFade--move']).toBe(false)
      expect(motion.isInDom('first')).toBe(true)
      expect(motion.isInDom('second')).toBe(false)

      motion.to('second')

      expect(motion.classes['d1-motionFade--move']).toBe(true)
      expect(motion.isInDom('first')).toBe(true)
      expect(motion.getSlideBinds('first')).toMatchObject({ 'data-key': 'first', 'inert': true, 'aria-hidden': 'true' })
      expect(motion.getSlideBinds('second').inert).toBeUndefined()
    })

    scope.stop()
  })
})
