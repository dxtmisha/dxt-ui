import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1NavigationPanel from './D1NavigationPanel.vue'
import { NavigationPanelWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/NavigationPanel',
  component: D1NavigationPanel,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: NavigationPanelWikiStorybook.getDescription()
      }
    }
  },
  argTypes: NavigationPanelWikiStorybook.getWiki(),
  args: NavigationPanelWikiStorybook.getValues()
} satisfies Meta<typeof D1NavigationPanel>

export default meta

type Story = StoryObj<typeof meta>

export const NavigationPanel: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
