import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedPlural from './D1FormattedPlural.vue'
import { FormattedPluralWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedPlural',
  component: D1FormattedPlural,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedPluralWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedPluralWikiStorybook.getWiki(),
  args: FormattedPluralWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedPlural>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedPlural: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedPlural },
    setup: () => ({ args }),
    template: `
      <D1FormattedPlural v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedPlural')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedPluralTestValues: Story = {
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedPlural },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPlural :value="1" words="file|files" language="en-US" data-testid="case-0"/>
            <D1FormattedPlural :value="5" words="file|files" language="en-US" data-testid="case-1"/>
            <D1FormattedPlural :value="2" words="файл|файла|файлов" language="ru-RU" data-testid="case-2"/>
            <D1FormattedPlural :value="11" words="файл|файла|файлов" language="ru-RU" data-testid="case-3"/>
            <D1FormattedPlural value="abc" words="file|files" data-testid="case-4"/>
            <D1FormattedPlural :value="5" words="file|files" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('1 file')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('5 files')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('2 файла')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('11 файлов')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-5')).toHaveTextContent('5')
  }
}
// :story-items [!] System label / Системная метка
