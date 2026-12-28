import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarBoard properties
 *
 * Описания свойств компонента CalendarBoard
 */
export const wikiDescriptionsCalendarBoard: StorybookComponentsDescriptionItem = {
  name: 'CalendarBoard',
  description: {
    en: 'Full-page event and schedule calendar orchestrating Day, Week, Month, and Year views with period navigation and toolbar slots',
    ru: 'Полноразмерный календарь событий, объединяющий виды День, Неделя, Месяц и Год с навигацией по периодам и слотами тулбара'
  },
  possibilities: {
    en: [
      'switches between CalendarBoardDay, CalendarBoardWeek, CalendarBoardMonth, and CalendarBoardYear',
      'controls available views via views array and showDay/showWeek/showMonth/showYear flags',
      'toolbar slots (toolbarStart, toolbarCenter, toolbarEnd) and content slots (event, dayHeader, dayExtra, morePopover, timeLabel)',
      'exposed navigation API: previous(), next(), goToday(), getView(), setView(), getViewDate(), setViewDate()'
    ],
    ru: [
      'переключение между видами CalendarBoardDay, CalendarBoardWeek, CalendarBoardMonth и CalendarBoardYear',
      'управление составом видов через views и флаги showDay/showWeek/showMonth/showYear',
      'слоты тулбара (toolbarStart, toolbarCenter, toolbarEnd) и слоты контента (event, dayHeader, dayExtra, morePopover, timeLabel)',
      'экспортируемое API навигации: previous(), next(), goToday(), getView(), setView(), getViewDate(), setViewDate()'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarBoardEventInput, CalendarBoardExpose, CalendarBoardView } from \'@dxtmisha/constructor/CalendarBoard\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      :view="args.view || 'month'"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :start-hour="args.startHour ?? 8"
      :end-hour="args.endHour ?? 18"
      :events="args.events || [
        { id: 'b1', title: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'b2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'b3', title: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' },
        { id: 'b4', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' }
      ]"
    />
  `,
  play: `
const rootElement = canvasElement.querySelector('.design-component')
const toolbar = canvasElement.querySelector('.design-component__toolbar')
const body = canvasElement.querySelector('.design-component__body')
await expect(rootElement).toBeInTheDocument()
await expect(toolbar).toBeInTheDocument()
await expect(body).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'CalendarBoardToolbarSlots',
      name: {
        en: 'Toolbar slots',
        ru: 'Слоты тулбара'
      },
      template: `
        <DesignComponent
          view="month"
          view-date="2026-12-27"
          today="2026-12-27"
          :events="[
            { id: 's1', title: 'Team Sync', start: '2026-12-27T10:00', end: '2026-12-27T11:00' }
          ]"
        >
          <template #toolbarCenter>
            <div class="wiki-storybook-card test-custom-center">Custom Center Slot</div>
          </template>
          <template #toolbarEnd>
            <button class="wiki-storybook-button test-custom-end">+ Add event</button>
          </template>
        </DesignComponent>
      `,
      play: `
await expect(canvasElement.querySelector('.test-custom-center')).toBeInTheDocument()
await expect(canvasElement.querySelector('.test-custom-end')).toBeInTheDocument()
      `
    },
    {
      id: 'CalendarBoardTestNavigationAndExpose',
      name: {
        en: 'Test: View switching, navigation expose API, and view filtering',
        ru: 'Тест: Переключение видов, методы навигации expose и фильтрация видов'
      },
      propsName: ['view', 'viewDate', 'views', 'showYear', 'showToday'],
      setup: `
      const boardReference: Ref<CalendarBoardExpose | undefined> = ref()
      const currentView: Ref<CalendarBoardView> = ref('month')
      const currentDate: Ref<string> = ref('2026-12-27')
      const sampleEvents: CalendarBoardEventInput[] = [
        { id: 'n1', title: 'Daily Standup', start: '2026-12-27T09:00', end: '2026-12-27T09:30' }
      ]

      const goNext = (): void => {
        boardReference.value?.next()
      }

      const switchToDay = (): void => {
        boardReference.value?.setView('day')
      }

      return { boardReference, currentView, currentDate, sampleEvents, goNext, switchToDay }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="goNext">Next Period</button>
            <button class="wiki-storybook-button" @click="switchToDay">Switch Day</button>
            <div class="wiki-storybook-card">View: {{ currentView }} | Date: {{ currentDate }}</div>
          </div>
          <DesignComponent
            ref="boardReference"
            v-model:view="currentView"
            v-model:view-date="currentDate"
            today="2026-12-27"
            :start-hour="8"
            :end-hour="14"
            :events="sampleEvents"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')

await userEvent.click(canvas.getByRole('button', { name: 'Next Period' }))
await expect(card).toHaveTextContent('Date: 2027-01-01')

await userEvent.click(canvas.getByRole('button', { name: 'Switch Day' }))
await expect(card).toHaveTextContent('View: day')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarBoard'} type={'calendarBoard'}/>

<StorybookDescriptions componentName={'CalendarBoard'} type={'toolbarSlots'}/>
<Canvas of={Component.CalendarBoardToolbarSlots}/>
    `
  },
  ai: {
    render: `
      <CalendarBoard view="month" view-date="2026-12-27" />
    `,
    description: 'Full-page event calendar orchestrating Day, Week, Month, and Year views with unified toolbar and slots.',
    hide: true
  }
}
