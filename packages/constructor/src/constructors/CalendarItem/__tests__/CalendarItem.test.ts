// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type Slots } from 'vue'
import type { ConstrClasses, ConstrEmit } from '@dxtmisha/functional'

import { CalendarItemDesign } from '../CalendarItemDesign'
import type { CalendarItemProps } from '../props'
import type {
  CalendarItemClasses,
  CalendarItemComponents,
  CalendarItemEmits,
  CalendarItemExpose,
  CalendarItemSlots
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
})

const MockRipple = defineComponent({
  name: 'MockRipple',
  setup() {
    return () => h('span', { class: 'mock-ripple' })
  }
})

describe('CalendarItem (Integration)', () => {
  const mountItem = (initialProps: CalendarItemProps, slots?: CalendarItemSlots) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const props = reactive<CalendarItemProps>({ ...initialProps })
    const emitsSpy = vi.fn()

    const InnerComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: {
            'd1-calendarItem': true,
            'd1-calendarItem--selected': Boolean(props.selected),
            'd1-calendarItem--hidden': Boolean(props.hidden),
            'd1-calendarItem--disabled': Boolean(props.disabled)
          }
        }))
        const design = new CalendarItemDesign<
          CalendarItemComponents,
          CalendarItemExpose,
          CalendarItemClasses,
          CalendarItemProps
        >(
          'd1.calendarItem',
          props,
          {
            classes,
            components: { ripple: MockRipple },
            emits: emitsSpy as unknown as ConstrEmit<CalendarItemEmits>
          }
        )

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        return () => h(InnerComponent, undefined, slots as Slots | undefined)
      }
    }))
    app.mount(container)
    cleanups.push(() => app.unmount())

    return { container, props, emitsSpy }
  }

  it('renders Ripple, default & extra slots, and emits select/hover/focus', async () => {
    const { container, props, emitsSpy } = mountItem(
      {
        value: '2026-06-15',
        label: '15',
        selected: true
      },
      {
        default: ({ label }) => h('strong', { class: 'custom-label' }, label),
        extra: ({ selected }) => h('i', { class: 'custom-dot' }, selected ? '•' : '')
      }
    )
    await nextTick()

    expect(container.querySelector('.mock-ripple')).not.toBeNull()
    expect(container.querySelector('.custom-label')?.textContent).toBe('15')
    expect(container.querySelector('.custom-dot')?.textContent).toBe('•')

    const root = container.querySelector('.d1-calendarItem') as HTMLDivElement
    const button = container.querySelector('button') as HTMLButtonElement

    root.dispatchEvent(new MouseEvent('mouseenter'))
    button.dispatchEvent(new FocusEvent('focus'))
    button.click()

    expect(emitsSpy).toHaveBeenCalledWith('hover', expect.any(MouseEvent), '2026-06-15')
    expect(emitsSpy).toHaveBeenCalledWith('focus', expect.any(FocusEvent), '2026-06-15')
    expect(emitsSpy).toHaveBeenCalledWith('select', expect.any(MouseEvent), '2026-06-15')

    props.hidden = true
    await nextTick()
    expect(container.querySelector('button')).toBeNull()
    expect(root.getAttribute('aria-hidden')).toBe('true')
  })
})
