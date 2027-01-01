import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for NotificationList component properties
 *
 * Описания свойств компонента NotificationList
 */
export const wikiDescriptionsNotificationList: StorybookComponentsDescriptionItem = {
  name: 'NotificationList',
  description: {
    en: 'Notification centre with a headline and a read-all button.',
    ru: 'Центр уведомлений с заголовком и кнопкой «прочитать все».'
  },
  possibilities: {
    en: [
      'rows from `list`',
      'headline and read-all button, both can be hidden',
      'drops dismissed rows itself (`autoHide`)',
      'empty state with text or a slot',
      'shared row attributes (`itemAttrs`) and row slots'
    ],
    ru: [
      'строки из `list`',
      'заголовок и кнопка «прочитать все», их можно скрыть',
      'сам убирает закрытые строки (`autoHide`)',
      'пустое состояние с текстом или слотом',
      'общие атрибуты строк (`itemAttrs`) и слоты строк'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :list="[{ id: 1, headline: 'Order shipped', unread: true, removable: true }, { id: 2, headline: 'Payment received' }]"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component?.querySelectorAll('li').length).toBe(2)
await expect(component?.querySelector('.design-component__readAll')).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'NotificationListHeaderHide',
      name: {
        en: 'Header and read-all',
        ru: 'Шапка и «прочитать все»'
      },
      setup: `
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" header-hide/>
          <DesignComponent :list="list" read-all-hide/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]?.querySelector('.design-component__header')).not.toBeInTheDocument()
await expect(items[1]?.querySelector('.design-component__readAll')).not.toBeInTheDocument()
      `
    },
    {
      id: 'NotificationListAutoHide',
      name: {
        en: 'Auto hide',
        ru: 'Автоскрытие'
      },
      setup: `
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', removable: true }
      ]

      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" autoHide/>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('li [class*="__remove"]') as HTMLElement)
await expect(canvasElement.querySelector('.design-component')).toHaveTextContent('No notifications')
      `
    },
    {
      id: 'NotificationListEventSelect',
      name: {
        en: 'Event: select',
        ru: 'Событие: select'
      },
      setup: `
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onSelect = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onSelect }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" @select="onSelect"/>
          <div class="wiki-storybook-card">Opened: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('li [class*="__area"]') as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'NotificationListEventRemove',
      name: {
        en: 'Event: remove',
        ru: 'Событие: remove'
      },
      setup: `
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onRemove }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('li [class*="__remove"]') as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'NotificationListEventReadAll',
      name: {
        en: 'Event: readAll',
        ru: 'Событие: readAll'
      },
      setup: `
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onReadAll = () => {
        result.value = 'done'
      }

      return { list, result, onReadAll }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" @read-all="onReadAll"/>
          <div class="wiki-storybook-card">Read all: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('.design-component__readAll') as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('done')
      `
    },
    {
      id: 'NotificationListSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      setup: `
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list">
            <template #actions>
              <span data-testid="actions">Open</span>
            </template>
            <span data-testid="after">All notifications</span>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelectorAll('[data-testid="actions"]').length).toBe(2)
await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'NotificationListTestEmpty',
      name: {
        en: 'Test: Empty list',
        ru: 'Тест: Пустой список'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[]"/>
        </div>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveTextContent('No notifications')
await expect(component?.querySelector('.design-component__readAll')).not.toBeInTheDocument()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'NotificationList'} type={'notificationList'}/>

<StorybookDescriptions componentName={'NotificationList'} type={'headerHide'}/>
<Canvas of={Component.NotificationListHeaderHide}/>

<StorybookDescriptions componentName={'NotificationList'} type={'autoHide'}/>
<Canvas of={Component.NotificationListAutoHide}/>
    `,
    events: `
<StorybookDescriptions componentName={'NotificationList'} type={'event.select'}/>
<Canvas of={Component.NotificationListEventSelect}/>

<StorybookDescriptions componentName={'NotificationList'} type={'event.remove'}/>
<Canvas of={Component.NotificationListEventRemove}/>

<StorybookDescriptions componentName={'NotificationList'} type={'event.readAll'}/>
<Canvas of={Component.NotificationListEventReadAll}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'NotificationList'} type={'slots'}/>
<Canvas of={Component.NotificationListSlots}/>
    `
  },
  ai: {
    description: 'Notification centre with a headline, read-all button, dismissible rows and an empty state.',
    render: `
<div :class="classDemo.item">
  <DesignComponent :list="[{ id: 1, headline: 'Order shipped', unread: true, removable: true }, { id: 2, headline: 'Payment received' }]"/>
</div>
    `
  }
}
