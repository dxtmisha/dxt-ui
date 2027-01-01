// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import './testWarnings'
import { SocialList } from '../SocialList'
import type { SocialListProps } from '../props'

function createList(props: SocialListProps): SocialList {
  return new SocialList(props, ref(), new DesignName('d1.socialList'))
}

describe('SocialList (class)', () => {
  it('describes the group through role and label', () => {
    expect(createList({ role: 'group', ariaLabel: 'Follow us' }).aria)
      .toEqual({ 'role': 'group', 'aria-label': 'Follow us' })
    expect(createList({}).aria).toEqual({})
  })

  it('does not create the list helper for an empty list', () => {
    const list = createList({ list: [] })

    expect(list.callInstance('list', item => item)).toBeUndefined()
    expect(list.hasInstance('list')).toBe(false)
  })
})
