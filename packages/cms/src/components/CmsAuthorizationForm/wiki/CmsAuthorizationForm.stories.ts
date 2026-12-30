import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, within } from 'storybook/test'

import { cmsComponentList } from '../../../media/components/cmsComponentList'
import translateEn from '../../../media/translate/translate-en'

import CmsAuthorizationForm from './../CmsAuthorizationForm.vue'

ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
})

const meta = {
  title: '@dxtmisha (components)/cms/CmsAuthorizationForm - CMS user authorization form',
  component: CmsAuthorizationForm,
  // CmsAuthorizationForm declares no external props.
  argTypes: {}
} satisfies Meta<typeof CmsAuthorizationForm>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsAuthorizationForm },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm v-bind="args" />
    </div>`
  })
}

export const TestDefaultRender: Story = {
  name: 'Test: Default render structure and labels',
  render: () => ({
    components: { CmsAuthorizationForm },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const form = canvasElement.querySelector('form')
    await expect(form).not.toBeNull()

    await expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()
    await expect(canvas.getByText(translateEn['cms-auth-description'])).toBeInTheDocument()

    const identifierInput = canvasElement.querySelector<HTMLInputElement>('input[name="identifier"]')
    const passwordInput = canvasElement.querySelector<HTMLInputElement>('input[name="password"]')
    const submitButton = canvas.getByRole('button', { name: translateEn['cms-auth-submit'] })
    const forgotPasswordLink = canvas.getByRole('button', { name: translateEn['cms-auth-forgot_password'] })

    await expect(identifierInput).not.toBeNull()
    await expect(identifierInput?.type).toBe('text')
    await expect(identifierInput?.autocomplete).toBe('username')
    await expect(identifierInput?.required).toBe(false)

    await expect(passwordInput).not.toBeNull()
    await expect(passwordInput?.type).toBe('password')
    await expect(passwordInput?.autocomplete).toBe('current-password')
    await expect(passwordInput?.required).toBe(false)

    await expect(submitButton).toBeInTheDocument()
    await expect(submitButton.getAttribute('type')).toBe('submit')
    await expect(forgotPasswordLink).toBeInTheDocument()
    await expect(forgotPasswordLink.tagName).toBe('A')
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
  }
}

export const TestEmptySubmitFocus: Story = {
  name: 'Test: Focuses first empty field on submit',
  render: () => ({
    components: { CmsAuthorizationForm },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const identifierInput = canvasElement.querySelector<HTMLInputElement>('input[name="identifier"]')
    const passwordInput = canvasElement.querySelector<HTMLInputElement>('input[name="password"]')
    const submitButton = canvas.getByRole('button', { name: translateEn['cms-auth-submit'] })

    await expect(identifierInput).not.toBeNull()
    await expect(passwordInput).not.toBeNull()

    await userEvent.click(submitButton)
    await expect(document.activeElement).toBe(identifierInput)

    if (identifierInput) {
      await userEvent.type(identifierInput, 'admin@example.com')
    }
    await userEvent.click(submitButton)
    await expect(document.activeElement).toBe(passwordInput)
  }
}

export const TestUserInput: Story = {
  name: 'Test: Accepts identifier and password input',
  render: () => ({
    components: { CmsAuthorizationForm },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const identifierInput = canvasElement.querySelector<HTMLInputElement>('input[name="identifier"]')
    const passwordInput = canvasElement.querySelector<HTMLInputElement>('input[name="password"]')

    await expect(identifierInput).not.toBeNull()
    await expect(passwordInput).not.toBeNull()

    if (identifierInput && passwordInput) {
      await userEvent.type(identifierInput, 'admin@example.com')
      await userEvent.type(passwordInput, 'secret123')

      await expect(identifierInput.value).toBe('admin@example.com')
      await expect(passwordInput.value).toBe('secret123')
    }
  }
}
