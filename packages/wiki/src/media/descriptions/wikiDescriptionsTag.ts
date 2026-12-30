import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Tag component properties
 *
 * Описания свойств компонента Tag
 */
export const wikiDescriptionsTag: StorybookComponentsDescriptionItem = {
  name: 'Tag',
  description: {
    en: 'Static inline status, promo, and category label with optional dot indicator, icon, and closable dismiss button',
    ru: 'Статическая строчная статусная, промо- и категорийная метка с опциональной точкой, иконкой и кнопкой закрытия'
  },
  possibilities: {
    en: [
      'renders inline labels with customizable root HTML tag',
      'supports decorative status dot and leading icon prop or slot',
      'optional closable dismiss button emitting the close event',
      'disabled, hide, and skeleton loading state support'
    ],
    ru: [
      'отрисовывает строчные метки с настраиваемым HTML-тегом',
      'поддерживает декоративную точку dot и ведущую иконку icon',
      'опциональная кнопка закрытия closable с событием close',
      'поддержка состояний disabled, hide и скелетона'
    ]
  },
  import: [
    'import { ref } from \'vue\''
  ],
  render: `
    <DesignComponent v-bind="args" label="In stock" />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(root).toHaveTextContent('In stock')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'TagDotAndIcon',
      name: {
        en: 'Dot and icon indicators',
        ru: 'Точка-индикатор и иконка'
      },
      propsName: ['dot', 'icon'],
      template: `
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <DesignComponent dot label="In stock" data-testid="tag-dot" />
          <DesignComponent icon="local_offer" label="-20% Sale" data-testid="tag-icon" />
          <DesignComponent tag="div" label="Block tag" data-testid="tag-div" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('tag-dot')).toHaveClass('design-component--dot')
await expect(canvas.getByTestId('tag-dot').querySelector('.design-component__indicator')).toHaveAttribute('aria-hidden', 'true')
await expect(canvas.getByTestId('tag-div').tagName).toBe('DIV')
      `
    },
    {
      id: 'TagClosable',
      name: {
        en: 'Closable tags and close event',
        ru: 'Закрываемые метки и событие close'
      },
      propsName: ['closable'],
      setup: `
      const tags = ref(['Organic', 'Free delivery', 'On sale'])
      const removed = ref('none')
      const onClose = (name: string) => {
        tags.value = tags.value.filter((item: string) => item !== name)
        removed.value = name
      }
      return { tags, removed, onClose }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <DesignComponent
              v-for="name in tags"
              :key="name"
              closable
              :label="name"
              :data-testid="'tag-' + name"
              @close="onClose(name)"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="tag-removed">{{ removed }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const closeButton = canvas.getByTestId('tag-Organic').querySelector('button') as HTMLButtonElement
await userEvent.click(closeButton)
await waitFor(async () => {
  await expect(canvas.getByTestId('tag-removed')).toHaveTextContent('Organic')
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'TagTestStates',
      name: {
        en: 'Test: Disabled and hide states',
        ru: 'Тест: состояния disabled и hide'
      },
      template: `
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <DesignComponent disabled closable label="Disabled" data-testid="tag-disabled" />
          <DesignComponent hide label="Hidden" data-testid="tag-hide" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('tag-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('tag-disabled').querySelector('button')).toBeDisabled()
await expect(canvas.getByTestId('tag-hide')).toHaveClass('design-component--hide')
await expect(canvas.getByTestId('tag-hide')).toHaveAttribute('aria-hidden', 'true')
      `
    },
    {
      id: 'TagTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton">
              <DesignComponent is-skeleton label="Loading" />
            </div>
          </DesignSkeleton>
          <div data-testid="ready">
            <DesignComponent label="Ready" />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Tag'} type={'tag'}/>

<StorybookDescriptions componentName={'Tag'} type={'dotAndIcon'}/>
<Canvas of={Component.TagDotAndIcon}/>

<StorybookDescriptions componentName={'Tag'} type={'closable'}/>
<Canvas of={Component.TagClosable}/>
    `,
    events: `
<StorybookDescriptions componentName={'Tag'} type={'event.close'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Tag'} type={'slot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent dot label="In stock" />
</div>
    `,
    description: 'Static inline status, promo, and category tag with optional dot indicator, icon, closable dismiss button, disabled, and hide states.'
  }
}
