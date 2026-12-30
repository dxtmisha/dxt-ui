import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { initCmsGlobal } from '../../../functions/initCms/initCmsGlobal'
import { cmsComponentList } from '../../../media/components/cmsComponentList'
import translateEn from '../../../media/translate/translate-en'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import { CmsAuthorizationMode } from '../types'
import CmsAuthorization from './../CmsAuthorization.vue'

initCmsGlobal({
  [CmsGlobalKey.passwordResetSms]: true
})

ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
})

const meta = {
  title: '@dxtmisha (components)/cms/CmsAuthorization - Combined CMS authentication flow',
  component: CmsAuthorization,
  argTypes: {
    mode: {
      control: 'select',
      options: [undefined, CmsAuthorizationMode.authorization, CmsAuthorizationMode.passwordReset],
      description: 'Active view mode (authorization or passwordReset)',
      table: { defaultValue: { summary: 'undefined' } }
    }
  }
} satisfies Meta<typeof CmsAuthorization>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsAuthorization },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization v-bind="args" />
    </div>`
  })
}

export const TestSwitchFlow: Story = {
  name: 'Test: Switches between authorization and password reset views',
  render: () => ({
    components: { CmsAuthorization },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()

    const forgotPasswordLink = canvas.getByRole('button', { name: translateEn['cms-auth-forgot_password'] })
    await userEvent.click(forgotPasswordLink)

    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-title'])).toBeInTheDocument()
    })

    const backLink = canvas.getByRole('button', { name: translateEn['cms-password_reset-action_back'] })
    await userEvent.click(backLink)

    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()
    })
  }
}

export const TestPasswordResetMode: Story = {
  name: 'Test: Starts in passwordReset mode via prop',
  args: {
    mode: CmsAuthorizationMode.passwordReset
  },
  render: args => ({
    components: { CmsAuthorization },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization v-bind="args" />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-title'])).toBeInTheDocument()
    })
  }
}
