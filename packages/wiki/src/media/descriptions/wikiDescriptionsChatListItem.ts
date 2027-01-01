import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatListItem component properties
 *
 * Описания свойств компонента ChatListItem
 */
export const wikiDescriptionsChatListItem: StorybookComponentsDescriptionItem = {
  name: 'ChatListItem',
  description: {
    en: 'One conversation row: avatar, name, last message, time and unread counter.',
    ru: 'Строка одного диалога: аватар, имя, последнее сообщение, время и счётчик непрочитанных.'
  },
  possibilities: {
    en: [
      'avatar from an address or attributes, initials without a picture',
      'unread counter and typing indicator',
      'selected, disabled and skeleton states',
      'button or link (`href`, `to`)'
    ],
    ru: [
      'аватар по адресу или набору атрибутов, инициалы без картинки',
      'счётчик непрочитанных и индикатор набора',
      'состояния выбора, отключения и скелетона',
      'кнопка или ссылка (`href`, `to`)'
    ]
  },
  render: `
    <DesignComponent v-bind="args" name="Anna" message="See you tomorrow!" time="12:30"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveTextContent('Anna')
await expect(component).toHaveTextContent('See you tomorrow!')
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'ChatListItemUnread',
      name: {
        en: 'Unread and typing',
        ru: 'Непрочитанные и набор текста'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent name="Boris" message="Invoice attached" time="11:02" :unread="3"/>
          <DesignComponent name="Chi" time="10:00" typing/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]).toHaveClass('design-component--unread')
await expect(items[0]).toHaveTextContent('3')
await expect(items[1]).toHaveClass('design-component--typing')
await expect(items[1]).toHaveTextContent('Typing')
      `
    },
    {
      id: 'ChatListItemSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent name="Anna" time="12:00">
            <template #default>
              <span data-testid="preview">Photo</span>
            </template>
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="preview"]')).toBeInTheDocument()
await expect(canvasElement.querySelector('[data-testid="meta"]')).toBeInTheDocument()
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'ChatListItemTestStates',
      name: {
        en: 'Test: Selected, disabled and link',
        ru: 'Тест: Выбранный, отключённый и ссылка'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent name="Selected" selected/>
          <DesignComponent name="Disabled" disabled/>
          <DesignComponent name="Link" href="#chat"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]).toHaveClass('design-component--selected')
await expect(items[1]).toBeDisabled()
await expect(items[2]?.tagName).toBe('A')
      `
    },
    {
      id: 'ChatListItemTestClick',
      name: {
        en: 'Test: Click',
        ru: 'Тест: Клик'
      },
      setup: `
      const count = ref(0)
      const onClick = () => {
        count.value++
      }

      return { count, onClick }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent name="Anna" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ count }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('.design-component') as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatListItem'} type={'chatListItem'}/>

<StorybookDescriptions componentName={'ChatListItem'} type={'unread'}/>
<Canvas of={Component.ChatListItemUnread}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'ChatListItem'} type={'slots'}/>
<Canvas of={Component.ChatListItemSlots}/>
    `
  },
  ai: {
    description: 'Clickable conversation row with avatar, name, last message, time, unread counter and typing state.',
    render: `
<div :class="classDemo.item">
  <DesignComponent name="Anna" message="See you tomorrow!" time="12:30" :unread="2"/>
</div>
    `
  }
}
