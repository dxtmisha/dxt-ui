import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedPhone from './D1FormattedPhone.vue'
import { FormattedPhoneWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedPhone',
  component: D1FormattedPhone,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedPhoneWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedPhoneWikiStorybook.getWiki(),
  args: FormattedPhoneWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedPhone>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedPhone: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedPhone },
    setup: () => ({ args }),
    template: `
      <D1FormattedPhone v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedPhone')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedPhoneTestValues: Story = {
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedPhone },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPhone value="84912345678" data-testid="case-0"/>
            <D1FormattedPhone value="79991234567" data-testid="case-1"/>
            <D1FormattedPhone value="abc" data-testid="case-2"/>
            <D1FormattedPhone value="" data-testid="case-3"/>
            <D1FormattedPhone value="84912345678" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('+84')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('+7')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('84912345678')
  }
}
// :story-items [!] System label / Системная метка
