// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { Figure } from '../Figure'
import type { FigureProps } from '../props'

const create = (props: FigureProps, emits?: any) => new Figure(
  props,
  ref(),
  new DesignName('d1.figure'),
  new DesignComponents(),
  undefined,
  emits
)

describe('Figure (Unit)', () => {
  it('keeps only a safe source address', () => {
    expect(create({ sourceHref: 'javascript:a()' }).getSourceHref()).toBeUndefined()
    expect(create({ sourceHref: '/source' }).getSourceHref()).toBe('/source')
  })
})
