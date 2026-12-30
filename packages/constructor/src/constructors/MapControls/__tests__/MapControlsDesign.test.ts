// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { MapControlsDesign } from '../MapControlsDesign'
import type { MapControlsProps } from '../props'
import type {
  MapControlsClasses,
  MapControlsComponents,
  MapControlsExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('MapControlsDesign', () => {
  it('binds root elementHtml ref and generates expected BEM sub-classes', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<MapControlsProps>({
      showZoom: false,
      showFullscreen: true
    })

    let exposedElementHtml: ReturnType<
      MapControlsDesign<MapControlsComponents, MapControlsExpose, MapControlsClasses, MapControlsProps>['expose']
    >['elementHtml'] | undefined

    const app = createApp(defineComponent({
      setup() {
        const design = new MapControlsDesign<
          MapControlsComponents,
          MapControlsExpose,
          MapControlsClasses,
          MapControlsProps
        >('d1.mapControls', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControls': true } }))
        })

        exposedElementHtml = design.expose().elementHtml
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-mapControls')
    const button = host.querySelector('.d1-mapControls__button')

    expect(root).not.toBeNull()
    expect(exposedElementHtml?.value).toBe(root)
    expect(button).not.toBeNull()
  })
})
