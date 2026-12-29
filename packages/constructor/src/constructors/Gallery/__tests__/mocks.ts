import { defineComponent, h, type VNode, watch } from 'vue'

import { CarouselDesign } from '../../Carousel/CarouselDesign'
import { defaultsCarousel } from '../../Carousel/props'
import { CollageBarDesign } from '../../CollageBar/CollageBarDesign'
import { defaultsCollageBar } from '../../CollageBar/props'
import { GalleryThumbnailsDesign } from '../../GalleryThumbnails/GalleryThumbnailsDesign'
import { defaultsGalleryThumbnails } from '../../GalleryThumbnails/props'
import { ImageZoomDesign } from '../../ImageZoom/ImageZoomDesign'
import { defaultsImageZoom, type ImageZoomProps } from '../../ImageZoom/props'

export const list = [
  { image: 'first.jpg', alt: 'First', caption: 'First caption' },
  { image: 'second.jpg', alt: 'Second' },
  { image: 'third.jpg', alt: 'Third' },
  { image: 'fourth.jpg', alt: 'Fourth' }
]

export const MockButton = defineComponent({
  props: ['icon', 'disabled', 'hasLabelMinWidth', 'iconDir'],
  setup: props => () => h('button', {
    'type': 'button',
    'data-icon': props.icon,
    'disabled': props.disabled || undefined
  })
})

export const MockIcon = defineComponent({
  inheritAttrs: false,
  props: ['icon'],
  setup: props => () => h('i', { 'data-icon': props.icon })
})

export const MockImage = defineComponent({
  inheritAttrs: false,
  props: ['value', 'alt', 'tagImg', 'size', 'static', 'lazy'],
  setup: props => () => h('img', { src: props.value as string, alt: props.alt as string })
})

/** Window stub keeping the event contract: `window` event, close class, and Escape */
export const MockWindow = defineComponent({
  inheritAttrs: false,
  props: ['open', 'fullscreen', 'ariaLabel', 'preparation', 'opening', 'closing'],
  emits: ['window'],
  setup(props, { emit, slots, attrs }) {
    let open = Boolean(props.open)
    const classesWindow = { close: 'window-close' }

    const toggle = (value: boolean) => {
      if (value !== open) {
        open = value
        emit('window', { open: value })
      }
    }

    watch(() => props.open, value => toggle(Boolean(value)))

    return (): (VNode | null)[] => [
      h('div', slots.control?.({ classesWindow })),
      props.open
        ? h('div', {
            ...attrs,
            'role': 'dialog',
            'aria-label': props.ariaLabel as string,
            'onClick': (event: MouseEvent) => {
              if ((event.target as HTMLElement).closest('.window-close')) {
                toggle(false)
              }
            },
            'onKeydown': (event: KeyboardEvent) => {
              if (event.key === 'Escape') {
                toggle(false)
              }
            }
          }, slots.default?.({ classesWindow }))
        : null
    ]
  }
})

const toProps = (keys: string[], defaults: Record<string, unknown>) => Object.fromEntries(
  [...keys, ...Object.keys(defaults)].map(key => [key, { type: null, default: defaults[key] }])
)

export const RealImageZoom = defineComponent({
  inheritAttrs: false,
  props: toProps(['image', 'alt', 'zoom'], defaultsImageZoom),
  emits: ['zoom', 'update:zoom', 'update:modelZoom'],
  setup(props, { emit }) {
    return new ImageZoomDesign('test.imageZoom', props as unknown as ImageZoomProps, {
      components: { button: MockButton, image: MockImage },
      emits: emit as never
    }).render()
  }
})

export const RealCarousel = defineComponent({
  inheritAttrs: false,
  props: toProps(['selected', 'loop', 'showArrows', 'showPagination', 'drag'], defaultsCarousel),
  emits: ['change', 'scroll', 'update:selected', 'update:modelSelected'],
  setup(props, { emit }) {
    return new CarouselDesign('test.carousel', props, {
      components: { button: MockButton },
      emits: emit as never
    }).render()
  }
})

export const RealThumbnails = defineComponent({
  inheritAttrs: false,
  props: toProps(['list', 'selected'], defaultsGalleryThumbnails),
  emits: ['change', 'update:selected', 'update:modelSelected'],
  setup(props, { emit }) {
    return new GalleryThumbnailsDesign('test.galleryThumbnails', props, {
      components: { image: MockImage },
      emits: emit as never
    }).render()
  }
})

export const RealCollageBar = defineComponent({
  inheritAttrs: false,
  props: toProps(['label', 'position', 'selected'], defaultsCollageBar),
  setup(props) {
    return new CollageBarDesign('test.collageBar', props).render()
  }
})

export const components = {
  button: MockButton,
  carousel: RealCarousel,
  collageBar: RealCollageBar,
  galleryThumbnails: RealThumbnails,
  icon: MockIcon,
  imageZoom: RealImageZoom,
  window: MockWindow
}
