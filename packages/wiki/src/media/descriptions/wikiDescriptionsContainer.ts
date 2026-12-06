import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Container component properties
 *
 * Описания свойств компонента Container
 */
export const wikiDescriptionsContainer: StorybookComponentsDescriptionItem = {
  name: 'Container',
  description: {
    en: 'A lightweight layout container for centering and constraining content width with configurable horizontal alignment and area context propagation.',
    ru: 'Легковесный компонент-контейнер для центрирования и ограничения ширины контента с настраиваемым горизонтальным выравниванием и передачей контекста области.'
  },
  possibilities: {
    en: [
      'horizontal alignment with align: left | center | right',
      'configurable width and horizontal padding via design tokens (width, paddingX)',
      'default slot for wrapping arbitrary content',
      'area context propagation through the area prop',
      'direct DOM element access via expose().elementHtml'
    ],
    ru: [
      'горизонтальное выравнивание через align: left | center | right',
      'настройка ширины и горизонтальных отступов через дизайн-токены (width, paddingX)',
      'слот default для оборачивания произвольного контента',
      'передача контекста области через свойство area',
      'прямой доступ к корневому DOM-элементу через expose().elementHtml'
    ]
  },
  import: [
    'import { ref } from \'vue\''
  ],
  render: `
    <DesignComponent v-bind="args">
      <p>
        Container helps keep content readable by limiting line length and controlling side spacing.
      </p>
      <p>
        Use it as a base layout wrapper for page sections, forms, and content blocks.
      </p>
    </DesignComponent>
  `,
  play: `
const containerElement = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(containerElement).toBeInTheDocument()
await expect(containerElement).toHaveTextContent('Container helps keep content readable')
  `,
  stories: [
    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ContainerTestAttrsAndExpose',
      name: {
        en: 'Test: Fallthrough attributes, nested containers and expose elementHtml',
        ru: 'Тест: Сквозные атрибуты, вложенные контейнеры и expose elementHtml'
      },
      components: ['Area'],
      propsName: ['align', 'area'],
      setup: `
      const containerReference = ref<{ elementHtml?: HTMLElement } | null>(null)
      const tagReport = ref<string>('uninspected')

      const inspectHost = () => {
        const hostElement = containerReference.value?.elementHtml
        tagReport.value = hostElement ? hostElement.tagName.toLowerCase() : 'undefined'
      }

      return {
        containerReference,
        tagReport,
        inspectHost
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="containerReference"
            area="outer"
            align="left"
            class="custom-container-class"
            style="--custom-container-marker: 1;"
            aria-label="Primary Container"
            data-testid="container-outer"
          >
            <DesignArea>
              <template #outer>
                <span data-testid="outer-area-value">outer</span>
              </template>
            </DesignArea>
            <DesignComponent area="inner" align="right" data-testid="container-inner">
              <DesignArea>
                <template #inner>
                  <span data-testid="inner-area-value">inner</span>
                </template>
              </DesignArea>
            </DesignComponent>
          </DesignComponent>
          <DesignComponent align="center" data-testid="container-center">
            Center container
          </DesignComponent>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="inspectHost">Inspect Host</button>
            <span data-testid="container-tag-report">{{ tagReport }}</span>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const outerElement = canvasElement.querySelector<HTMLElement>('[data-testid="container-outer"]')
const innerElement = canvasElement.querySelector<HTMLElement>('[data-testid="container-inner"]')
const centerElement = canvasElement.querySelector<HTMLElement>('[data-testid="container-center"]')

await expect(outerElement).toHaveClass('design-component')
await expect(outerElement).toHaveClass('design-component--align--left')
await expect(outerElement).toHaveClass('custom-container-class')
await expect(outerElement).toHaveAttribute('aria-label', 'Primary Container')
expect(outerElement?.style.getPropertyValue('--custom-container-marker').trim()).toBe('1')

await expect(innerElement).toHaveClass('design-component--align--right')
await expect(centerElement).toHaveClass('design-component--align--center')
await expect(canvasElement.querySelector('[data-testid="outer-area-value"]')).toHaveTextContent('outer')
await expect(canvasElement.querySelector('[data-testid="inner-area-value"]')).toHaveTextContent('inner')

await step('Inspect expose().elementHtml', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Inspect Host' }))
  await expect(canvasElement.querySelector('[data-testid="container-tag-report"]')).toHaveTextContent('div')
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Container'} type={'container'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args">
    Main content goes here.
  </DesignComponent>
</div>
    `,
    description: `
Layout wrapper used to constrain content width and manage horizontal spacing in a predictable way.
Supports alignment options (left, center, right), width and paddingX tokens, and area context propagation so page content keeps consistent rhythm across breakpoints.
Use as a foundational container around sections, forms, and text-heavy blocks to improve readability and layout consistency.
    `
  }
}
