import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedList from './D1FormattedList.vue'
import { FormattedListWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedList',
  component: D1FormattedList,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedListWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedListWikiStorybook.getWiki(),
  args: FormattedListWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedList>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedList: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedList },
    setup: () => ({ args }),
    template: `
      <D1FormattedList v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedList')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedListTestValues: Story = {
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedList },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedList :value="['A', 'B', 'C']" language="en-US" data-testid="case-0"/>
            <D1FormattedList :value="['A', 'B']" type="disjunction" language="en-US" data-testid="case-1"/>
            <D1FormattedList :value="['Ханой', 'Хюэ']" language="ru-RU" data-testid="case-2"/>
            <D1FormattedList :value="[]" data-testid="case-3"/>
            <D1FormattedList :value="['A', 'B']" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('A, B, and C')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('A or B')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('Ханой и Хюэ')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('A, B')
  }
}
// :story-items [!] System label / Системная метка
