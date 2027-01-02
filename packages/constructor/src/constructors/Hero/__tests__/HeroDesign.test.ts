// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, h, reactive } from 'vue'

import './testWarnings'
import { HeroDesign } from '../HeroDesign'
import { defaultsHero } from '../props'
import type { HeroClasses, HeroExpose } from '../types'

describe('HeroDesign (class)', () => {
  it('exposes the root element and builds the sub-element classes', () => {
    let exposed: HeroExpose | undefined
    let design: HeroDesign<object, HeroExpose, HeroClasses, typeof defaultsHero> | undefined
    const container = document.createElement('div')
    const app = createApp({
      setup() {
        design = new HeroDesign('d1.hero', reactive({ ...defaultsHero, label: 'Title' }) as typeof defaultsHero)
        const Component = {
          setup(_props: unknown, { expose }: { expose: (value: object) => void }) {
            expose(design!.expose())
            return design!.render()
          }
        }

        return () => h(Component, { ref: (value: unknown) => (exposed = value as HeroExpose) })
      }
    })

    app.mount(container)

    expect((exposed as unknown as { elementHtml?: HTMLElement }).elementHtml).toBe(container.querySelector('section'))
    expect(container.querySelector('.d1-hero__body')).not.toBeNull()
    expect(container.querySelector('h1')?.classList.contains('d1-hero__label')).toBe(true)
    app.unmount()
  })
})
