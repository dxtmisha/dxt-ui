// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h } from 'vue'

import { ImageZoomDesign } from '../ImageZoomDesign'
import { defaultsImageZoom, type ImageZoomProps } from '../props'

const MockButton = defineComponent({
  props: ['icon', 'disabled', 'hasLabelMinWidth'],
  setup: props => () => h('button', { 'type': 'button', 'data-icon': props.icon })
})

const MockImage = defineComponent({
  inheritAttrs: false,
  props: ['value', 'alt', 'tagImg', 'size', 'static'],
  setup: props => () => h('img', { src: props.value as string, alt: props.alt as string })
})

describe('ImageZoomDesign', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
  })

  const mount = (props: ImageZoomProps, slots: Record<string, unknown> = {}) => {
    const host = document.body.appendChild(document.createElement('div'))
    const Root = defineComponent({
      setup() {
        const design = new ImageZoomDesign('test.imageZoom', { ...defaultsImageZoom, ...props }, {
          components: { button: MockButton, image: MockImage }
        })
        return design.render()
      }
    })

    app = createApp({ render: () => h(Root, null, slots as Record<string, () => unknown>) })
    app.mount(host)

    return host
  }

  it('renders the image and three zoom buttons', () => {
    const host = mount({ image: 'photo.jpg', alt: 'Photo' })

    expect(host.querySelector('.test-imageZoom__content img')?.getAttribute('alt')).toBe('Photo')
    expect([...host.querySelectorAll('button')].map(button => button.dataset.icon)).toEqual([
      'zoom_out',
      'fit_screen',
      'zoom_in'
    ])
  })

  it('hides the buttons when showControls is false', () => {
    const host = mount({ image: 'photo.jpg', showControls: false })

    expect(host.querySelector('button')).toBeNull()
  })

  it('renders custom content and custom controls', () => {
    const host = mount({ image: 'photo.jpg' }, {
      default: () => h('canvas'),
      controls: (data: { zoom: number }) => h('output', String(data.zoom))
    })

    expect(host.querySelector('.test-imageZoom__content canvas')).not.toBeNull()
    expect(host.querySelector('img')).toBeNull()
    expect(host.querySelector('.test-imageZoom__controls output')?.textContent).toBe('1')
  })
})
