// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { Share } from '../Share'
import type { ShareProps } from '../props'

const create = (props: ShareProps, emits?: any) => new Share(
  props,
  ref(),
  new DesignName('d1.share'),
  new DesignComponents(),
  undefined,
  emits
)

describe('Share (Unit)', () => {
  it('encodes the address and the title', () => {
    const binds = create({ url: 'https://a.com/?q=1', title: 'A & B' }).getNetworkBinds('telegram')

    expect(binds.href).toBe('https://t.me/share/url?url=https%3A%2F%2Fa.com%2F%3Fq%3D1&text=A%20%26%20B')
    expect(binds.rel).toBe('noopener noreferrer')
  })

  it('has no link before mounting without an address', () => {
    expect(create({}).getUrl()).toBeUndefined()
    expect(create({}).getNetworkBinds('x').href).toBeUndefined()
    expect(create({}).isNative()).toBe(false)
  })
})
