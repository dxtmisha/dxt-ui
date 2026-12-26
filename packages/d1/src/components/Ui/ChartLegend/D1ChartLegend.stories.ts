import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartLegend from './D1ChartLegend.vue'
import { ChartLegendWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartLegend',
  component: D1ChartLegend,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartLegendWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartLegendWikiStorybook.getWiki(),
  args: ChartLegendWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartLegend>

export default meta

type Story = StoryObj<typeof meta>

export const ChartLegend: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
