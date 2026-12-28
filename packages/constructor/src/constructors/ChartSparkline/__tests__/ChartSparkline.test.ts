// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSparklineDesign } from '../ChartSparklineDesign'
import type { ChartSparklineProps } from '../props'
import type {
  ChartSparklineClasses,
  ChartSparklineComponents,
  ChartSparklineExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartSparkline (Integration)', () => {
  it('renders line, area gradient, bar, empty, and skeleton variants', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartSparklineProps>({
      ariaLabel: 'Conversion trend',
      variant: 'area',
      curve: 'smooth',
      palette: 'emerald',
      data: [12, 18, 15, 28, 34]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartSparklineDesign<
          ChartSparklineComponents,
          ChartSparklineExpose,
          ChartSparklineClasses,
          ChartSparklineProps
        >('d1.chartSparkline', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSparkline': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('.d1-chartSparkline__svg')).not.toBeNull()
    expect(host.querySelector('.d1-chartSparkline__gradient')).not.toBeNull()
    expect(host.querySelector('.d1-chartSparkline__area')).not.toBeNull()
    expect(host.querySelector('.d1-chartSparkline__path')).not.toBeNull()
    expect(host.querySelectorAll('.d1-chartSparkline__point')).toHaveLength(1)

    props.variant = 'bar'
    props.isSkeleton = true
    await nextTick()
    expect(host.querySelectorAll('.d1-chartSparkline__bar')).toHaveLength(5)
    expect(host.querySelector('.d1-chartSparkline__bar')?.classList.contains('d1-skeleton__background')).toBe(true)

    props.data = []
    await nextTick()
    expect(host.querySelector('.d1-chartSparkline--empty')).not.toBeNull()
    expect(host.querySelector('.d1-chartSparkline__emptyLine')).not.toBeNull()
  })
})
