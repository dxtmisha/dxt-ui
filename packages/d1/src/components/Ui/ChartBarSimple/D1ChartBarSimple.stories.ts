import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartBarSimple from './D1ChartBarSimple.vue'
import { ChartBarSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartBarSimple',
  component: D1ChartBarSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartBarSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartBarSimpleWikiStorybook.getWiki(),
  args: ChartBarSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartBarSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartBarSimple: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
