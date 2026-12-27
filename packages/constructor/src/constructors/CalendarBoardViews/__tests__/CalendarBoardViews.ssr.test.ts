// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardViewsDesign } from '../CalendarBoardViewsDesign'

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

    const MockSegment = defineComponent({
      props: { list: Array },
      setup(props) {
        return () => h(
          'div',
          { class: 'mock-segment' },
          ((props.list ?? []) as Array<{ label: string }>).map(item => item.label).join(',')
        )
      }
    })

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
    expect(html).toContain('Week,Month,Year')
    expect(html).not.toContain('Day')
  })
})
