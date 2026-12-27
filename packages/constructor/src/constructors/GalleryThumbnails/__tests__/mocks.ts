import { defineComponent, h } from 'vue'

export const MockImage = defineComponent({
  inheritAttrs: false,
  props: ['value', 'tagImg', 'size', 'lazy', 'alt'],
  setup: props => () => h('img', { src: props.value as string, alt: props.alt as string })
})

export const list = [
  { image: 'first.jpg', thumbnail: 'first-small.jpg', alt: 'First' },
  { image: 'second.jpg' },
  { image: 'third.jpg', key: 'third' }
]
