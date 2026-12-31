import { ref } from 'vue'
import { ComponentStorage } from '@dxtmisha/functional'
import { Registry } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, within } from 'storybook/test'

import { cmsComponentList } from '../../../media/components/cmsComponentList'

import { CmsNavigationGroup } from '../../../types/cmsNavigationTypes'
import CmsNavigation from './../CmsNavigation.vue'

ComponentStorage.addList(cmsComponentList)

function seedStoryNavigation(onSelect: (id: string) => void): void {
  Registry.removeByGroup(CmsNavigationGroup.top)
  Registry.removeByGroup(CmsNavigationGroup.bottom)

  Registry.addList([
    {
      id: 'story-dashboard',
      group: CmsNavigationGroup.top,
      priority: 100,
      data: { label: 'Dashboard', icon: 'dashboard' },
      execute: () => onSelect('story-dashboard')
    },
    {
      id: 'story-content',
      group: CmsNavigationGroup.top,
      priority: 80,
      data: { label: 'Content', icon: 'article' },
      execute: () => onSelect('story-content')
    },
    {
      id: 'story-users',
      group: CmsNavigationGroup.top,
      priority: 60,
      data: { label: 'Users', icon: 'group' },
      execute: () => onSelect('story-users')
    },
    {
      id: 'story-settings',
      group: CmsNavigationGroup.bottom,
      priority: 20,
      data: { label: 'Settings', icon: 'settings' },
      execute: () => onSelect('story-settings')
    }
  ])
}

const meta = {
  title: '@dxtmisha (components)/cms/CmsNavigation - CMS side navigation panel',
  component: CmsNavigation,
  argTypes: {
    compact: {
      control: 'boolean',
      description: 'Enables compact rail mode',
      table: { defaultValue: { summary: 'false' } }
    },
    disabled: {
      control: 'boolean',
      description: 'Disables all navigation items',
      table: { defaultValue: { summary: 'false' } }
    }
  }
} satisfies Meta<typeof CmsNavigation>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsNavigation },
    setup() {
      const selected = ref('story-dashboard')
      seedStoryNavigation((id) => {
        selected.value = id
      })

      return { args, selected }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding" style="min-height: 420px;">
      <CmsNavigation v-bind="args" :selected="selected" />
    </div>`
  })
}

export const TestSelectAndExecute: Story = {
  name: 'Test: Renders Registry items and executes on click',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const selected = ref('story-dashboard')
      seedStoryNavigation((id) => {
        selected.value = id
      })

      return { selected }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding" style="min-height: 420px;">
      <CmsNavigation :selected="selected" />
      <output data-testid="selected-section">{{ selected }}</output>
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('Dashboard')).toBeInTheDocument()
    await expect(canvas.getByText('Users')).toBeInTheDocument()
    await expect(canvas.getByText('Settings')).toBeInTheDocument()

    await userEvent.click(canvas.getByText('Users'))
    await expect(canvas.getByTestId('selected-section')).toHaveTextContent('story-users')

    await userEvent.click(canvas.getByText('Settings'))
    await expect(canvas.getByTestId('selected-section')).toHaveTextContent('story-settings')
  }
}
