import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesLine from './D1ChartSeriesLine.vue'
import { ChartSeriesLineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesLine',
  component: D1ChartSeriesLine,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesLineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesLineWikiStorybook.getWiki(),
  args: ChartSeriesLineWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesLine>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesLine: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
