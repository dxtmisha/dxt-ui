// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import './testWarnings'
import { Footer } from '../Footer'
import type { FooterProps } from '../props'

describe('Footer (class)', () => {
  it('resolves the tag with a footer fallback and creates the area context', () => {
    const props = reactive<FooterProps>({})
    let footer: Footer | undefined
    const app = createApp({
      setup() {
        footer = new Footer(props, ref(), new DesignName('d1.footer'))
        return () => null
      }
    })

    app.mount(document.createElement('div'))
    expect(footer?.hasInstance('area')).toBe(true)
    expect(footer?.tag).toBe('footer')

    props.tag = ' div '
    expect(footer?.tag).toBe('div')

    props.tag = '   '
    expect(footer?.tag).toBe('footer')
    app.unmount()
  })
})
