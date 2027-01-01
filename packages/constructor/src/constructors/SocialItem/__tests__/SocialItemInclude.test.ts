// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import './testWarnings'
import { SocialItemInclude } from '../SocialItemInclude'
import { TestSocialItem } from './socialTestComponents'
import type { SocialItemPropsInclude } from '../basicTypes'

describe('SocialItemInclude', () => {
  it('is active only for a non-empty list', () => {
    expect(SocialItemInclude.is({})).toBe(false)
    expect(SocialItemInclude.is({ list: [] })).toBe(false)
    expect(SocialItemInclude.is({ list: [{ type: 'github' }] })).toBe(true)
  })

  it('renders items with shared attributes and follows list updates', async () => {
    const props = reactive<SocialItemPropsInclude>({
      list: [{ type: 'github', value: 'dxtmisha' }],
      itemAttrs: { target: '_self' }
    })
    const include = new SocialItemInclude(
      props,
      new DesignName('d1.socialList'),
      new DesignComponents({ socialItem: TestSocialItem })
    )
    const root = document.createElement('div')
    const app = createApp(defineComponent({ setup: () => () => h('div', include.render()) }))

    app.mount(root)
    expect(root.querySelectorAll('a.d1-socialList__item')).toHaveLength(1)
    expect(root.querySelector('a')?.getAttribute('target')).toBe('_self')

    props.list = [...(props.list ?? []), { type: 'gitlab', value: 'dxtmisha', target: '_blank' }]
    await nextTick()

    const links = root.querySelectorAll('a')
    expect(links).toHaveLength(2)
    expect(links[1]?.getAttribute('target')).toBe('_blank')
    app.unmount()
  })
})
