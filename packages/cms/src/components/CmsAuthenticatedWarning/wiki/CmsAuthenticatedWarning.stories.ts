import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, within } from 'storybook/test'

import { cmsComponentList } from '../../../media/components/cmsComponentList'
import translateEn from '../../../media/translate/translate-en'

import CmsAuthenticatedWarning from './../CmsAuthenticatedWarning.vue'

ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
})

const meta = {
  title: '@dxtmisha (components)/cms/CmsAuthenticatedWarning - CMS already-authenticated warning',
  component: CmsAuthenticatedWarning,
  argTypes: {
    label: {
      control: 'text',
      description: 'Optional custom warning message overriding the default translation',
      table: { defaultValue: { summary: 'undefined' } }
    }
  }
} satisfies Meta<typeof CmsAuthenticatedWarning>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsAuthenticatedWarning },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>`
  })
}

export const TestDefaultRender: Story = {
  name: 'Test: Default localized warning and status semantics',
  render: () => ({
    components: { CmsAuthenticatedWarning },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')

    await expect(status).toBeInTheDocument()
    await expect(status).toHaveAttribute('aria-live', 'polite')
    await expect(status).toHaveTextContent(translateEn['cms-auth-already_authenticated'])
  }
}

export const TestCustomLabel: Story = {
  name: 'Test: Custom label override',
  args: {
    label: 'You are currently signed in. Sign out first to continue.'
  },
  render: args => ({
    components: { CmsAuthenticatedWarning },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')

    await expect(status).toBeInTheDocument()
    await expect(status).toHaveTextContent('You are currently signed in. Sign out first to continue.')
  }
}

export const TestEmptyLabelFallback: Story = {
  name: 'Test: Empty label falls back to default translation',
  args: {
    label: ''
  },
  render: args => ({
    components: { CmsAuthenticatedWarning },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')

    await expect(status).toBeInTheDocument()
    await expect(status).toHaveTextContent(translateEn['cms-auth-already_authenticated'])
  }
}
