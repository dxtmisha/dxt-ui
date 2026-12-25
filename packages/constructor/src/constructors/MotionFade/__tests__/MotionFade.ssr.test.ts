// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { MotionFadeDesign } from '../MotionFadeDesign'
import type { MotionFadeProps } from '../props'

describe('MotionFade (SSR)', () => {
  it('should render only the selected slide without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props: MotionFadeProps = { selected: 'second' }
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const Component = defineComponent({
      setup() {
        return new MotionFadeDesign('d1.motion-fade', props).render()
      }
    })

    const html = await renderToString(createSSRApp({
      render: () => h(Component, null, {
        first: () => h('p', 'First slide'),
        second: () => h('p', 'Second slide')
      })
    }))

    expect(html).toContain('data-key="second"')
    expect(html).toContain('d1-motionFade__slide--active')
    expect(html).not.toContain('First slide')
    expect(html).not.toContain('d1-motionFade--move')
  })
})
