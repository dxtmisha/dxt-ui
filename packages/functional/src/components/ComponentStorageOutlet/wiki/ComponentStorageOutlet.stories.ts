import { defineComponent, h, ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { ComponentStorage } from '../../../classes/ComponentStorage'
import type { ConstrItem } from '../../../types/constructorTypes'

import ComponentStorageOutlet from '../ComponentStorageOutlet.vue'

import type { ComponentStorageOutletExpose } from '../types'

const DemoCard = /* #__PURE__ */ defineComponent({
  name: 'DemoCard',
  props: {
    title: { type: String, default: 'Registered Card' },
    description: { type: String, default: 'Resolved dynamically from ComponentStorage.' }
  },
  setup(cardProps, { expose, slots }) {
    expose({
      getTitle: () => cardProps.title
    })

    return () => h('div', { class: 'wiki-storybook-card' }, [
      h('div', { class: 'wiki-storybook-card__content' }, [
        slots.header
          ? h('div', { class: 'wiki-storybook-card__label' }, slots.header({ title: cardProps.title }))
          : h('div', { class: 'wiki-storybook-card__label' }, cardProps.title),
        h('div', { class: 'wiki-storybook-card__information' }, slots.default
          ? slots.default({ description: cardProps.description })
          : cardProps.description),
        slots.footer
          ? h('div', { class: 'wiki-storybook-card__actions' }, slots.footer({ status: 'ready' }))
          : null
      ])
    ])
  }
})

const DemoActionButton = /* #__PURE__ */ defineComponent({
  name: 'DemoActionButton',
  props: {
    label: { type: String, default: 'Default Action' }
  },
  setup(buttonProps, { expose }) {
    expose({
      getLabel: () => buttonProps.label
    })

    return () => h('button', {
      type: 'button',
      class: 'wiki-storybook-button'
    }, buttonProps.label)
  }
})

ComponentStorage.addList([
  {
    name: 'functional-demo-card',
    component: DemoCard,
    props: {
      title: 'ComponentStorage Card',
      description: 'Rendered via ComponentStorageOutlet without extra wrapper nodes.'
    }
  },
  {
    name: 'functional-demo-button',
    component: DemoActionButton,
    props: {
      label: 'Stored Button'
    }
  }
])

const meta = {
  title: '@dxtmisha (components)/functional/ComponentStorageOutlet - Dynamic component storage outlet',
  component: ComponentStorageOutlet,
  argTypes: {
    name: {
      control: 'select',
      options: [
        undefined,
        'functional-demo-card',
        'functional-demo-button',
        'unregistered-component'
      ],
      description: 'Registered component name in ComponentStorage',
      table: { defaultValue: { summary: 'undefined' } }
    },
    props: {
      control: 'object',
      description: 'Additional properties merged with defaults registered in ComponentStorage',
      table: { defaultValue: { summary: 'undefined' } }
    }
  }
} satisfies Meta<typeof ComponentStorageOutlet>

export default meta

type Story = StoryObj<typeof meta>

export const Component: Story = {
  args: {
    name: 'functional-demo-card'
  },
  render: args => ({
    components: { ComponentStorageOutlet },
    setup() {
      return { args }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet v-bind="args">
        <div class="wiki-storybook-dummy wiki-storybook-dummy--size--lg">Fallback slot content</div>
      </ComponentStorageOutlet>
    </div>`
  })
}

export const TestPropsAndAttrsMerge: Story = {
  name: 'Test: Merges stored defaults, props, attrs, and exposes getElement()',
  render: () => ({
    components: { ComponentStorageOutlet },
    setup() {
      const outletRef = ref<ComponentStorageOutletExpose<{ getLabel: () => string }>>()
      const clicks = ref(0)
      const resolvedLabel = ref('')

      const handleClick = (): void => {
        clicks.value += 1
        resolvedLabel.value = outletRef.value?.getElement()?.getLabel() ?? ''
      }

      return {
        outletRef,
        clicks,
        resolvedLabel,
        handleClick
      }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <ComponentStorageOutlet
        ref="outletRef"
        name="functional-demo-button"
        data-testid="outlet-action"
        :props="{ label: 'Trigger Outlet' }"
        @click="handleClick"
      />
      <div data-testid="outlet-result">Clicks: {{ clicks }} | Exposed: {{ resolvedLabel }}</div>
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('outlet-action')

    await expect(button).toHaveTextContent('Trigger Outlet')
    await userEvent.click(button)

    await waitFor(() => {
      expect(canvas.getByTestId('outlet-result')).toHaveTextContent('Clicks: 1 | Exposed: Trigger Outlet')
    })
  }
}

export const TestNamedAndScopedSlots: Story = {
  name: 'Test: Forwards default, named, and scoped slots',
  render: () => ({
    components: { ComponentStorageOutlet },
    setup() {
      const formatHeader = (slotProps: ConstrItem): string => `Scoped: ${String(slotProps.title)}`
      const formatFooter = (slotProps: ConstrItem): string => `Status: ${String(slotProps.status)}`

      return {
        formatHeader,
        formatFooter
      }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet
        name="functional-demo-card"
        :props="{ title: 'Profile Panel', description: 'Forwarded body' }"
      >
        <template #header="slotProps">
          <span data-testid="slot-header">{{ formatHeader(slotProps) }}</span>
        </template>
        <template #default="slotProps">
          <span data-testid="slot-default">{{ slotProps.description }}</span>
        </template>
        <template #footer="slotProps">
          <span data-testid="slot-footer">{{ formatFooter(slotProps) }}</span>
        </template>
      </ComponentStorageOutlet>
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('slot-header')).toHaveTextContent('Scoped: Profile Panel')
    await expect(canvas.getByTestId('slot-default')).toHaveTextContent('Forwarded body')
    await expect(canvas.getByTestId('slot-footer')).toHaveTextContent('Status: ready')
  }
}

export const TestFallbackSlot: Story = {
  name: 'Test: Renders default fallback slot when component is unregistered',
  render: () => ({
    components: { ComponentStorageOutlet },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet name="missing-component">
        <div data-testid="fallback-content">Fallback UI</div>
      </ComponentStorageOutlet>
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('fallback-content')).toHaveTextContent('Fallback UI')
  }
}

export const TestDynamicSwap: Story = {
  name: 'Test: Switches reactively between registered components and fallback',
  render: () => ({
    components: { ComponentStorageOutlet },
    setup() {
      const activeName = ref<string | undefined>('functional-demo-card')

      return { activeName }
    },
    template: `<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          @click="activeName = 'functional-demo-button'"
        >
          Show Button
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          @click="activeName = undefined"
        >
          Show Fallback
        </button>
      </div>

      <ComponentStorageOutlet :name="activeName">
        <div data-testid="swap-fallback">Empty Outlet</div>
      </ComponentStorageOutlet>
    </div>`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('ComponentStorage Card')).toBeInTheDocument()

    await userEvent.click(canvas.getByRole('button', { name: 'Show Button' }))
    await waitFor(() => {
      expect(canvas.getByRole('button', { name: 'Stored Button' })).toBeInTheDocument()
    })

    await userEvent.click(canvas.getByRole('button', { name: 'Show Fallback' }))
    await waitFor(() => {
      expect(canvas.getByTestId('swap-fallback')).toHaveTextContent('Empty Outlet')
    })
  }
}
