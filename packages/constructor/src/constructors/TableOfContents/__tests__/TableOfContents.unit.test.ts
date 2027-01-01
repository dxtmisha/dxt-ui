// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { TableOfContents } from '../TableOfContents'
import type { TableOfContentsProps } from '../props'

const create = (props: TableOfContentsProps, emits?: any) => new TableOfContents(
  props,
  ref(),
  new DesignName('d1.tableOfContents'),
  new DesignComponents(),
  undefined,
  emits
)

describe('TableOfContents (Unit)', () => {
  it('reports only a change of the current heading', () => {
    const emits = vi.fn()
    const item = create({}, emits)

    item.setSelected('a')
    item.setSelected('a')

    expect(item.getSelected()).toBe('a')
    expect(emits).toHaveBeenCalledTimes(1)
  })

  it('prefers the controlled value', () => {
    const item = create({ selected: 'b' })
    item.setSelected('a')

    expect(item.getSelected()).toBe('b')
  })
})
