import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for NotificationItem component properties
 *
 * Описания свойств компонента NotificationItem
 */
export const wikiDescriptionsNotificationItem: StorybookComponentsDescriptionItem = {
  name: 'NotificationItem',
  description: {
    en: 'One notification: a clickable area, buttons and a dismiss button.',
    ru: 'Одно уведомление: кликабельная область, кнопки и кнопка закрытия.'
  },
  possibilities: {
    en: [
      'icon or avatar, headline, description and time',
      'unread state',
      'dismiss button (`removable`) and own buttons',
      'hides itself after the dismiss button (`autoHide`)',
      'button or link (`href`, `to`)'
    ],
    ru: [
      'значок или аватар, заголовок, описание и время',
      'состояние «не прочитано»',
      'кнопка закрытия (`removable`) и свои кнопки',
      'сам скрывается после кнопки закрытия (`autoHide`)',
      'кнопка или ссылка (`href`, `to`)'
    ]
  },
  render: `
    <DesignComponent v-bind="args" headline="Order shipped" description="Order #4821 is on its way." time="5 min ago"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveTextContent('Order shipped')
await expect(component?.querySelector('.design-component__area')).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'NotificationItemUnread',
      name: {
        en: 'Unread',
        ru: 'Не прочитано'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent icon="mail" headline="New" description="Unread notification." unread/>
          <DesignComponent icon="mail" headline="Old" description="Read notification."/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]).toHaveClass('design-component--unread')
await expect(items[1]).not.toHaveClass('design-component--unread')
      `
    },
    {
      id: 'NotificationItemAutoHide',
      name: {
        en: 'Auto hide',
        ru: 'Автоскрытие'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent headline="Dismiss me" removable autoHide/>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('.design-component__remove') as HTMLElement)
await expect(canvasElement.querySelector('.design-component')).not.toBeInTheDocument()
      `
    },
    {
      id: 'NotificationItemEventRemove',
      name: {
        en: 'Event: remove',
        ru: 'Событие: remove'
      },
      setup: `
      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = String(id)
      }

      return { result, onRemove }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent id="7" headline="Dismiss me" removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('.design-component__remove') as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('7')
      `
    },
    {
      id: 'NotificationItemSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent headline="Invitation">
            <template #default>
              <span data-testid="description">Join the team</span>
            </template>
            <template #actions>
              <button type="button" class="wiki-storybook-button">Accept</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="description"]')).toBeInTheDocument()
await expect(canvasElement.querySelector('.design-component__actions button')).toHaveTextContent('Accept')
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'NotificationItemTestStates',
      name: {
        en: 'Test: Disabled and link',
        ru: 'Тест: Отключённое и ссылка'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent headline="Disabled" disabled removable/>
          <DesignComponent headline="Link" href="#notification"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]?.querySelector('.design-component__area')).toBeDisabled()
await expect(items[1]?.querySelector('.design-component__area')?.tagName).toBe('A')
      `
    },
    {
      id: 'NotificationItemTestClick',
      name: {
        en: 'Test: Click',
        ru: 'Тест: Клик'
      },
      setup: `
      const result = ref('')
      const onClick = () => {
        result.value = 'clicked'
      }

      return { result, onClick }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent headline="Open me" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('.design-component__area') as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('clicked')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'NotificationItem'} type={'notificationItem'}/>

<StorybookDescriptions componentName={'NotificationItem'} type={'unread'}/>
<Canvas of={Component.NotificationItemUnread}/>

<StorybookDescriptions componentName={'NotificationItem'} type={'autoHide'}/>
<Canvas of={Component.NotificationItemAutoHide}/>
    `,
    events: `
<StorybookDescriptions componentName={'NotificationItem'} type={'event.remove'}/>
<Canvas of={Component.NotificationItemEventRemove}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'NotificationItem'} type={'slots'}/>
<Canvas of={Component.NotificationItemSlots}/>
    `
  },
  ai: {
    description: 'Notification row with icon or avatar, headline, description, time, unread mark, own buttons and a dismiss button.',
    render: `
<div :class="classDemo.item">
  <DesignComponent icon="notifications" headline="Order shipped" description="It is on its way." unread removable/>
</div>
    `
  }
}
