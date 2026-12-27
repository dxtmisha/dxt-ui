// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartSeriesLineGradient } from '../ChartSeriesLineGradient'
import type { ChartSeriesLineProps } from '../props'

describe('ChartSeriesLineGradient', () => {
  it('generates distinct IDs, orientation transform, and checks paletteGradient length', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      direction: 'x'
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const gradient = new ChartSeriesLineGradient(props, () => context)

      expect(gradient.areaGradientId).toContain('-area')
      expect(gradient.lineGradientId).toContain('-line')
      expect(gradient.gradientTransform).toBe('rotate(90)')
      expect(gradient.hasPaletteGradient()).toBe(false)

      props.direction = 'y'
      props.paletteGradient = ['blue', 'teal']
      expect(gradient.gradientTransform).toBe('rotate(0)')
      expect(gradient.hasPaletteGradient()).toBe(true)
    })

    scope.stop()
  })
})
