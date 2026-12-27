// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartSeriesLinePath } from '../ChartSeriesLinePath'
import type { ChartSeriesLineProps } from '../props'

describe('ChartSeriesLinePath', () => {
  it('checks hasViewBox, strokeWidth scaling, smooth vs linear path, and empty area fallback', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      lineSize: 'md',
      curve: 'smooth',
      data: [{ x: 0, y: 10 }, { x: 10, y: 90 }]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const path = new ChartSeriesLinePath(props, () => context)

      expect(path.hasViewBox()).toBe(false)
      expect(path.hasPoints()).toBe(true)
      expect(path.linePath.value).toContain('C')

      props.width = 400
      props.height = 200
      props.resolution = 2
      props.lineSize = 'xl'
      expect(path.hasViewBox()).toBe(true)
      expect(path.viewBox).toBe('0 0 200 100')
      expect(path.strokeWidth).toBe(2)

      props.lineSize = 'sm'
      expect(path.strokeWidth).toBe(0.5)

      props.curve = 'linear'
      expect(path.linePath.value).toContain('L')
      expect(path.linePath.value).not.toContain('C')

      props.data = []
      expect(path.hasPoints()).toBe(false)
      expect(path.areaPath.value).toContain('Z')
    })

    scope.stop()
  })
})
