// @vitest-environment jsdom
import './testWarnings'

import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { CalendarBoardViewsDesign } from '../CalendarBoardViewsDesign'
import type { CalendarBoardViewsOption } from '../basicTypes'
import type { CalendarBoardViewsProps } from '../props'
import type { CalendarBoardViewsExpose } from '../types'

const createMockSegment = () => defineComponent({
  props: { list: Array, selected: String },
  emits: ['update:selected'],
  setup(props, { emit }) {
    return () => h(
      'div',
      {
        'class': 'mock-segment',
        'data-selected': props.selected ?? ''
      },
      ((props.list ?? []) as CalendarBoardViewsOption[]).map(option => h(
        'button',
        {
          'key': option.value,
          'type': 'button',
          'disabled': option.disabled,
          'data-view': option.value,
          'data-readonly': String(Boolean(option.readonly)),
          'onClick': () => {
            if (!option.disabled && !option.readonly) {
              emit('update:selected', option.value)
            }
          }
        },
        option.label
      ))
    )
  }
})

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
    const MockSegment = createMockSegment()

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

  it('hides itself automatically when only one view is enabled and hideSingle is true, and renders when hideSingle is false', async () => {
    const MockSegment = createMockSegment()
    const state = reactive<CalendarBoardViewsProps>({
      views: ['month'],
      hideSingle: true
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardViewsDesign(
          'd.calendarBoardViews',
          state,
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

    expect(root.querySelector('[role="group"]')).toBeNull()

    state.hideSingle = false
    await nextTick()

    expect(root.querySelector('[role="group"]')).not.toBeNull()
    expect(root.querySelectorAll('[data-view]')).toHaveLength(1)
  })

  it('forwards readonly to options, blocks user clicks, and allows consumer aria-label override', async () => {
    const MockSegment = createMockSegment()
    const onChange = vi.fn()
    const exposeRef = ref<CalendarBoardViewsExpose>()

    const Host = defineComponent({
      inheritAttrs: false,
      setup(_, { expose }) {
        const design = new CalendarBoardViewsDesign(
          'd.calendarBoardViews',
          {
            modelValue: 'month',
            readonly: true
          },
          {
            components: {
              segmentControl: MockSegment
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'change') {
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
        return () => h(Host, {
          'ref': exposeRef,
          'aria-label': 'Custom View Switcher'
        })
      }
    }))
    app.mount(root)
    await nextTick()

    const group = root.querySelector('[role="group"]')
    expect(group?.getAttribute('aria-label')).toBe('Custom View Switcher')
    expect(group?.getAttribute('aria-disabled')).toBe('true')
    expect(group?.hasAttribute('aria-readonly')).toBe(false)

    const weekButton = root.querySelector<HTMLButtonElement>('[data-view="week"]')
    expect(weekButton?.getAttribute('data-readonly')).toBe('true')
    weekButton?.click()
    await nextTick()

    expect(onChange).not.toHaveBeenCalled()
    expect(exposeRef.value?.getValue()).toBe('month')
  })
})
