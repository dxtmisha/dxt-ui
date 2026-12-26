// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionScroll } from '../MotionScroll'
import type { MotionScrollPropsBasic } from '../props'

class MotionScrollInspectable extends MotionScroll {
  hasCreated(name: 'observer' | 'state'): boolean {
    return this.hasInstance(name)
  }
}

describe('MotionScroll unit', () => {
  it('should lazily instantiate state and observer until accessed and resolve tag', () => {
    const scope = effectScope()
    const props = reactive<MotionScrollPropsBasic>({})
    const element = ref<HTMLDivElement>()
    const naming = new DesignName('d-motion-scroll')

    const instance = scope.run(() => new MotionScrollInspectable(props, element, naming))!

    expect(instance.tag).toBe('div')
    expect(instance.hasCreated('state')).toBe(false)
    expect(instance.hasCreated('observer')).toBe(false)

    const slotData = instance.slotData
    expect(slotData.page).toBe(0)
    expect(slotData.isAtMin).toBe(false)
    expect(slotData.isAtMax).toBe(false)
    expect(instance.hasCreated('state')).toBe(true)
    expect(instance.hasCreated('observer')).toBe(false)

    props.tag = 'section'
    expect(instance.tag).toBe('section')

    props.tag = '   '
    expect(instance.tag).toBe('div')

    scope.stop()
  })
})
