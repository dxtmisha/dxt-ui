// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import './testWarnings'
import { SocialItem } from '../SocialItem'
import type { SocialItemProps } from '../props'

function createItem(props: SocialItemProps): SocialItem {
  return new SocialItem(props, ref(), new DesignName('d1.socialItem'))
}

describe('SocialItem (class)', () => {
  it('builds the link and the accessible name from the network type', () => {
    const scope = effectScope()
    const props = reactive<SocialItemProps>({ type: 'github', value: 'dxtmisha', icon: 'code', target: '_blank' })

    scope.run(() => {
      const item = createItem(props)

      expect(item.tag).toBe('a')
      expect(item.binds).toEqual({
        'href': 'https://github.com/dxtmisha',
        'target': '_blank',
        'rel': 'noopener noreferrer',
        'aria-label': 'GitHub'
      })

      props.target = '_self'
      expect(item.binds.rel).toBeUndefined()
    })

    scope.stop()
  })

  it('shows the network name without an icon and prefers an explicit label and href', () => {
    const props = reactive<SocialItemProps>({ type: 'github', value: 'dxtmisha' })
    const item = createItem(props)

    expect(item.label).toBe('GitHub')
    expect(item.aria).toEqual({})

    props.label = 'Source code'
    props.href = '/code'

    expect(item.label).toBe('Source code')
    expect(item.href).toBe('/code')
  })

  it('renders as a span without link attributes when there is no address', () => {
    const item = createItem({ type: 'github', target: '_blank' })

    expect(item.tag).toBe('span')
    expect(item.binds).toEqual({})
  })

  it('names an icon without an address as an image', () => {
    expect(createItem({ type: 'github', icon: 'code' }).binds)
      .toEqual({ 'role': 'img', 'aria-label': 'GitHub' })
  })

  it('does not mark an empty item as an image', () => {
    expect(createItem({}).binds).toEqual({})
  })

  it('does not build a link from a dangerous value', () => {
    expect(createItem({ type: 'github', value: 'javascript:alert(1)' }).href).toBeUndefined()
  })

  it('rejects a ready address with a dangerous protocol', () => {
    const item = createItem({ type: 'github', value: 'dxtmisha', href: ' JavaScript:alert(1)' })

    expect(item.href).toBeUndefined()
    expect(item.tag).toBe('span')
    expect(item.binds).not.toHaveProperty('href')
  })

  it('does not turn a bare username into a relative link', () => {
    const item = createItem({ type: 'discord', value: 'dxtmisha' })

    expect(item.href).toBeUndefined()
    expect(item.tag).toBe('span')
    expect(createItem({ type: 'discord', value: 'https://discord.gg/dxt' }).href).toBe('https://discord.gg/dxt')
  })

  it('does not create the icon and skeleton helpers when they are not needed', () => {
    const item = createItem({ type: 'github' })

    expect(item.hasInstance('icon')).toBe(false)
    expect(item.hasInstance('skeleton')).toBe(false)
  })
})
