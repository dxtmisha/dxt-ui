// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick } from 'vue'

import { VideoDesign } from '../VideoDesign'
import type { VideoClasses, VideoComponents, VideoExpose } from '../types'
import type { VideoPropsBasic } from '../props'

const createMockComponents = () => ({
  button: defineComponent({
    name: 'MockButton',
    props: ['label', 'icon', 'selected', 'disabled'],
    emits: ['click'],
    setup(props, { emit, attrs }) {
      return () => h('button', { ...attrs, disabled: props.disabled, onClick: (event: MouseEvent) => emit('click', event) }, props.label ?? props.icon ?? '')
    }
  }),
  icon: defineComponent({
    name: 'MockIcon',
    props: ['icon'],
    setup(props) {
      return () => h('span', { class: 'mock-icon' }, props.icon ?? '')
    }
  }),
  image: defineComponent({
    name: 'MockImage',
    props: ['value', 'image'],
    setup(props) {
      return () => h('img', { class: 'mock-image', src: String(props.value ?? props.image ?? '') })
    }
  }),
  progress: defineComponent({
    name: 'MockProgress',
    props: ['circular', 'visible'],
    setup() {
      return () => h('span', { class: 'mock-progress' }, 'loading')
    }
  })
})

let activeApp: ReturnType<typeof createApp> | undefined
let container: HTMLDivElement | undefined

afterEach(() => {
  activeApp?.unmount()
  container?.remove()
  activeApp = undefined
  container = undefined
  vi.restoreAllMocks()
})

describe('VideoDesign', () => {
  it('initializes root element ref, subclass names, and expose API', async () => {
    container = document.createElement('div')
    document.body.appendChild(container)

    let exposed: VideoExpose | undefined
    const App = defineComponent({
      setup() {
        const design = new VideoDesign<VideoComponents, VideoExpose, VideoClasses, VideoPropsBasic>(
          'test.video',
          {
            src: 'https://www.bilibili.com/video/BV1GJ411x7h7',
            title: 'Bilibili test'
          },
          {
            components: createMockComponents()
          }
        )
        exposed = design.expose()
        return design.render()
      }
    })

    activeApp = createApp(App)
    activeApp.mount(container)
    await nextTick()

    expect(container.firstElementChild).toBeTruthy()
    expect(container.querySelector('.test-video__stage')).toBeTruthy()
    expect(container.querySelector('.test-video__player')).toBeNull()
    expect(container.querySelector('.test-video__embed iframe')).toBeTruthy()
    expect(exposed?.provider.value).toBe('bilibili')
    expect(exposed?.isControl.value).toBe(false)
    expect(exposed?.getEmbedCode()).toContain('<iframe')
  })
})
