import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, within } from 'storybook/test'

import { cmsComponentList } from '../../../media/components/cmsComponentList'
import translateEn from '../../../media/translate/translate-en'

import CmsThemeSwitch from './../CmsThemeSwitch.vue'

ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
})

const meta = {
  title: '@dxtmisha (components)/cms/CmsThemeSwitch - CMS color theme switcher',
  component: CmsThemeSwitch,
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disables theme switching controls',
      table: { defaultValue: { summary: 'false' } }
    }
  }
} satisfies Meta<typeof CmsThemeSwitch>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsThemeSwitch },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch v-bind="args" />
    </div>`
  })
}

export const TestSwitchModes: Story = {
  name: 'Test: Switches between Auto, Light, and Dark modes',
  render: () => ({
    components: { CmsThemeSwitch },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const autoTab = canvas.getByRole('tab', { name: translateEn['cms-theme-auto'] })
    const lightTab = canvas.getByRole('tab', { name: translateEn['cms-theme-light'] })
    const darkTab = canvas.getByRole('tab', { name: translateEn['cms-theme-dark'] })

    await expect(autoTab).toBeInTheDocument()
    await expect(lightTab).toBeInTheDocument()
    await expect(darkTab).toBeInTheDocument()

    await userEvent.click(darkTab)
    await expect(document.documentElement.classList.contains('d1-dark')).toBe(true)

    await userEvent.click(lightTab)
    await expect(document.documentElement.classList.contains('d1-dark')).toBe(false)

    await userEvent.click(autoTab)
  }
}

export const TestDisabled: Story = {
  name: 'Test: Disabled state',
  args: {
    disabled: true
  },
  render: args => ({
    components: { CmsThemeSwitch },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch v-bind="args" />
    </div>`
  })
}
