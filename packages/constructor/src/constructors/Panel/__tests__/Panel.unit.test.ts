// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Panel } from '../Panel'
import type { PanelProps } from '../props'

describe('Panel (isolated class)', () => {
  it.each([
    ['omitted', undefined, 'div'],
    ['empty', '', 'div'],
    ['blank', '   ', 'div'],
    ['custom', 'header', 'header'],
    ['padded', ' footer ', 'footer']
  ])('should resolve the root tag when tag is %s', (_name, tag, expected) => {
    const scope = effectScope()

    scope.run(() => {
      const props = reactive<PanelProps>({ tag })
      const panel = new Panel(props, ref(), new DesignName('d1.panel'))

      expect(panel.tag).toBe(expected)
    })
    scope.stop()
  })
})
