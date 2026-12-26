import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartGrid from './D1ChartGrid.vue'
import { ChartGridWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartGrid',
  component: D1ChartGrid,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartGridWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartGridWikiStorybook.getWiki(),
  args: ChartGridWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartGrid>

export default meta

type Story = StoryObj<typeof meta>

export const ChartGrid: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
