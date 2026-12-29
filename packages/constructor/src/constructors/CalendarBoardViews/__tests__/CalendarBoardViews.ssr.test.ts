// @vitest-environment node
import './testWarnings'

import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardViewsDesign } from '../CalendarBoardViewsDesign'
import type { CalendarBoardViewsOption } from '../basicTypes'

const createMockSegment = () => defineComponent({
  props: { list: Array, selected: String },
  setup(props) {
    return () => h(
      'div',
      {
        'class': 'mock-segment',
        'data-selected': props.selected ?? ''
      },
      ((props.list ?? []) as CalendarBoardViewsOption[]).map(item => item.label).join(',')
    )
  }
})

describe('CalendarBoardViews SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders cleanly in Node with role="group" and filtered view options', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const MockSegment = createMockSegment()

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardViewsDesign(
          'd.calendarBoardViews',
          {
            value: 'month',
            showDay: false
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

    const html = await renderToString(createSSRApp(Host))
    expect(html).toContain('role="group"')
    expect(html).toContain('data-selected="month"')
    expect(html).toContain('Week,Month,Year')
    expect(html).not.toContain('Day')
  })

  it('renders empty SSR output when hidden by hideSingle and preserves custom labels when visible', async () => {
    const MockSegment = createMockSegment()

    const HiddenHost = defineComponent({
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

    const hiddenHtml = await renderToString(createSSRApp(HiddenHost))
    expect(hiddenHtml).not.toContain('role="group"')

    const VisibleHost = defineComponent({
      setup() {
        const design = new CalendarBoardViewsDesign(
          'd.calendarBoardViews',
          {
            views: ['day', 'month'],
            textDay: '1D',
            textMonth: '30D',
            readonly: true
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

    const visibleHtml = await renderToString(createSSRApp(VisibleHost))
    expect(visibleHtml).toContain('role="group"')
    expect(visibleHtml).toContain('aria-disabled="true"')
    expect(visibleHtml).not.toContain('aria-readonly')
    expect(visibleHtml).toContain('1D,30D')
  })
})
