// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type Slots } from 'vue'
import type { ConstrClasses, ConstrEmit } from '@dxtmisha/functional'

import { CalendarItemDesign, type CalendarItemProps } from '../../CalendarItem'
import { CalendarWeekdaysDesign, type CalendarWeekdaysProps } from '../../CalendarWeekdays'

import { Calendar } from '../Calendar'
import { CalendarDesign } from '../CalendarDesign'
import type { CalendarProps } from '../props'
import type {
  CalendarClasses,
  CalendarComponents,
  CalendarEmits,
  CalendarExpose,
  CalendarSlots
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.useRealTimers()
})

const TestCalendarItem = defineComponent({
  name: 'TestCalendarItem',
  props: {
    value: String,
    label: [String, Number],
    ariaLabel: String,
    tabindex: Number,
    item: Object,
    selected: Boolean,
    today: Boolean,
    rangeStart: Boolean,
    rangeEnd: Boolean,
    inRange: Boolean,
    inHoverRange: Boolean,
    hoverStart: Boolean,
    hoverEnd: Boolean,
    outside: Boolean,
    hidden: Boolean,
    edgeStart: Boolean,
    edgeEnd: Boolean,
    focused: Boolean,
    disabled: Boolean,
    readonly: Boolean,
    isSkeleton: Boolean
  },
  emits: ['select', 'hover', 'focus'],
  setup(props, { emit }) {
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-calendarItem': true,
        'd1-calendarItem--selected': Boolean(props.selected),
        'd1-calendarItem--today': Boolean(props.today),
        'd1-calendarItem--rangeStart': Boolean(props.rangeStart),
        'd1-calendarItem--rangeEnd': Boolean(props.rangeEnd),
        'd1-calendarItem--inRange': Boolean(props.inRange),
        'd1-calendarItem--inHoverRange': Boolean(props.inHoverRange),
        'd1-calendarItem--outside': Boolean(props.outside),
        'd1-calendarItem--hidden': Boolean(props.hidden),
        'd1-calendarItem--disabled': Boolean(props.disabled)
      }
    }))
    const design = new CalendarItemDesign(
      'd1.calendarItem',
      props as CalendarItemProps,
      { classes, emits: emit }
    )

    return design.render()
  }
})

const TestCalendarWeekdays = defineComponent({
  name: 'TestCalendarWeekdays',
  props: {
    locale: String,
    firstDayOfWeek: Number,
    weekdayFormat: String,
    weekdays: Array,
    isSkeleton: Boolean
  },
  setup(props) {
    const classes = computed<ConstrClasses>(() => ({
      main: { 'd1-calendarWeekdays': true }
    }))
    const design = new CalendarWeekdaysDesign(
      'd1.calendarWeekdays',
      props as CalendarWeekdaysProps,
      { classes }
    )

    return design.render()
  }
})

