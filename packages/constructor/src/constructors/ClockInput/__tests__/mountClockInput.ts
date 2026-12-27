import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import type { ClockInputProps } from '../props'
import type { ClockInputExpose } from '../types'
import { CLOCK_INPUT_EMITS, ClockInput } from './ClockInputComponent'

/**
 * Mounts ClockInput with a v-model feedback loop.
 *
 * Монтирует ClockInput с обратной связью v-model.
 * @param initial initial properties / начальные свойства
 * @param isModel whether the v-model is written back / возвращается ли v-model в свойства
 * @returns handles for the test / дескрипторы для теста
 */
export const mountClockInput = (initial: ClockInputProps = {}, isModel: boolean = true) => {
  const props = reactive<ClockInputProps>({
    locale: 'en-US',
    hourFormat: '24',
    ...initial
  })
  const events: [string, ...unknown[]][] = []
  const expose = ref<ClockInputExpose>()

  const app = createApp(defineComponent({
    setup: () => () => h(ClockInput, {
      ...props,
      ref: expose,
      ...Object.fromEntries(CLOCK_INPUT_EMITS.map(name => [
        `on${name.charAt(0).toUpperCase()}${name.slice(1)}`,
        (...args: unknown[]) => {
          events.push([name, ...args])

          if (isModel && name === 'update:modelValue') {
            props.modelValue = args[0] as string
          }
        }
      ]))
    })
  }))

  const root = document.createElement('div')
  document.body.appendChild(root)
  app.mount(root)

  const segments = () => Array.from(root.querySelectorAll<HTMLInputElement>('[data-view]'))

  return {
    root,
    props,
    events,
    expose,
    segments,
    emitted: (name: string) => events.filter(event => event[0] === name),
    key: async (element: Element, key: string) => {
      element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      await nextTick()
    },
    type: async (element: HTMLInputElement, text: string) => {
      element.value = text
      element.dispatchEvent(new Event('input', { bubbles: true }))
      await nextTick()
    },
    destroy: () => {
      app.unmount()
      root.remove()
    }
  }
}
