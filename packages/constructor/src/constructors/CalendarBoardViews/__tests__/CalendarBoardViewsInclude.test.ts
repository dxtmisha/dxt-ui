// @vitest-environment jsdom
import './testWarnings'

import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CalendarBoardViewsInclude } from '../CalendarBoardViewsInclude'
import type { CalendarBoardViewsPropsInclude } from '../basicTypes'

describe('CalendarBoardViewsInclude', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('merges parent viewsAttrs with extra props and renders the registered calendarBoardViews component', async () => {
    const MockViews = defineComponent({
      props: {
        modelValue: String,
        hideSingle: Boolean,
        disabled: Boolean
      },
      setup(props) {
        return () => h(
          'div',
          {
            'class': 'mock-calendar-board-views',
            'data-model': props.modelValue ?? '',
            'data-hide-single': String(Boolean(props.hideSingle)),
            'data-disabled': String(Boolean(props.disabled))
          },
          'Views'
        )
      }
    })

    const Host = defineComponent({
      setup() {
        const props: CalendarBoardViewsPropsInclude = {
          viewsAttrs: {
            hideSingle: false
          }
        }
        const naming = new DesignName('d.calendarBoard')
        const components = new DesignComponents({
          calendarBoardViews: MockViews
        })
        const include = new CalendarBoardViewsInclude(props, naming, components)

        return () => h('div', include.render(undefined, {
          modelValue: 'week',
          disabled: true
        }))
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(Host)
    app.mount(root)
    await nextTick()

    const rendered = root.querySelector('.mock-calendar-board-views')
    expect(rendered).not.toBeNull()
    expect(rendered?.getAttribute('data-model')).toBe('week')
    expect(rendered?.getAttribute('data-hide-single')).toBe('false')
    expect(rendered?.getAttribute('data-disabled')).toBe('true')
  })
})
