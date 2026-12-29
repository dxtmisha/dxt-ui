import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FormattedDate component properties
 *
 * Описания свойств компонента FormattedDate
 */
export const wikiDescriptionsFormattedDate: StorybookComponentsDescriptionItem = {
  name: 'FormattedDate',
  description: {
    en: 'Inline component for displaying dates, time and relative time in the chosen locale',
    ru: 'Компонент для вывода дат, времени и относительного времени в выбранной локали'
  },
  possibilities: {
    en: [
      'date and time formatting through GeoIntl',
      'parts of the date chosen with type',
      'month style or full Intl options',
      'relative time with a limit in days',
      'semantic time tag with a datetime attribute',
      'valueInvalid text for an empty or wrong value',
      'skeleton state'
    ],
    ru: [
      'форматирование даты и времени через GeoIntl',
      'выбор частей даты пропом type',
      'стиль месяца или полные настройки Intl',
      'относительное время с ограничением в днях',
      'семантический тег time с атрибутом datetime',
      'текст valueInvalid для пустого или неверного значения',
      'состояние скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args" value="2026-01-05" language="en-US"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component?.tagName).toBe('TIME')
await expect(component).toHaveAttribute('datetime', '2026-01-05')
  `,
  import: [
  ],
  stories: [
    {
      id: 'FormattedDateRelative',
      name: {
        en: 'Relative time',
        ru: 'Относительное время'
      },
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent :value="Date.now() - 172800000" language="en-US" relative data-testid="relative"/>
  <DesignComponent value="2020-03-01" language="en-US" relative :relative-limit="7" data-testid="limit"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('relative')).toHaveTextContent('2 days ago')
await expect(canvas.getByTestId('limit')).toHaveTextContent('Mar 01, 2020')
      `
    },
    {
      id: 'FormattedDateTestCases',
      name: {
        en: 'Test: Types, formats and invalid values',
        ru: 'Тест: Типы, форматы и неверные значения'
      },
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent value="2026-01-05" language="en-US" format="long" data-testid="long"/>
  <DesignComponent value="2026-01-05T15:07:00" language="en-US" type="hour-minute" :hour24="true" data-testid="time"/>
  <DesignComponent value="2026-01-05" language="en-US" type="year-month" data-testid="month"/>
  <DesignComponent value="2026-01-05" :formatting="false" data-testid="raw"/>
  <DesignComponent value="" data-testid="empty"/>
  <DesignComponent value="abc" value-invalid="no date" data-testid="wrong"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('long')).toHaveTextContent('January 05, 2026')
await expect(canvas.getByTestId('time')).toHaveTextContent('15:07')
await expect(canvas.getByTestId('month')).toHaveAttribute('datetime', '2026-01')
await expect(canvas.getByTestId('raw')).toHaveTextContent('2026-01-05')
await expect(canvas.getByTestId('empty')).toHaveTextContent('--')
await expect(canvas.getByTestId('wrong')).toHaveTextContent('no date')
      `
    },
    {
      id: 'FormattedDateTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignSkeleton :active="true">
    <div data-testid="skeleton"><DesignComponent value="2026-01-05" language="en-US" is-skeleton/></div>
  </DesignSkeleton>
  <div data-testid="ready"><DesignComponent value="2026-01-05" language="en-US"/></div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'FormattedDate'} type={'formattedDate'}/>

<StorybookDescriptions componentName={'FormattedDate'} type={'relative'}/>
<Canvas of={Component.FormattedDateRelative}/>
    `
  },
  ai: {
    description: 'Inline component for displaying dates, time and relative time in the chosen locale'
  }
}
