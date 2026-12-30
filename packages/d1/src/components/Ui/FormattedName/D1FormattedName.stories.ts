import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedName from './D1FormattedName.vue'
import { FormattedNameWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedName',
  component: D1FormattedName,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedNameWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedNameWikiStorybook.getWiki(),
  args: FormattedNameWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedName>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedName: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedName },
    setup: () => ({ args }),
    template: `
      <D1FormattedName v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedName')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedNameTestValues: Story = {
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedName },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedName first="John" last="Doe" language="en-US" data-testid="case-0"/>
            <D1FormattedName first="Иван" surname="Сергеевич" last="Петров" language="ru-RU" data-testid="case-1"/>
            <D1FormattedName first="John" last="Smith" short language="en-US" data-testid="case-2"/>
            <D1FormattedName last="Doe" language="en-US" data-testid="case-3"/>
            <D1FormattedName language="en-US" data-testid="case-4"/>
            <D1FormattedName first="John" last="Doe" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('John Doe')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('Петров Сергеевич Иван')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('J. Smith')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('Doe')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-5')).toHaveTextContent('John Doe')
  }
}
// :story-items [!] System label / Системная метка
