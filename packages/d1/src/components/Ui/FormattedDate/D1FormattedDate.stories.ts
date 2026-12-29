import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedDate from './D1FormattedDate.vue'
import { FormattedDateWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedDate',
  component: D1FormattedDate,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedDateWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedDateWikiStorybook.getWiki(),
  args: FormattedDateWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedDate>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedDate: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedDate },
    setup: () => ({ args }),
    template: `
      <D1FormattedDate v-bind="args" value="2026-01-05" language="en-US"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-formattedDate')
    await expect(component?.tagName).toBe('TIME')
    await expect(component).toHaveAttribute('datetime', '2026-01-05')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedDateRelative: Story = {
  name: 'Относительное время',
  render: () => ({
    components: { D1FormattedDate },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate :value="Date.now() - 172800000" language="en-US" relative data-testid="relative"/>
  <D1FormattedDate value="2020-03-01" language="en-US" relative :relative-limit="7" data-testid="limit"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('relative')).toHaveTextContent('2 days ago')
    await expect(canvas.getByTestId('limit')).toHaveTextContent('Mar 01, 2020')
  }
}
export const FormattedDateTestCases: Story = {
  name: 'Тест: Типы, форматы и неверные значения',
  render: () => ({
    components: { D1FormattedDate },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate value="2026-01-05" language="en-US" format="long" data-testid="long"/>
  <D1FormattedDate value="2026-01-05T15:07:00" language="en-US" type="hour-minute" :hour24="true" data-testid="time"/>
  <D1FormattedDate value="2026-01-05" language="en-US" type="year-month" data-testid="month"/>
  <D1FormattedDate value="2026-01-05" :formatting="false" data-testid="raw"/>
  <D1FormattedDate value="" data-testid="empty"/>
  <D1FormattedDate value="abc" value-invalid="no date" data-testid="wrong"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('long')).toHaveTextContent('January 05, 2026')
    await expect(canvas.getByTestId('time')).toHaveTextContent('15:07')
    await expect(canvas.getByTestId('month')).toHaveAttribute('datetime', '2026-01')
    await expect(canvas.getByTestId('raw')).toHaveTextContent('2026-01-05')
    await expect(canvas.getByTestId('empty')).toHaveTextContent('--')
    await expect(canvas.getByTestId('wrong')).toHaveTextContent('no date')
  }
}
export const FormattedDateTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1FormattedDate, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FormattedDate value="2026-01-05" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FormattedDate value="2026-01-05" language="en-US"/></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
