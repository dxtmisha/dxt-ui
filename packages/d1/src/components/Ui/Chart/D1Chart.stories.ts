import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Chart from './D1Chart.vue'
import { ChartWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Chart',
  component: D1Chart,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartWikiStorybook.getWiki(),
  args: ChartWikiStorybook.getValues()
} satisfies Meta<typeof D1Chart>

export default meta

type Story = StoryObj<typeof meta>

export const Chart: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
