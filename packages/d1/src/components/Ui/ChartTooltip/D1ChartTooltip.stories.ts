import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartTooltip from './D1ChartTooltip.vue'
import { ChartTooltipWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartTooltip',
  component: D1ChartTooltip,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartTooltipWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartTooltipWikiStorybook.getWiki(),
  args: ChartTooltipWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartTooltip>

export default meta

type Story = StoryObj<typeof meta>

export const ChartTooltip: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
