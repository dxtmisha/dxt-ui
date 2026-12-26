// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, effectScope, h, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, DesignName, ServerStorage } from '@dxtmisha/functional'

import { CalendarItemDesign, type CalendarItemProps } from '../../CalendarItem'
import { CalendarWeekdaysDesign, type CalendarWeekdaysProps } from '../../CalendarWeekdays'

import { Calendar } from '../Calendar'
import { CalendarDesign } from '../CalendarDesign'
import type { CalendarProps } from '../props'

const SsrCalendarItem = defineComponent({
  name: 'SsrCalendarItem',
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
  setup(props) {
    const classes = computed<ConstrClasses>(() => ({
      main: { 'd1-calendarItem': true }
    }))
    const design = new CalendarItemDesign('d1.calendarItem', props as CalendarItemProps, { classes })
    return design.render()
  }
})

const SsrCalendarWeekdays = defineComponent({
  name: 'SsrCalendarWeekdays',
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
    const design = new CalendarWeekdaysDesign('d1.calendarWeekdays', props as CalendarWeekdaysProps, { classes })
    return design.render()
  }
})

describe('Calendar (SSR)', () => {
  const naming = new DesignName('d1.calendar')

  it('initializes orchestrator bindings cleanly in Node SSR without DOM globals', () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const scope = effectScope()
    const element = ref<HTMLDivElement>()
    const props = reactive<CalendarProps>({
      viewDate: '2026-06-01',
      locale: 'en-US',
      value: '2026-06-15'
    })

    scope.run(() => {
      const calendar = new Calendar(props, element, naming)

      expect(calendar.binds.role).toBe('grid')
      expect(calendar.binds['aria-label']).toBe('June 2026')
      expect(calendar.i('date').todayDate.value).toBeUndefined()
      expect(calendar.hasInstance('control')).toBe(false)
      expect(calendar.hasInstance('event')).toBe(false)
      expect(calendar.hasInstance('emit')).toBe(false)
      expect(calendar.hasInstance('hover')).toBe(false)
    })

    scope.stop()
    ServerStorage.reset()
  })

  it('renders full 3-constructor CalendarDesign deterministically in SSR with zero lazy helper allocation', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    let logicInstance!: Calendar

    const captureLogicInstance = (instance: Calendar) => {
      logicInstance = instance
    }

    class InspectableCalendar extends Calendar {
      constructor(...args: ConstructorParameters<typeof Calendar>) {
        super(...args)
        captureLogicInstance(this)
      }
    }

    const TestComponent = defineComponent({
      setup() {
        const props: CalendarProps = {
          viewDate: '2026-06-01',
          locale: 'en-US',
          value: '2026-06-15',
          today: '2026-06-10'
        }
        const classesToken = computed<ConstrClasses>(() => ({
          main: { 'd1-calendar': true }
        }))
        const design = new CalendarDesign(
          'd1.calendar',
          props,
          {
            classes: classesToken,
            components: {
              calendarItem: SsrCalendarItem,
              calendarWeekdays: SsrCalendarWeekdays
            }
          },
          InspectableCalendar
        )
        const render = design.render()
        return () => h(render)
      }
    })

    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const app = createSSRApp(TestComponent)
    const html = await renderToString(app)

    expect(html).toContain('role="grid"')
    expect(html).toContain('aria-label="June 2026"')
    expect(html).toContain('d1-calendarWeekdays')
    expect(html).toContain('data-value="2026-06-15"')
    expect(html).toContain('aria-selected="true"')
    expect(html).toContain('aria-current="date"')

    expect(logicInstance.hasInstance('control')).toBe(false)
    expect(logicInstance.hasInstance('event')).toBe(false)
    expect(logicInstance.hasInstance('emit')).toBe(false)
    expect(logicInstance.hasInstance('hover')).toBe(false)
    ServerStorage.reset()
  })

  it('renders all Calendar variants safely in SSR', async () => {
    const variants: CalendarProps[] = [
      { viewDate: '2026-06-01', locale: 'en-US', range: true, value: ['2026-06-05', '2026-06-12'] },
      { viewDate: '2026-06-01', locale: 'ru-RU', showOutsideDays: false, fixedWeeks: true },
      { viewDate: '2026-06-01', locale: 'en-US', showWeekdays: false },
      { viewDate: '2026-06-01', locale: 'en-US', showDays: false },
      { viewDate: '2026-06-01', locale: 'en-US', disabled: true },
      { viewDate: '2026-06-01', locale: 'en-US', readonly: true }
    ]

    for (const props of variants) {
      const TestComponent = defineComponent({
        setup() {
          const design = new CalendarDesign(
            'd1.calendar',
            props,
            {
              components: {
                calendarItem: SsrCalendarItem,
                calendarWeekdays: SsrCalendarWeekdays
              }
            }
          )
          const render = design.render()
          return () => h(render)
        }
      })

      const storage: Record<string, unknown> = {}
      ServerStorage.reset()
      ServerStorage.init(() => storage)

      const app = createSSRApp(TestComponent)
      const html = await renderToString(app)

      expect(html).toContain('role="grid"')

      if (props.showDays === false) {
        expect(html).not.toContain('d1-calendar__body')
      } else {
        expect(html).toContain('d1-calendar__body')
      }
    }

    ServerStorage.reset()
  })
})
