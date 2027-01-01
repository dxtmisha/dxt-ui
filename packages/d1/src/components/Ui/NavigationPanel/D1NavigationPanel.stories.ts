import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1NavigationPanel from './D1NavigationPanel.vue'
import { NavigationPanelWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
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
  render: (args: any) => ({
    components: { D1NavigationPanel },
    setup: () => ({ args }),
    template: `
      <div style="height: 480px;">
      <D1NavigationPanel
        v-bind="args"
        :list-top="args.listTop ?? [
          { label: 'Home', value: 'home', icon: 'home' },
          { label: 'Messages', value: 'messages', icon: 'mail' },
          { label: 'Favorites', value: 'favorites', icon: 'favorite' },
          { label: 'Documents', value: 'documents', icon: 'description' }
        ]"
        :list-bottom="args.listBottom ?? [
          { label: 'Settings', value: 'settings', icon: 'settings' },
          { label: 'Help', value: 'help', icon: 'help' }
        ]"
        :selected="args.selected ?? 'home'"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const panel = canvasElement.querySelector('.d1-navigationPanel')
    await expect(panel).toBeInTheDocument()
    await expect(panel).toHaveTextContent('Home')
    await expect(panel).toHaveTextContent('Settings')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
