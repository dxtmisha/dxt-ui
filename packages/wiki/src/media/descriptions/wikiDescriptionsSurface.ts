import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Surface component properties
 *
 * Описания свойств компонента Surface
 */
export const wikiDescriptionsSurface: StorybookComponentsDescriptionItem = {
  name: 'Surface',
  description: {
    en: 'A panel container with an optional Cell-based header for title, caption, icon, and description alongside default body content',
    ru: 'Контейнер-панель с опциональной шапкой на основе Cell для заголовка, подписи, иконки и описания и основным содержимым в слоте default'
  },
  possibilities: {
    en: [
      'integrated Cell header with label, caption, description, and icons',
      'forwarding of all Cell slots (label, description, caption, trailing, body)',
      'zero-overhead minimal panel mode when only default slot is provided',
      'configurable root HTML tag and custom Cell attributes via cellAttrs'
    ],
    ru: [
      'встроенная шапка Cell с меткой, подписью, описанием и иконками',
      'проброс всех слотов Cell (label, description, caption, trailing, body)',
      'минималистичный режим без рендера Cell при наличии только слота default',
      'настраиваемый корневой HTML-тег и передача свойств Cell через cellAttrs'
    ]
  },
  render: `
      <DesignComponent v-bind="args">
        <p>
          The Surface component provides a clean panel container with an optional Cell header and main content area.
        </p>
      </DesignComponent>
    `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'SurfaceBasic',
      name: {
        en: 'Basic anatomy',
        ru: 'Базовая структура'
      },
      propsName: ['label', 'caption', 'description', 'icon', 'iconTrailing'],
      template: `
        <DesignComponent
          label="Account Settings"
          caption="Updated"
          description="Manage your personal details and security preferences."
          icon="settings"
          icon-trailing="chevron_right"
        >
          <p>Welcome to your profile overview. Here you can update your name, bio, and contact information.</p>
        </DesignComponent>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelector('.design-component__head')).toBeInTheDocument()
await expect(component).toHaveTextContent('Account Settings')
await expect(component).toHaveTextContent('Updated')
await expect(component).toHaveTextContent('Manage your personal details and security preferences.')
await expect(component).toHaveTextContent('Welcome to your profile overview.')
      `
    },
    {
      id: 'SurfaceSlots',
      name: {
        en: 'Slots usage',
        ru: 'Использование слотов'
      },
      template: `
        <DesignComponent>
          <template #label>
            <span data-testid="surface-label-slot">Label slot</span>
          </template>
          <template #caption>
            <span data-testid="surface-caption-slot">Caption slot</span>
          </template>
          <template #description>
            <span data-testid="surface-description-slot">Description slot</span>
          </template>
          <template #trailing>
            <span data-testid="surface-trailing-slot">Trailing slot</span>
          </template>
          <template #body>
            <span data-testid="surface-cell-body-slot">Cell body slot</span>
          </template>
          <template #default>
            <div data-testid="surface-default-slot">Default content slot</div>
          </template>
        </DesignComponent>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component?.querySelector('[data-testid="surface-label-slot"]')).toHaveTextContent('Label slot')
await expect(component?.querySelector('[data-testid="surface-caption-slot"]')).toHaveTextContent('Caption slot')
await expect(component?.querySelector('[data-testid="surface-description-slot"]')).toHaveTextContent('Description slot')
await expect(component?.querySelector('[data-testid="surface-trailing-slot"]')).toHaveTextContent('Trailing slot')
await expect(component?.querySelector('[data-testid="surface-cell-body-slot"]')).toHaveTextContent('Cell body slot')
await expect(component?.querySelector('[data-testid="surface-default-slot"]')).toHaveTextContent('Default content slot')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor Props Only)
    // =========================================================================
    {
      id: 'SurfaceTestPropsAndCellAttrs',
      name: {
        en: 'Test: Semantic tag, icon props, cellAttrs, numeric zero and minimal mode',
        ru: 'Тест: Семантический тег, свойства иконок, cellAttrs, числовой ноль и минимальный режим'
      },
      propsName: [
        'tag',
        'label',
        'labelId',
        'description',
        'descriptionId',
        'caption',
        'captionDecorative',
        'icon',
        'selected',
        'iconTurn',
        'iconHide',
        'iconDir',
        'iconPalette',
        'iconAttrs',
        'iconTrailing',
        'iconTrailingTurnOnly',
        'iconTrailingDirOnly',
        'iconTrailingPalette',
        'cellAttrs'
      ],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + icon props + cellAttrs + IDs</div>
            <DesignComponent
              data-testid="surface-semantic"
              tag="section"
              label="Explicit IDs"
              label-id="wiki-surface-lbl-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-surface-desc-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-surface-icon': 'ok' }"
              icon-trailing="chevron_right"
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
              :cell-attrs="{ class: 'wiki-custom-surface-cell', dynamic: true }"
            >
              <span>Body text</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">minimal + numeric 0</div>
            <DesignComponent data-testid="surface-minimal" class="wiki-custom-surface">
              <span>Only default content</span>
            </DesignComponent>
            <DesignComponent
              data-testid="surface-zero"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      `,
      play: `
await waitFor(() => {
  const semantic = canvasElement.querySelector('[data-testid="surface-semantic"]')
  expect(semantic?.tagName).toBe('SECTION')
  expect(semantic?.querySelector('#wiki-surface-lbl-id')).toHaveTextContent('Explicit IDs')
  expect(semantic?.querySelector('#wiki-surface-desc-id')).toHaveTextContent('Explicit description ID')
  expect(semantic?.querySelector('.design-component__head')).toHaveClass('wiki-custom-surface-cell')
  expect(semantic?.querySelector('[data-surface-icon="ok"]')).toBeInTheDocument()

  const minimal = canvasElement.querySelector('[data-testid="surface-minimal"]')
  expect(minimal).toHaveClass('wiki-custom-surface')
  expect(minimal?.querySelector('.design-component__head')).toBeNull()
  expect(minimal).toHaveTextContent('Only default content')

  const zeroSurface = canvasElement.querySelector('[data-testid="surface-zero"]')
  expect(zeroSurface?.querySelector('.design-component__head')).toBeInTheDocument()
  expect(zeroSurface).toHaveTextContent('0')
})
      `
    }
  ],
  documentation: {
    body: `
<Story of={Component.Surface}/>
<Controls />

<StorybookDescriptions componentName={'Surface'} type={'surface'}/>
<Canvas of={Component.SurfaceBasic}/>
`,
    slots: `
<Canvas of={Component.SurfaceSlots}/>
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
<StorybookDescriptions componentName={'Slot'} type={'caption'}/>
<StorybookDescriptions componentName={'Slot'} type={'trailing'}/>
<StorybookDescriptions componentName={'Slot'} type={'body'}/>
`
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args">
    Main panel content goes here.
  </DesignComponent>
</div>
    `,
    description: `
Panel container component with an optional Cell-based header (label, caption, description, icon, iconTrailing) and a default slot for the main panel content.
Supports forwarding all Cell slots (label mapped to Cell default, description, caption, trailing, body), polymorphic root HTML tag, and cellAttrs customization.
    `
  }
}
