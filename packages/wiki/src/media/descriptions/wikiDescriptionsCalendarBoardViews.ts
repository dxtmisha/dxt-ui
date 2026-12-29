import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarBoardViews properties
 *
 * Описания свойств компонента CalendarBoardViews
 */
export const wikiDescriptionsCalendarBoardViews: StorybookComponentsDescriptionItem = {
  name: 'CalendarBoardViews',
  description: {
    en: 'Standalone calendar view-mode switcher (Day, Week, Month, Year) built on SegmentControl with per-view visibility flags',
    ru: 'Самостоятельный переключатель режимов календаря (День, Неделя, Месяц, Год) на базе SegmentControl с управлением видимостью видов'
  },
  possibilities: {
    en: [
      'flexible view filtering via views array and showDay/showWeek/showMonth/showYear toggles',
      'automatic single-view hiding via hideSingle',
      'two-way v-model binding with select and change events',
      'exposed getValue(), setValue(), and getViews() methods'
    ],
    ru: [
      'гибкая фильтрация режимов через массив views и флаги showDay/showWeek/showMonth/showYear',
      'автоматическое скрытие при одном доступном виде через hideSingle',
      'двустороннее связывание v-model с событиями select и change',
      'экспортируемые методы getValue(), setValue() и getViews()'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarBoardView, CalendarBoardViewsExpose } from \'@dxtmisha/constructor/CalendarBoardViews\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      :model-value="args.modelValue || 'month'"
    />
  `,
  play: `
const rootElement = canvasElement.querySelector('.design-component')
await expect(rootElement).toBeInTheDocument()
await expect(rootElement).toHaveAttribute('role', 'group')
  `,
  stories: [
    {
      id: 'CalendarBoardViewsVisibility',
      name: {
        en: 'View visibility and filtering',
        ru: 'Управление составом видов'
      },
      propsName: ['views', 'showDay', 'showWeek', 'showMonth', 'showYear', 'hideSingle'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">All 4 views</div>
            <DesignComponent model-value="month"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showYear = false</div>
            <DesignComponent model-value="week" :show-year="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">views = ['day', 'month']</div>
            <DesignComponent model-value="day" :views="['day', 'month']"/>
          </div>
        </div>
      `,
      play: `
const groups = canvasElement.querySelectorAll('.design-component')
await expect(groups.length).toBe(3)
await expect(groups[0].querySelectorAll('button').length).toBe(4)
await expect(groups[1].querySelectorAll('button').length).toBe(3)
await expect(groups[2].querySelectorAll('button').length).toBe(2)
      `
    },
    {
      id: 'CalendarBoardViewsTestInteractionAndExpose',
      name: {
        en: 'Test: Selection events, hideSingle, disabled/readonly, and expose API',
        ru: 'Тест: События выбора, hideSingle, disabled/readonly и expose API'
      },
      propsName: ['modelValue', 'hideSingle', 'disabled', 'readonly'],
      setup: `
      const activeView: Ref<CalendarBoardView> = ref('month')
      const lastSelected: Ref<string> = ref('none')
      const viewsReference: Ref<CalendarBoardViewsExpose | undefined> = ref()

      const onSelect = (view: CalendarBoardView): void => {
        lastSelected.value = view
      }

      const switchToDay = (): void => {
        viewsReference.value?.setValue('day')
      }

      return { activeView, lastSelected, viewsReference, onSelect, switchToDay }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <DesignComponent
              ref="viewsReference"
              v-model="activeView"
              class="test-interactive-views"
              @select="onSelect"
            />
            <button class="wiki-storybook-button" @click="switchToDay">Set Day via Expose</button>
          </div>
          <DesignComponent
            class="test-hidden-single"
            model-value="month"
            :views="['month']"
            hide-single
          />
          <DesignComponent
            class="test-visible-single"
            model-value="month"
            :views="['month']"
            :hide-single="false"
          />
          <DesignComponent
            class="test-disabled-views"
            model-value="week"
            disabled
          />
          <div class="wiki-storybook-card">Active: {{ activeView }} | Selected: {{ lastSelected }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
const hiddenSingle = canvasElement.querySelector('.test-hidden-single')
const visibleSingle = canvasElement.querySelector('.test-visible-single')
const disabledViews = canvasElement.querySelector('.test-disabled-views')

await expect(hiddenSingle).toBeNull()
await expect(visibleSingle).toBeInTheDocument()
await expect(disabledViews).toHaveClass('design-component--disabled')

const exposeButton = canvas.getByRole('button', { name: 'Set Day via Expose' })
await userEvent.click(exposeButton)
await expect(card).toHaveTextContent('Active: day')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarBoardViews'} type={'calendarBoardViews'}/>

<StorybookDescriptions componentName={'CalendarBoardViews'} type={'visibility'}/>
<Canvas of={Component.CalendarBoardViewsVisibility}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <CalendarBoardViews model-value="month" />
      </div>
    `,
    description: 'Standalone view-mode switcher for CalendarBoard (Day, Week, Month, Year) with per-view visibility flags and hideSingle.',
    hide: true
  }
}
