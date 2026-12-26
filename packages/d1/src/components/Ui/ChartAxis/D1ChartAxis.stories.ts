import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartAxis from './D1ChartAxis.vue'
import { ChartAxisWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartAxis',
  component: D1ChartAxis,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartAxisWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartAxisWikiStorybook.getWiki(),
  args: ChartAxisWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartAxis>

export default meta

type Story = StoryObj<typeof meta>

export const ChartAxis: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
