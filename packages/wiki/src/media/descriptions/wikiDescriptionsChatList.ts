import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatList component properties
 *
 * Описания свойств компонента ChatList
 */
export const wikiDescriptionsChatList: StorybookComponentsDescriptionItem = {
  name: 'ChatList',
  description: {
    en: 'List of conversations with a selected one.',
    ru: 'Список диалогов с выбранным диалогом.'
  },
  possibilities: {
    en: [
      'rows from `list`',
      'selected conversation with `v-model:selected`',
      'empty state with text or a slot',
      'shared row attributes (`itemAttrs`) and row slots'
    ],
    ru: [
      'строки из `list`',
      'выбранный диалог через `v-model:selected`',
      'пустое состояние с текстом или слотом',
      'общие атрибуты строк (`itemAttrs`) и слоты строк'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :list="[{ id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 }, { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' }]"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelectorAll('li').length).toBe(2)
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'ChatListSelected',
      name: {
        en: 'Selected conversation',
        ru: 'Выбранный диалог'
      },
      setup: `
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      const selected = ref('anna')

      return { list, selected }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" v-model:selected="selected"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ selected }}</span></div>
        </div>
      `,
      play: `
const buttons = canvasElement.querySelectorAll('.design-component li > *')
await userEvent.click(buttons[1] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('boris')
      `
    },
    {
      id: 'ChatListEventSelect',
      name: {
        en: 'Event: select',
        ru: 'Событие: select'
      },
      setup: `
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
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
const buttons = canvasElement.querySelectorAll('.design-component li > *')
await userEvent.click(buttons[0] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('anna')
      `
    },
    {
      id: 'ChatListSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      setup: `
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list">
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
            <span data-testid="after">Load more</span>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelectorAll('[data-testid="meta"]').length).toBe(3)
await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'ChatListTestEmpty',
      name: {
        en: 'Test: Empty list and disabled row',
        ru: 'Тест: Пустой список и отключённая строка'
      },
      setup: `
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[]"/>
          <DesignComponent :list="list"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]).toHaveTextContent('No conversations yet')
await expect(items[1]?.querySelectorAll('li > *')[2]).toBeDisabled()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatList'} type={'chatList'}/>

<StorybookDescriptions componentName={'ChatList'} type={'selected'}/>
<Canvas of={Component.ChatListSelected}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChatList'} type={'event.select'}/>
<Canvas of={Component.ChatListEventSelect}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'ChatList'} type={'slots'}/>
<Canvas of={Component.ChatListSlots}/>
    `
  },
  ai: {
    description: 'Semantic list of conversation rows with a selected one and an empty state.',
    render: `
<div :class="classDemo.item">
  <DesignComponent :list="[{ id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 }, { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' }]" selected="anna"/>
</div>
    `
  }
}
