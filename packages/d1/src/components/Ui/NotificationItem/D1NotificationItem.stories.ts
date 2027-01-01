import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1NotificationItem from './D1NotificationItem.vue'
import { NotificationItemWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/NotificationItem',
  component: D1NotificationItem,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: NotificationItemWikiStorybook.getDescription()
      }
    }
  },
  argTypes: NotificationItemWikiStorybook.getWiki(),
  args: NotificationItemWikiStorybook.getValues()
} satisfies Meta<typeof D1NotificationItem>

export default meta

type Story = StoryObj<typeof meta>

export const NotificationItem: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NotificationItem },
    setup: () => ({ args }),
    template: `
      <D1NotificationItem v-bind="args" headline="Order shipped" description="Order #4821 is on its way." time="5 min ago"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-notificationItem')
    await expect(component).toHaveTextContent('Order shipped')
    await expect(component?.querySelector('.d1-notificationItem__area')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const NotificationItemUnread: Story = {
  name: 'Не прочитано',
  render: () => ({
    components: { D1NotificationItem },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem icon="mail" headline="New" description="Unread notification." unread/>
          <D1NotificationItem icon="mail" headline="Old" description="Read notification."/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-notificationItem')
    await expect(items[0]).toHaveClass('d1-notificationItem--unread')
    await expect(items[1]).not.toHaveClass('d1-notificationItem--unread')
  }
}
export const NotificationItemAutoHide: Story = {
  name: 'Автоскрытие',
  render: () => ({
    components: { D1NotificationItem },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Dismiss me" removable autoHide/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationItem__remove') as HTMLElement)
    await expect(canvasElement.querySelector('.d1-notificationItem')).not.toBeInTheDocument()
  }
}
export const NotificationItemEventRemove: Story = {
  name: 'Событие: remove',
  render: () => ({
    components: { D1NotificationItem },
    setup() {
      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = String(id)
      }

      return { result, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem id="7" headline="Dismiss me" removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationItem__remove') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('7')
  }
}
export const NotificationItemSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1NotificationItem },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Invitation">
            <template #default>
              <span data-testid="description">Join the team</span>
            </template>
            <template #actions>
              <button type="button" class="wiki-storybook-button">Accept</button>
            </template>
          </D1NotificationItem>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="description"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.d1-notificationItem__actions button')).toHaveTextContent('Accept')
  }
}
export const NotificationItemTestStates: Story = {
  name: 'Тест: Отключённое и ссылка',
  render: () => ({
    components: { D1NotificationItem },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Disabled" disabled removable/>
          <D1NotificationItem headline="Link" href="#notification"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-notificationItem')
    await expect(items[0]?.querySelector('.d1-notificationItem__area')).toBeDisabled()
    await expect(items[1]?.querySelector('.d1-notificationItem__area')?.tagName).toBe('A')
  }
}
export const NotificationItemTestClick: Story = {
  name: 'Тест: Клик',
  render: () => ({
    components: { D1NotificationItem },
    setup() {
      const result = ref('')
      const onClick = () => {
        result.value = 'clicked'
      }

      return { result, onClick }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Open me" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationItem__area') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('clicked')
  }
}
// :story-items [!] System label / Системная метка
