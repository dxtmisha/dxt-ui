import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedPercent from './D1FormattedPercent.vue'
import { FormattedPercentWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedPercent',
  component: D1FormattedPercent,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedPercentWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedPercentWikiStorybook.getWiki(),
  args: FormattedPercentWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedPercent>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedPercent: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedPercent },
    setup: () => ({ args }),
    template: `
      <D1FormattedPercent v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedPercent')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedPercentTestValues: Story = {
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedPercent },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPercent :value="25" language="en-US" data-testid="case-0"/>
            <D1FormattedPercent :value="12.5" language="en-US" data-testid="case-1"/>
            <D1FormattedPercent :value="0.25" ratio language="en-US" data-testid="case-2"/>
            <D1FormattedPercent :value="33.3333" :fraction-digits="0" language="en-US" data-testid="case-3"/>
            <D1FormattedPercent value="abc" data-testid="case-4"/>
            <D1FormattedPercent :value="25" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('25%')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('12.5%')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('25%')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('33%')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-5')).toHaveTextContent('25')
  }
}
// :story-items [!] System label / Системная метка
