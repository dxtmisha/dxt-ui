import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedFileSize from './D1FormattedFileSize.vue'
import { FormattedFileSizeWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedFileSize',
  component: D1FormattedFileSize,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedFileSizeWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedFileSizeWikiStorybook.getWiki(),
  args: FormattedFileSizeWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedFileSize>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedFileSize: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedFileSize },
    setup: () => ({ args }),
    template: `
      <D1FormattedFileSize v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedFileSize')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedFileSizeTestValues: Story = {
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedFileSize },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedFileSize :value="512" language="en-US" data-testid="case-0"/>
            <D1FormattedFileSize :value="1536" language="en-US" data-testid="case-1"/>
            <D1FormattedFileSize :value="3" unit="gigabyte" language="en-US" data-testid="case-2"/>
            <D1FormattedFileSize value="abc" data-testid="case-3"/>
            <D1FormattedFileSize :value="1536" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('512 byte')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('1.5 kB')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('3 GB')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('1536')
  }
}
// :story-items [!] System label / Системная метка
