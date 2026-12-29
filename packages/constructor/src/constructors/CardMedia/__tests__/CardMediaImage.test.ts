// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'

import { ImageDesign } from '../../Image'
import { CardMediaDesign } from '../CardMediaDesign'
import { CardMediaImage } from '../CardMediaImage'

const TestImage = defineComponent({
  props: ['value', 'tagImg', 'alt'],
  setup: props => new ImageDesign('d1.image', props).render()
})

const render = (props: Record<string, unknown>) => renderToString(createSSRApp({
  render: () => h(defineComponent({
    props: ['image', 'imageAttrs'],
    setup: own => new CardMediaDesign('d1.cardMedia', own, { components: { image: TestImage } }).render()
  }), props)
}))

describe('CardMediaImage', () => {
  it('renders the image as a tag with alt on the server', async () => {
    const html = await render({ image: '/chair.png', imageAttrs: { alt: 'Chair' } })

    expect(html).toContain('<img')
    expect(html).toContain('src="/chair.png"')
    expect(html).toContain('alt="Chair"')
  })

  it('keeps values set on the image and in its attributes', () => {
    const defaults = { tagImg: true, alt: 'Chair' }

    expect(CardMediaImage.getAttrs(defaults, { value: '/chair.png', alt: 'Oak chair' })).toEqual({ tagImg: true })
    expect(CardMediaImage.getAttrs(defaults, '/chair.png', { tagImg: false })).toEqual({ tagImg: false, alt: 'Chair' })
  })

  it('adds the properties to carousel slides with an image', () => {
    expect(CardMediaImage.getCarouselAttrs({ tagImg: true }, { list: [{ value: 'one', image: 'one.png' }, { value: 'two' }] }))
      .toEqual({ list: [{ value: 'one', image: 'one.png', imageAttrs: { tagImg: true } }, { value: 'two' }] })
  })
})
