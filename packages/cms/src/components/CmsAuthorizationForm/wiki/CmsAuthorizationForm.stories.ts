import type { Meta, StoryObj } from '@storybook/vue3-vite'

import CmsAuthorizationForm from './../CmsAuthorizationForm.vue'

const meta = {
  title: '@dxtmisha/cms/CmsAuthorizationForm',
  component: CmsAuthorizationForm
} satisfies Meta<typeof CmsAuthorizationForm>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  render: args => ({
    components: { CmsAuthorizationForm },
    setup() {
      return { args }
    },
    template: `<div>
      <CmsAuthorizationForm v-bind="args" />
    </div>`
  })
}
