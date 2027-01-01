import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for TableOfContents component properties
 *
 * Описания свойств компонента TableOfContents
 */
export const wikiDescriptionsTableOfContents: StorybookComponentsDescriptionItem = {
  name: 'TableOfContents',
  description: {
    en: 'Links to the headings of an article with the current one highlighted',
    ru: 'Ссылки на заголовки статьи с подсветкой текущего'
  },
  possibilities: {
    en: [
      'navigation landmark',
      'nesting levels',
      'following the page scroll',
      'controlled current heading',
      'skeleton state'
    ],
    ru: [
      'навигационный ориентир',
      'уровни вложенности',
      'отслеживание прокрутки',
      'управляемый текущий заголовок',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" label="Contents" :list="[{ id: 'start', label: 'How it began' }, { id: 'cost', label: 'What it cost', level: 2 }]"/>
      `,
  play: `
await expect(canvasElement.querySelector('nav')).toBeInTheDocument()
await expect(canvasElement.querySelectorAll('.design-component a')).toHaveLength(2)
      `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    {
      id: 'TableOfContentsSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent :list="[{ id: 'one', label: 'One' }]" observe-hide>
  <template #label>In this article</template>
  <template #item="{ label }">→ {{ label }}</template>
</DesignComponent>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__title')).toHaveTextContent('In this article')
await expect(canvasElement.querySelector('.design-component a')).toHaveTextContent('→ One')
      `
    },
    {
      id: 'TableOfContentsEventSelected',
      name: {
        en: 'Event update:selected',
        ru: 'Событие update:selected'
      },
      setup: `
const selected = ref('')
const onSelected = (id: string) => {
  selected.value = id
}
return { selected, onSelected }
      `,
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent :list="[{ id: 'one', label: 'One' }, { id: 'two', label: 'Two' }]" observe-hide @update:selected="onSelected"/>
<div class="wiki-storybook-card" data-testid="result">{{ selected }}</div>
</div>
      `,
      play: `
const canvas = within(canvasElement)
const link = canvas.getByRole('link', { name: 'Two' })
link.addEventListener('click', event => event.preventDefault())
await userEvent.click(link)
await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('two'))
await expect(link).toHaveAttribute('aria-current', 'location')
      `
    },
    {
      id: 'TableOfContentsTestSelected',
      name: {
        en: 'Test: Controlled heading and names',
        ru: 'Тест: управляемый заголовок и названия'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent :list="[{ id: 'one', label: 'One' }]" selected="one" observe-hide/>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('nav')).toHaveAttribute('aria-label', 'Table of contents')
await expect(canvasElement.querySelector('.design-component a')).toHaveAttribute('aria-current', 'location')
      `
    },
    {
      id: 'TableOfContentsTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent :list="[{ id: 'one', label: 'One' }]" observe-hide is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent :list="[{ id: 'one', label: 'One' }]" observe-hide/></div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'TableOfContents'} type={'tableOfContents'}/>

<StorybookDescriptions componentName={'TableOfContents'} type={'slots'}/>
<Canvas of={Component.TableOfContentsSlots}/>

<StorybookDescriptions componentName={'TableOfContents'} type={'event.updateSelected'}/>
<Canvas of={Component.TableOfContentsEventSelected}/>
    `
  },
  ai: {
    description: 'Links to the headings of an article with the current one highlighted'
  }
}
