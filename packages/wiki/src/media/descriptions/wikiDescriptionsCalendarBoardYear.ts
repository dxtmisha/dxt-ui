import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarBoardYear properties
 *
 * Описания свойств компонента CalendarBoardYear
 */
export const wikiDescriptionsCalendarBoardYear: StorybookComponentsDescriptionItem = {
  name: 'CalendarBoardYear',
  description: {
    en: '12-month annual calendar overview reusing Calendar mini-months with event indicator dots',
    ru: 'Годовой обзор из 12 мини-месяцев Calendar с точками-индикаторами событий'
  },
  possibilities: {
    en: [
      'renders 12 localized Calendar mini-months in a responsive grid',
      'displays up to maxDots event indicator dots inside day cells via #dayExtra',
      'emits monthClick on month headers and dayClick on day cells',
      'supports disabled, readonly, and isSkeleton states'
    ],
    ru: [
      'рендерит 12 локализованных мини-месяцев Calendar в адаптивной сетке',
      'выводит до maxDots точек-индикаторов событий через слот #dayExtra',
      'генерирует monthClick по заголовкам месяцев и dayClick по дням',
      'поддерживает состояния disabled, readonly и isSkeleton'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarBoardEventInput, CalendarBoardYearMonthClickPayload } from \'@dxtmisha/constructor/CalendarBoardYear\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'y1', label: 'Kickoff', start: '2026-01-12' },
        { id: 'y2', label: 'Offsite', start: '2026-02-17', end: '2026-02-20' },
        { id: 'y3', label: 'Release', start: '2026-12-25' },
        { id: 'y4', label: 'Review', start: '2026-12-27' }
      ]"
    />
  `,
  play: `
const months = canvasElement.querySelectorAll('.design-component__month')
const dots = canvasElement.querySelectorAll('.design-component__dot')
await expect(months.length).toBe(12)
await expect(dots.length).toBeGreaterThanOrEqual(4)
  `,
  stories: [
    {
      id: 'CalendarBoardYearTestMonthClickAndDots',
      name: {
        en: 'Test: 12 months, maxDots cap, and monthClick event',
        ru: 'Тест: 12 месяцев, ограничение maxDots и событие monthClick'
      },
      propsName: ['maxDots', 'showToday', 'disabled', 'readonly'],
      setup: `
      const clickedMonth: Ref<string> = ref('none')
      const yearEvents: CalendarBoardEventInput[] = [
        { id: 'a1', label: 'E1', start: '2026-03-10' },
        { id: 'a2', label: 'E2', start: '2026-03-10' },
        { id: 'a3', label: 'E3', start: '2026-03-10' },
        { id: 'a4', label: 'E4', start: '2026-03-10' }
      ]

      const onMonthClick = (payload: CalendarBoardYearMonthClickPayload): void => {
        clickedMonth.value = payload.viewDate
      }

      return { clickedMonth, yearEvents, onMonthClick }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            view-date="2026-03-10"
            today="2026-03-10"
            :max-dots="2"
            :events="yearEvents"
            @month-click="onMonthClick"
          />
          <div class="wiki-storybook-card">Clicked month: {{ clickedMonth }}</div>
        </div>
      `,
      play: `
const months = canvasElement.querySelectorAll('.design-component__month')
const dots = canvasElement.querySelectorAll('.design-component__dot')
const firstTitle = canvasElement.querySelector('.design-component__monthTitle')
const card = canvasElement.querySelector('.wiki-storybook-card')

await expect(months.length).toBe(12)
await expect(dots.length).toBe(2)

if (firstTitle) {
  await userEvent.click(firstTitle)
}
await expect(card).toHaveTextContent('Clicked month: 2026-01-01')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarBoardYear'} type={'calendarBoardYear'}/>
    `
  },
  ai: {
    render: `
      <CalendarBoardYear view-date="2026-12-27" />
    `,
    description: 'Responsive 12-month annual overview reusing Calendar mini-months with event indicator dots.',
    hide: true
  }
}
