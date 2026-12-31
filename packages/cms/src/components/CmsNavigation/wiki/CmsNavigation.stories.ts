import { ComponentStorage } from '@dxtmisha/functional'
import { Registry } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { useCmsNavigation } from '../../../composables/useCmsNavigation'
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
      data: { label: 'Dashboard', labelShort: 'Home', icon: 'dashboard' },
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
  argTypes: {}
} satisfies Meta<typeof CmsNavigation>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const { navigationSelected, resetNavigation } = useCmsNavigation()
      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return {}
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsNavigation />
    </div>`
  })
}

export const TestSelectAndExecute: Story = {
  name: 'Test: Renders Registry items and executes on click',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const { navigationSelected, resetNavigation } = useCmsNavigation()
      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return { navigationSelected }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <output data-testid="selected-section">{{ navigationSelected }}</output>
      <CmsNavigation />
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

export const TestCompactMode: Story = {
  name: 'Test: Toggles compact rail mode via useCmsNavigation',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const {
        navigationSelected,
        navigationCompact,
        resetNavigation,
        toggleNavigationCompact
      } = useCmsNavigation()

      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return { navigationCompact, toggleNavigationCompact }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex-align-center">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="toggle-compact"
          @click="toggleNavigationCompact"
        >
          Toggle compact
        </button>
        <output data-testid="compact-state">{{ navigationCompact }}</output>
      </div>
      <CmsNavigation />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('toggle-compact')
    const state = canvas.getByTestId('compact-state')

    await expect(state).toHaveTextContent('false')

    await userEvent.click(button)
    await expect(state).toHaveTextContent('true')

    await userEvent.click(button)
    await expect(state).toHaveTextContent('false')
  }
}

export const TestMobileDrawerOpenAndClose: Story = {
  name: 'Test: Opens mobile drawer and closes it on item click',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const {
        navigationSelected,
        navigationOpen,
        resetNavigation,
        toggleNavigationOpen
      } = useCmsNavigation()

      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return { navigationOpen, toggleNavigationOpen }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex-align-center">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="toggle-open"
          @click="toggleNavigationOpen"
        >
          Toggle drawer
        </button>
        <output data-testid="open-state">{{ navigationOpen }}</output>
      </div>
      <CmsNavigation />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('toggle-open')
    const state = canvas.getByTestId('open-state')

    await expect(state).toHaveTextContent('false')

    await userEvent.click(button)
    await expect(state).toHaveTextContent('true')

    await userEvent.click(canvas.getByText('Users'))
    await expect(state).toHaveTextContent('false')
  }
}

export const TestDynamicRegistryUpdates: Story = {
  name: 'Test: Updates list reactively when Registry entries change',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const { navigationSelected, resetNavigation } = useCmsNavigation()
      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      const addAnalytics = (): void => {
        Registry.add({
          id: 'story-analytics',
          group: CmsNavigationGroup.top,
          priority: 90,
          data: { label: 'Analytics', icon: 'analytics' }
        })
      }

      const removeAnalytics = (): void => {
        Registry.remove('story-analytics')
      }

      return { addAnalytics, removeAnalytics }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="add-analytics"
          @click="addAnalytics"
        >
          Add Analytics
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="remove-analytics"
          @click="removeAnalytics"
        >
          Remove Analytics
        </button>
      </div>
      <CmsNavigation />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.queryByText('Analytics')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByTestId('add-analytics'))
    await waitFor(async () => {
      await expect(canvas.getByText('Analytics')).toBeInTheDocument()
    })

    await userEvent.click(canvas.getByTestId('remove-analytics'))
    await waitFor(async () => {
      await expect(canvas.queryByText('Analytics')).not.toBeInTheDocument()
    })
  }
}
