import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'
import { initCmsGlobal } from '../../../functions/initCms/initCmsGlobal'
import { cmsComponentList } from '../../../media/components/cmsComponentList'
import translateEn from '../../../media/translate/translate-en'

import CmsPasswordResetForm from './../CmsPasswordResetForm.vue'
import CmsPasswordResetFormStepConfirm from './../subcomponents/CmsPasswordResetFormStepConfirm.vue'
import CmsPasswordResetFormStepRequest from './../subcomponents/CmsPasswordResetFormStepRequest.vue'
import CmsPasswordResetFormStepSuccess from './../subcomponents/CmsPasswordResetFormStepSuccess.vue'
import CmsPasswordResetFormStepVerifyCode from './../subcomponents/CmsPasswordResetFormStepVerifyCode.vue'
import CmsPasswordResetFormStepVerifySent from './../subcomponents/CmsPasswordResetFormStepVerifySent.vue'
import CmsPasswordResetFormSubmitButton from './../subcomponents/CmsPasswordResetFormSubmitButton.vue'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import { CmsPasswordResetFormStep } from '../../../types/user/cmsPasswordResetFormTypes'

initCmsGlobal({
  [CmsGlobalKey.passwordResetSms]: true
})

ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
})

const meta = {
  title: '@dxtmisha (components)/cms/CmsPasswordResetForm - CMS password reset form',
  component: CmsPasswordResetForm,
  argTypes: {
    step: {
      control: 'select',
      options: ['request', 'verifySent', 'verifyCode', 'confirm', 'success'],
      description: 'Forces the displayed step; every change switches the slide.',
      table: { defaultValue: { summary: 'undefined' } }
    }
  }
} satisfies Meta<typeof CmsPasswordResetForm>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsPasswordResetForm },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm v-bind="args" />
    </div>`
  })
}

export const TestDefaultRender: Story = {
  name: 'Test: Default render structure and labels',
  render: () => ({
    components: { CmsPasswordResetForm },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const form = canvasElement.querySelector('form')
    await expect(form).not.toBeNull()

    await expect(canvas.getByText(translateEn['cms-password_reset-title'])).toBeInTheDocument()
    await expect(canvas.getByText(translateEn['cms-password_reset-description_request'])).toBeInTheDocument()

    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')
    const submitButton = canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_request'] })
    const haveCodeButton = canvas.getByRole('button', { name: translateEn['cms-password_reset-action_have_code'] })

    await expect(emailInput).not.toBeNull()
    await expect(emailInput?.type).toBe('email')
    await expect(emailInput?.autocomplete).toBe('email')
    await expect(emailInput?.required).toBe(false)

    await expect(submitButton).toBeInTheDocument()
    await expect(submitButton.getAttribute('type')).toBe('submit')
    await expect(haveCodeButton).toBeInTheDocument()
    await expect(haveCodeButton.tagName).toBe('A')
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
  }
}

export const TestChannelSwitch: Story = {
  name: 'Test: Switches between Email and SMS channels',
  render: () => ({
    components: { CmsPasswordResetForm },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')

    await expect(emailInput).not.toBeNull()
    if (emailInput) {
      await userEvent.type(emailInput, 'admin@example.com')
    }

    await userEvent.click(canvas.getByRole('tab', { name: translateEn['cms-password_reset-channel_sms'] }))
    await expect(canvasElement.querySelector('input[name="phone"]')).not.toBeNull()

    await userEvent.click(canvas.getByRole('tab', { name: translateEn['cms-password_reset-channel_email'] }))
    const restoredEmailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')
    await expect(restoredEmailInput?.value).toBe('admin@example.com')
  }
}

export const TestVerifyNavigationAndFocus: Story = {
  name: 'Test: Opens verify step and focuses empty field',
  render: () => ({
    components: { CmsPasswordResetForm },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submitRequestButton = canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_request'] })
    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')

    await userEvent.click(submitRequestButton)
    await expect(document.activeElement).toBe(emailInput)

    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_have_code'] }))
    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-description_verify_email'])).toBeInTheDocument()
      expect(canvasElement.querySelector<HTMLInputElement>('input[name="token"]')).not.toBeNull()
    })

    const tokenInput = canvasElement.querySelector<HTMLInputElement>('input[name="token"]')
    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_verify'] }))
    await expect(document.activeElement).toBe(tokenInput)

    await expect(canvas.queryByRole('tablist')).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_back'] }))
    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-description_request'])).toBeInTheDocument()
    })

    await userEvent.click(canvas.getByRole('tab', { name: translateEn['cms-password_reset-channel_sms'] }))
    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_have_code'] }))
    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-description_verify_sms'])).toBeInTheDocument()
      expect(canvasElement.querySelector('input[name="phone"]')).not.toBeNull()
      expect(canvasElement.querySelector('input[name="code"]')).not.toBeNull()
    })
  }
}

export const TestSubRequestStep: Story = {
  name: 'Test: Subcomponent CmsPasswordResetFormStepRequest',
  render: () => ({
    components: { CmsPasswordResetFormStepRequest },
    setup() {
      useCmsPasswordResetForm()
      const channel = useCmsPasswordResetFormChannel()
      const values = useCmsPasswordResetFormValues()
      channel.updatePasswordResetFormChannel('email')
      values.updatePasswordResetFormEmail('admin@example.com')
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepRequest />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')
    await expect(emailInput).not.toBeNull()
    await expect(emailInput?.value).toBe('admin@example.com')
  }
}

export const TestSubVerifySentStep: Story = {
  name: 'Test: Subcomponent CmsPasswordResetFormStepVerifySent',
  render: () => ({
    components: { CmsPasswordResetFormStepVerifySent },
    setup() {
      useCmsPasswordResetForm()
      const channel = useCmsPasswordResetFormChannel()
      const values = useCmsPasswordResetFormValues()
      channel.updatePasswordResetFormChannel('sms')
      values.updatePasswordResetFormPhone('+84901234567')
      values.updatePasswordResetFormCode('123456')
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepVerifySent />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status')).toBeInTheDocument()
    await expect(canvasElement.querySelector('input[name="phone"]')).toBeNull()
    await expect(canvasElement.querySelector('input[name="code"]')).not.toBeNull()
  }
}

export const TestSubVerifyCodeStep: Story = {
  name: 'Test: Subcomponent CmsPasswordResetFormStepVerifyCode',
  render: () => ({
    components: { CmsPasswordResetFormStepVerifyCode },
    setup() {
      useCmsPasswordResetForm()
      const channel = useCmsPasswordResetFormChannel()
      const values = useCmsPasswordResetFormValues()
      channel.updatePasswordResetFormChannel('sms')
      values.updatePasswordResetFormPhone('+84901234567')
      values.updatePasswordResetFormCode('123456')
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepVerifyCode />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('status')).toBeNull()
    await expect(canvasElement.querySelector('input[name="phone"]')).not.toBeNull()
    await expect(canvasElement.querySelector('input[name="code"]')).not.toBeNull()
  }
}

export const TestSubConfirmStep: Story = {
  name: 'Test: Subcomponent CmsPasswordResetFormStepConfirm',
  render: () => ({
    components: { CmsPasswordResetFormStepConfirm },
    setup() {
      useCmsPasswordResetForm()
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepConfirm />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[name="password"]')).not.toBeNull()
    await expect(canvasElement.querySelector('input[name="passwordConfirm"]')).not.toBeNull()
  }
}

export const TestStepProp: Story = {
  name: 'Test: Forced step',
  args: { step: CmsPasswordResetFormStep.confirm },
  render: args => ({
    components: { CmsPasswordResetForm },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm v-bind="args" />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('input[name="passwordConfirm"]')).not.toBeNull())
  }
}

export const TestSubSuccessStep: Story = {
  name: 'Test: Subcomponent CmsPasswordResetFormStepSuccess',
  render: () => ({
    components: { CmsPasswordResetFormStepSuccess },
    setup() {
      useCmsPasswordResetForm()
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepSuccess />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status')).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_back'] })).toBeInTheDocument()
  }
}

export const TestSubSubmitButton: Story = {
  name: 'Test: Subcomponent CmsPasswordResetFormSubmitButton',
  render: () => ({
    components: { CmsPasswordResetFormSubmitButton },
    setup() {
      useCmsPasswordResetForm()
      const step = useCmsPasswordResetFormStep()
      step.setPasswordResetFormStep(CmsPasswordResetFormStep.verifySent)
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormSubmitButton />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_verify'] })).toBeInTheDocument()
  }
}