describe('Calendar (Full 3-Constructor Integration)', () => {
  const mountCalendar = (
    initialProps: CalendarProps = {},
    slots?: CalendarSlots,
    wireModel: boolean = true
  ) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const props = reactive<CalendarProps>({ ...initialProps })
    const emitsSpy = vi.fn()
    let logicInstance!: Calendar
    let exposed!: CalendarExpose

    const captureLogicInstance = (instance: Calendar) => {
      logicInstance = instance
    }

    class InspectableCalendar extends Calendar {
      constructor(...args: ConstructorParameters<typeof Calendar>) {
        super(...args)
        captureLogicInstance(this)
      }
    }

    const emitsHandler = (event: string, ...args: unknown[]) => {
      emitsSpy(event, ...args)

      if (wireModel && (event === 'update:value' || event === 'update:modelValue')) {
        props.value = args[0] as CalendarProps['value']
      }
    }

    const InnerComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const classesToken = computed<ConstrClasses>(() => ({
          main: {
            'd1-calendar': true,
            'd1-calendar--range': Boolean(props.range),
            'd1-calendar--showOutsideDays': props.showOutsideDays !== false
          }
        }))

        const design = new CalendarDesign<
          CalendarComponents,
          CalendarExpose,
          CalendarClasses,
          CalendarProps
        >(
          'd1.calendar',
          props,
          {
            classes: classesToken,
            components: {
              calendarItem: TestCalendarItem,
              calendarWeekdays: TestCalendarWeekdays
            },
            emits: emitsHandler as unknown as ConstrEmit<CalendarEmits>
          },
          InspectableCalendar
        )

        exposed = design.expose()
        return design.render()
      }
    })

    const Component = defineComponent({
      setup() {
        return () => h(InnerComponent, undefined, slots as Slots | undefined)
      }
    })

    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())

    return { container, props, emitsSpy, logicInstance, exposed }
  }

  it('supports single-date selection with v-model feedback and lazy helper instantiation', async () => {
    const { container, props, emitsSpy, logicInstance } = mountCalendar({
      viewDate: '2026-06-01',
      locale: 'en-US',
      today: '2026-06-03'
    })
    await nextTick()

    expect(logicInstance.hasInstance('control')).toBe(false)
    expect(logicInstance.hasInstance('event')).toBe(false)
    expect(logicInstance.hasInstance('hover')).toBe(false)

    const day15Button = container.querySelector('button[data-value="2026-06-15"]') as HTMLButtonElement
    expect(day15Button).not.toBeNull()
    day15Button.click()
    await nextTick()

    expect(props.value).toBe('2026-06-15')
    expect(emitsSpy).toHaveBeenCalledWith('select', expect.objectContaining({ date: '2026-06-15' }), '2026-06-15')
    expect(emitsSpy).toHaveBeenCalledWith('input', expect.objectContaining({ date: '2026-06-15' }), '2026-06-15')
    expect(emitsSpy).toHaveBeenCalledWith('change', expect.objectContaining({ date: '2026-06-15' }), '2026-06-15')

    const day15Cell = container.querySelector('.d1-calendarItem[data-value="2026-06-15"]')!
    expect(day15Cell.classList.contains('d1-calendarItem--selected')).toBe(true)
    expect(day15Cell.getAttribute('aria-selected')).toBe('true')
  })

  it('supports range selection, hover preview, reverse order sorting, and leave clearing', async () => {
    const { container, props, emitsSpy } = mountCalendar({
      viewDate: '2026-06-01',
      locale: 'en-US',
      range: true
    })
    await nextTick()

    const day10Button = container.querySelector('button[data-value="2026-06-10"]') as HTMLButtonElement
    const day15Cell = container.querySelector('.d1-calendarItem[data-value="2026-06-15"]') as HTMLDivElement
    const day05Button = container.querySelector('button[data-value="2026-06-05"]') as HTMLButtonElement
    const bodyElement = container.querySelector('.d1-calendar__body') as HTMLDivElement

    day10Button.click()
    await nextTick()
    expect(props.value).toEqual(['2026-06-10'])

    day15Cell.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()
    expect(emitsSpy).toHaveBeenCalledWith('hover', expect.objectContaining({ date: '2026-06-15' }), '2026-06-15')
    expect(container.querySelector('.d1-calendarItem[data-value="2026-06-12"]')?.classList.contains('d1-calendarItem--inHoverRange')).toBe(true)

    bodyElement.dispatchEvent(new MouseEvent('mouseleave'))
    await nextTick()
    expect(container.querySelector('.d1-calendarItem[data-value="2026-06-12"]')?.classList.contains('d1-calendarItem--inHoverRange')).toBe(false)

    // Complete range in reverse order -> sorted ascending
    day05Button.click()
    await nextTick()
    expect(props.value).toEqual(['2026-06-05', '2026-06-10'])
    expect(container.querySelector('.d1-calendarItem[data-value="2026-06-05"]')?.classList.contains('d1-calendarItem--rangeStart')).toBe(true)
    expect(container.querySelector('.d1-calendarItem[data-value="2026-06-10"]')?.classList.contains('d1-calendarItem--rangeEnd')).toBe(true)
    expect(container.querySelector('.d1-calendarItem[data-value="2026-06-07"]')?.classList.contains('d1-calendarItem--inRange')).toBe(true)
  })

  it('respects display flags, disabled dates, outside hiding, and custom slots', async () => {
    const { container, props } = mountCalendar(
      {
        viewDate: '2026-06-01',
        locale: 'en-US',
        showOutsideDays: false,
        fixedWeeks: true,
        min: '2026-06-05',
        max: '2026-06-25'
      },
      {
        weekday: ({ item }) => h('span', { class: 'custom-weekday' }, item.label),
        day: ({ item }) => h('span', { class: 'custom-day' }, `[${item.label}]`),
        dayExtra: ({ item }) => h('span', { class: 'custom-extra' }, item.today ? '*' : '')
      }
    )
    await nextTick()

    expect(container.querySelectorAll('.d1-calendar__week')).toHaveLength(6)
    expect(container.querySelectorAll('.custom-weekday')).toHaveLength(7)
    expect(container.querySelector('.d1-calendarItem[data-value="2026-05-31"] button')).toBeNull()
    expect(container.querySelector('.d1-calendarItem[data-value="2026-05-31"]')?.getAttribute('aria-hidden')).toBe('true')
    expect(container.querySelector('button[data-value="2026-06-04"]')?.hasAttribute('disabled')).toBe(true)
    expect(container.querySelector('.custom-day')?.textContent).toBe('[1]')
    expect(container.querySelector('.custom-extra')).not.toBeNull()

    props.showWeekdays = false
    await nextTick()
    expect(container.querySelector('.d1-calendarWeekdays')).toBeNull()

    props.showDays = false
    await nextTick()
    expect(container.querySelector('.d1-calendar__body')).toBeNull()
  })

  it('moves focus via keyboard inside the rendered DOM grid', async () => {
    const { container, emitsSpy } = mountCalendar({
      viewDate: '2026-06-01',
      locale: 'en-US',
      value: '2026-06-10'
    })
    await nextTick()

    const bodyElement = container.querySelector('.d1-calendar__body') as HTMLDivElement
    const day10Button = container.querySelector('button[data-value="2026-06-10"]') as HTMLButtonElement
    expect(day10Button.getAttribute('tabindex')).toBe('0')

    bodyElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await nextTick()

    const day11Button = container.querySelector('button[data-value="2026-06-11"]') as HTMLButtonElement
    expect(day11Button.getAttribute('tabindex')).toBe('0')
    expect(day10Button.getAttribute('tabindex')).toBe('-1')

    bodyElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown', bubbles: true, cancelable: true }))
    await nextTick()
    expect(emitsSpy).toHaveBeenCalledWith('navigate', { date: '2026-07-11', month: '2026-07' })
  })
})
