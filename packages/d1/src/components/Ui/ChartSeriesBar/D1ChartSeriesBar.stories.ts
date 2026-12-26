import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesBar from './D1ChartSeriesBar.vue'
import { ChartSeriesBarWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesBar',
  component: D1ChartSeriesBar,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesBarWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesBarWikiStorybook.getWiki(),
  args: ChartSeriesBarWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesBar>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesBar: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
