// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { CalendarBoardViewsDesign } from '../CalendarBoardViewsDesign'
import type { CalendarBoardViewsExpose } from '../types'

describe('CalendarBoardViews integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('filters visible views via views array and showDay/showWeek/showMonth/showYear toggles and emits updates', async () => {
    const exposeRef = ref<CalendarBoardViewsExpose>()
    const onModelUpdate = vi.fn()
    const onSelect = vi.fn()
    const onChange = vi.fn()

    const MockSegment = defineComponent({
      props: { list: Array, selected: String },
      emits: ['update:selected'],
      setup(props, { emit }) {
        return () => h(
          'div',
          { class: 'mock-segment' },
          ((props.list ?? []) as Array<{ label: string, value: string }>).map(option => h(
            'button',
            {
              'key': option.value,
              'type': 'button',
              'data-view': option.value,
              'onClick': () => emit('update:selected', option.value)
            },
            option.label
          ))
        )
      }
    })

    const Host = defineComponent({
      setup(_, { expose }) {
        const design = new CalendarBoardViewsDesign(
          'd.calendarBoardViews',
          {
            modelValue: 'month',
            views: ['day', 'week', 'month', 'year'],
            showDay: false,
            showYear: false
          },
          {
            components: {
              segmentControl: MockSegment
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'update:modelValue') {
                onModelUpdate(payload)
              } else if (event === 'select') {
                onSelect(payload)
              } else if (event === 'change') {
                onChange(payload)
              }
            }
          }
        )
        expose(design.expose())
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(defineComponent({
      setup() {
        return () => h(Host, { ref: exposeRef })
      }
    }))
    app.mount(root)
    await nextTick()

    expect(exposeRef.value?.getViews()).toEqual(['week', 'month'])
    expect(root.querySelectorAll('[data-view]')).toHaveLength(2)
    expect(root.querySelector('[data-view="day"]')).toBeNull()
    expect(root.querySelector('[data-view="year"]')).toBeNull()

    root.querySelector<HTMLButtonElement>('[data-view="week"]')?.click()
    await nextTick()
    expect(onModelUpdate).toHaveBeenCalledWith('week')
    expect(onSelect).toHaveBeenCalledWith('week')
    expect(onChange).toHaveBeenCalledWith('week')
  })

  it('hides itself automatically when only one view is enabled and hideSingle is true', async () => {
    const MockSegment = defineComponent({
      setup() {
        return () => h('div', { class: 'mock-segment' })
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardViewsDesign(
          'd.calendarBoardViews',
          {
            views: ['month'],
            hideSingle: true
          },
          {
            components: {
              segmentControl: MockSegment
            }
          }
        )
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(Host)
    app.mount(root)
    await nextTick()

    expect(root.querySelector('.d-calendarBoardViews')).toBeNull()
  })
})
