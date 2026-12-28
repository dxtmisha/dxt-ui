// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { CalendarBoardDesign } from '../CalendarBoardDesign'
import type { CalendarBoardExpose } from '../types'

describe('CalendarBoard integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('switches views, navigates periods, and jumps to today via exposed API', async () => {
    const exposeRef = ref<CalendarBoardExpose>()
    const onNavigate = vi.fn()

    const MockButton = defineComponent({
      props: { label: String },
      emits: ['click'],
      setup(props, { emit }) {
        return () => h('button', { type: 'button', onClick: (event: MouseEvent) => emit('click', event) }, props.label ?? 'nav')
      }
    })

    const MockView = defineComponent({
      props: { viewDate: String, days: Number },
      setup(props) {
        return () => h('div', { 'class': 'mock-view', 'data-date': props.viewDate, 'data-days': props.days })
      }
    })

    const Host = defineComponent({
      setup(_, { expose }) {
        const design = new CalendarBoardDesign(
          'd.calendarBoard',
          {
            view: 'month',
            viewDate: '2026-12-27',
            today: '2026-12-27',
            locale: 'en-GB'
          },
          {
            components: {
              button: MockButton,
              calendarBoardDay: MockView,
              calendarBoardWeek: MockView,
              calendarBoardViews: MockView,
              calendarBoardMonth: MockView,
              calendarBoardYear: MockView
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'navigate') {
                onNavigate(payload)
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

    expect(exposeRef.value?.getView()).toBe('month')
    expect(exposeRef.value?.getViewDate()).toBe('2026-12-27')

    exposeRef.value?.next()
    await nextTick()
    expect(exposeRef.value?.getViewDate()).toBe('2027-01-01')

    exposeRef.value?.setView('week')
    await nextTick()
    expect(exposeRef.value?.getView()).toBe('week')

    exposeRef.value?.goToday()
    await nextTick()
    expect(exposeRef.value?.getViewDate()).toBe('2026-12-27')
    expect(onNavigate).toHaveBeenCalled()
  })

  it('switches views via SegmentControl update:selected and drills from Year monthClick into Month view', async () => {
    const onViewUpdate = vi.fn()
    const onViewDateUpdate = vi.fn()

    const MockButton = defineComponent({
      props: { label: String },
      emits: ['click'],
      setup(props, { emit }) {
        return () => h('button', { type: 'button', onClick: (event: MouseEvent) => emit('click', event) }, props.label ?? 'nav')
      }
    })

    const MockViews = defineComponent({
      props: { views: Array, modelValue: String },
      emits: ['update:modelValue'],
      setup(props, { emit }) {
        return () => h(
          'div',
          { class: 'mock-views' },
          ((props.views ?? ['day', 'week', 'month', 'year']) as string[]).map(view => h(
            'button',
            {
              'key': view,
              'type': 'button',
              'data-view': view,
              'onClick': () => emit('update:modelValue', view)
            },
            view
          ))
        )
      }
    })

    const MockYear = defineComponent({
      emits: ['monthClick'],
      setup(_, { emit }) {
        return () => h(
          'button',
          {
            type: 'button',
            class: 'mock-year-month',
            onClick: (event: MouseEvent) => emit('monthClick', { year: 2026, month: 5, viewDate: '2026-05-01', nativeEvent: event })
          },
          'May'
        )
      }
    })

    const MockView = defineComponent({
      props: { viewDate: String },
      setup(props) {
        return () => h('div', { 'class': 'mock-month-view', 'data-date': props.viewDate })
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardDesign(
          'd.calendarBoard',
          {
            view: 'month',
            viewDate: '2026-12-27',
            today: '2026-12-27',
            locale: 'en-GB'
          },
          {
            components: {
              button: MockButton,
              calendarBoardDay: MockView,
              calendarBoardWeek: MockView,
              calendarBoardViews: MockViews,
              calendarBoardMonth: MockView,
              calendarBoardYear: MockYear
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'update:view') {
                onViewUpdate(payload)
              } else if (event === 'update:viewDate') {
                onViewDateUpdate(payload)
              }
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

    root.querySelector<HTMLButtonElement>('[data-view="year"]')?.click()
    await nextTick()
    expect(onViewUpdate).toHaveBeenCalledWith('year')

    root.querySelector<HTMLButtonElement>('.mock-year-month')?.click()
    await nextTick()
    expect(onViewDateUpdate).toHaveBeenCalledWith('2026-05-01')
    expect(onViewUpdate).toHaveBeenLastCalledWith('month')
    expect(root.querySelector('.mock-month-view')?.getAttribute('data-date')).toBe('2026-05-01')
  })

  it('replaces default CalendarBoardViews when #toolbarCenter slot is provided', async () => {
    const MockStub = defineComponent({
      setup() {
        return () => h('div', { class: 'mock-default-views' })
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardDesign(
          'd.calendarBoard',
          { view: 'month', viewDate: '2026-12-27' },
          {
            components: {
              button: MockStub,
              calendarBoardDay: MockStub,
              calendarBoardWeek: MockStub,
              calendarBoardViews: MockStub,
              calendarBoardMonth: MockStub,
              calendarBoardYear: MockStub
            }
          }
        )
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(defineComponent({
      setup() {
        return () => h(Host, null, {
          toolbarCenter: ({ view, setView }: { view: string, setView: (next: 'week') => void }) => h(
            'button',
            {
              type: 'button',
              class: 'custom-center-slot',
              onClick: () => setView('week')
            },
            `Custom:${view}`
          )
        })
      }
    }))
    app.mount(root)
    await nextTick()

    expect(root.querySelector('.d-calendarBoard__views')).toBeNull()
    const customButton = root.querySelector<HTMLButtonElement>('.custom-center-slot')
    expect(customButton?.textContent).toBe('Custom:month')

    customButton?.click()
    await nextTick()
    expect(customButton?.textContent).toBe('Custom:week')
  })
})
