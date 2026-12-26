import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartReferenceLine from './D1ChartReferenceLine.vue'
import { ChartReferenceLineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartReferenceLine',
  component: D1ChartReferenceLine,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartReferenceLineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartReferenceLineWikiStorybook.getWiki(),
  args: ChartReferenceLineWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartReferenceLine>

export default meta

type Story = StoryObj<typeof meta>

export const ChartReferenceLine: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
