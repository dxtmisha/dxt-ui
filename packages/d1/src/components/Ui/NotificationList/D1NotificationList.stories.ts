import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1NotificationList from './D1NotificationList.vue'
import { NotificationListWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/NotificationList',
  component: D1NotificationList,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: NotificationListWikiStorybook.getDescription()
      }
    }
  },
  argTypes: NotificationListWikiStorybook.getWiki(),
  args: NotificationListWikiStorybook.getValues()
} satisfies Meta<typeof D1NotificationList>

export default meta

type Story = StoryObj<typeof meta>

export const NotificationList: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NotificationList },
    setup: () => ({ args }),
    template: `
      <D1NotificationList v-bind="args" :list="[{ id: 1, headline: 'Order shipped', unread: true, removable: true }, { id: 2, headline: 'Payment received' }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-notificationList')
    await expect(component?.querySelectorAll('li').length).toBe(2)
    await expect(component?.querySelector('.d1-notificationList__readAll')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const NotificationListHeaderHide: Story = {
  name: 'Шапка и «прочитать все»',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" header-hide/>
          <D1NotificationList :list="list" read-all-hide/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-notificationList')
    await expect(items[0]?.querySelector('.d1-notificationList__header')).not.toBeInTheDocument()
    await expect(items[1]?.querySelector('.d1-notificationList__readAll')).not.toBeInTheDocument()
  }
}
export const NotificationListAutoHide: Story = {
  name: 'Автоскрытие',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', removable: true }
      ]

      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" autoHide/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('li [class*="__remove"]') as HTMLElement)
    await expect(canvasElement.querySelector('.d1-notificationList')).toHaveTextContent('No notifications')
  }
}
export const NotificationListEventSelect: Story = {
  name: 'Событие: select',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onSelect = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onSelect }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @select="onSelect"/>
          <div class="wiki-storybook-card">Opened: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('li [class*="__area"]') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const NotificationListEventRemove: Story = {
  name: 'Событие: remove',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('li [class*="__remove"]') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const NotificationListEventReadAll: Story = {
  name: 'Событие: readAll',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onReadAll = () => {
        result.value = 'done'
      }

      return { list, result, onReadAll }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @read-all="onReadAll"/>
          <div class="wiki-storybook-card">Read all: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationList__readAll') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('done')
  }
}
export const NotificationListSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list">
            <template #actions>
              <span data-testid="actions">Open</span>
            </template>
            <span data-testid="after">All notifications</span>
          </D1NotificationList>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="actions"]').length).toBe(2)
    await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
  }
}
export const NotificationListTestEmpty: Story = {
  name: 'Тест: Пустой список',
  render: () => ({
    components: { D1NotificationList },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="[]"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-notificationList')
    await expect(component).toHaveTextContent('No notifications')
    await expect(component?.querySelector('.d1-notificationList__readAll')).not.toBeInTheDocument()
  }
}
// :story-items [!] System label / Системная метка
