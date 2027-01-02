// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Plate } from '../Plate'
import type { PlateProps } from '../props'

describe('Plate (isolated class)', () => {
  it.each([
    ['omitted', undefined, 'div'],
    ['empty', '', 'div'],
    ['blank', '   ', 'div'],
    ['custom', 'header', 'header'],
    ['surrounded by spaces', ' footer ', 'footer']
  ])('should resolve the root tag when tag is %s', (_name, tag, expected) => {
    const scope = effectScope()

    scope.run(() => {
      const props = reactive<PlateProps>({ tag })
      const panel = new Plate(props, ref(), new DesignName('d1.plate'))

      expect(panel.tag).toBe(expected)
    })
    scope.stop()
  })
})
