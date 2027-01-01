import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatReactions component properties
 *
 * Описания свойств компонента ChatReactions
 */
export const wikiDescriptionsChatReactions: StorybookComponentsDescriptionItem = {
  name: 'ChatReactions',
  description: {
    en: 'Emoji reactions under a message with counters.',
    ru: 'Эмодзи-реакции под сообщением со счётчиками.'
  },
  possibilities: {
    en: [
      'reactions from `list` with counters and selected state',
      'reactions with a zero counter are hidden',
      'optional add button (`addable`)',
      '`select` and `add` events'
    ],
    ru: [
      'реакции из `list` со счётчиками и состоянием выбора',
      'реакции с нулевым счётчиком скрываются',
      'необязательная кнопка добавления (`addable`)',
      'события `select` и `add`'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelectorAll('.design-component__item').length).toBe(2)
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'ChatReactionsAddable',
      name: {
        en: 'Add button',
        ru: 'Кнопка добавления'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable/>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__add')).toBeInTheDocument()
      `
    },
    {
      id: 'ChatReactionsEventSelect',
      name: {
        en: 'Event: select',
        ru: 'Событие: select'
      },
      setup: `
      const result = ref('')
      const onSelect = (value: string, selected: boolean) => {
        result.value = \`\${value} \${selected}\`
      }

      return { result, onSelect }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" @select="onSelect"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component__item')
await userEvent.click(items[1] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('❤️ true')
      `
    },
    {
      id: 'ChatReactionsEventAdd',
      name: {
        en: 'Event: add',
        ru: 'Событие: add'
      },
      setup: `
      const count = ref(0)
      const onAdd = () => {
        count.value++
      }

      return { count, onAdd }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable @add="onAdd"/>
          <div class="wiki-storybook-card">Pressed: <span data-testid="result">{{ count }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelector('.design-component__add') as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'ChatReactionsSlots',
      name: {
        en: 'Slot',
        ru: 'Слот'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]">
            <span data-testid="slot">Who reacted</span>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="slot"]')).toBeInTheDocument()
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'ChatReactionsTestStates',
      name: {
        en: 'Test: Zero counter, disabled and empty list',
        ru: 'Тест: Нулевой счётчик, отключение и пустой список'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[{ value: '👍', count: 1 }, { value: '😢', count: 0 }]" addable disabled/>
          <DesignComponent :list="[]"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]?.querySelectorAll('.design-component__item').length).toBe(1)
await expect(items[0]?.querySelector('.design-component__add')).toBeDisabled()
await expect(items[1]?.querySelectorAll('.design-component__item').length ?? 0).toBe(0)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatReactions'} type={'chatReactions'}/>

<StorybookDescriptions componentName={'ChatReactions'} type={'addable'}/>
<Canvas of={Component.ChatReactionsAddable}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChatReactions'} type={'event.select'}/>
<Canvas of={Component.ChatReactionsEventSelect}/>

<StorybookDescriptions componentName={'ChatReactions'} type={'event.add'}/>
<Canvas of={Component.ChatReactionsEventAdd}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'ChatReactions'} type={'slots'}/>
<Canvas of={Component.ChatReactionsSlots}/>
    `
  },
  ai: {
    description: 'Row of emoji reactions with counters, toggle state and an optional add button.',
    render: `
<div :class="classDemo.item">
  <DesignComponent :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable/>
</div>
    `
  }
}
