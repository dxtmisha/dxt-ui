import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, waitFor, within } from 'storybook/test'

import { CMS_DEFAULT_TITLE } from '../../../functions/initCms/initCmsGlobal'
import { cmsComponentList } from '../../../media/components/cmsComponentList'
import translateEn from '../../../media/translate/translate-en'

import CmsApp from './../CmsApp.vue'

ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
})

const meta = {
  title: '@dxtmisha (components)/cms/CmsApp - Master CMS entry point',
  component: CmsApp,
  // CmsApp declares no external props.
  argTypes: {}
} satisfies Meta<typeof CmsApp>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsApp },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp v-bind="args" />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.cms-app')
    await expect(root).not.toBeNull()
  }
}

export const TestUnauthenticatedView: Story = {
  name: 'Test: Renders authorization page when unauthenticated',
  render: () => ({
    components: { CmsApp },
    template: `<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await waitFor(async () => {
      await expect(canvasElement.querySelector('.cms-app')).not.toBeNull()
      await expect(canvasElement.querySelector('.cms-authorization-page')).not.toBeNull()
      await expect(canvas.getByText(CMS_DEFAULT_TITLE)).toBeInTheDocument()
      await expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()
    })
  }
}
