import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for PageMain component properties
 *
 * Описания свойств компонента PageMain
 */
export const wikiDescriptionsPageMain: StorybookComponentsDescriptionItem = {
  name: 'PageMain',
  description: {
    en: 'A lightweight semantic main layout container with global padding/gap design tokens, default slot projection, and area context propagation.',
    ru: 'Лёгкий семантический контейнер main с глобальными отступами из дизайн-токенов, слотом по умолчанию и передачей контекста области.'
  },
  possibilities: {
    en: [
      'semantic root element (<main> by default) customizable via tag prop',
      'global adaptive spacing via paddingX, paddingY, and gap design tokens',
      'default slot for wrapping arbitrary page content',
      'reactive area context propagation through the area prop (defaults to page)',
      'direct DOM element access via expose().elementHtml'
    ],
    ru: [
      'семантический корневой тег (<main> по умолчанию) с настройкой через свойство tag',
      'глобальные адаптивные отступы через дизайн-токены paddingX, paddingY и gap',
      'слот default для произвольного содержимого страницы',
      'реактивная передача контекста области через свойство area (по умолчанию page)',
      'прямой доступ к корневому DOM-элементу через expose().elementHtml'
    ]
  },
  import: [
    'import { ref } from \'vue\''
  ],
  render: `
    <DesignComponent v-bind="args">
      <p>
        PageMain wraps primary page content inside a semantic main landmark with consistent global paddings and vertical gap.
      </p>
      <p>
        Use it when you need clean layout spacing without Page header or block chrome.
      </p>
    </DesignComponent>
  `,
  play: `
const pageMainElement = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(pageMainElement).toBeInTheDocument()
await expect(pageMainElement?.tagName).toBe('MAIN')
await expect(pageMainElement).toHaveTextContent('PageMain wraps primary page content')
  `,
  stories: [
    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'PageMainTestTagAreaAndExpose',
      name: {
        en: 'Test: Custom tag, area context, fallthrough attrs and expose elementHtml',
        ru: 'Тест: Пользовательский тег, контекст area, сквозные атрибуты и expose elementHtml'
      },
      components: ['Area'],
      propsName: ['tag', 'area'],
      setup: `
      const pageMainReference = ref<{ elementHtml?: HTMLElement } | null>(null)
      const currentTag = ref<string>('main')
      const currentArea = ref<string>('page')
      const tagReport = ref<string>('uninspected')

      const switchToSection = () => {
        currentTag.value = 'section'
        currentArea.value = 'content'
      }

      const inspectHost = () => {
        const hostElement = pageMainReference.value?.elementHtml
        tagReport.value = hostElement ? hostElement.tagName.toLowerCase() : 'undefined'
      }

      return {
        pageMainReference,
        currentTag,
        currentArea,
        tagReport,
        switchToSection,
        inspectHost
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="pageMainReference"
            :tag="currentTag"
            :area="currentArea"
            class="custom-page-main-class"
            style="--custom-page-main-marker: 1;"
            aria-label="Primary Page Main"
            data-testid="page-main-primary"
          >
            <DesignArea>
              <template #page>
                <span data-testid="page-main-area-value">page</span>
              </template>
              <template #content>
                <span data-testid="page-main-area-value">content</span>
              </template>
            </DesignArea>
          </DesignComponent>
          <DesignComponent
            tag="div"
            area="secondary"
            data-testid="page-main-secondary"
          >
            <DesignArea>
              <template #secondary>
                <span data-testid="page-main-secondary-area">secondary</span>
              </template>
            </DesignArea>
          </DesignComponent>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="switchToSection">Switch Tag and Area</button>
            <button type="button" class="wiki-storybook-button" @click="inspectHost">Inspect Host</button>
            <span data-testid="page-main-tag-report">{{ tagReport }}</span>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const primaryElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-primary"]')
const secondaryElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-secondary"]')

await expect(primaryElement).toHaveClass('design-component')
await expect(primaryElement).toHaveClass('custom-page-main-class')
await expect(primaryElement).toHaveAttribute('aria-label', 'Primary Page Main')
await expect(primaryElement?.tagName).toBe('MAIN')
await expect(primaryElement?.style.getPropertyValue('--custom-page-main-marker').trim()).toBe('1')
await expect(canvasElement.querySelector('[data-testid="page-main-area-value"]')).toHaveTextContent('page')

await expect(secondaryElement?.tagName).toBe('DIV')
await expect(canvasElement.querySelector('[data-testid="page-main-secondary-area"]')).toHaveTextContent('secondary')

await step('Inspect initial expose().elementHtml', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Inspect Host' }))
  await expect(canvasElement.querySelector('[data-testid="page-main-tag-report"]')).toHaveTextContent('main')
})

await step('Switch tag and area reactively', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Switch Tag and Area' }))
  await waitFor(async () => {
    const updatedElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-primary"]')
    await expect(updatedElement?.tagName).toBe('SECTION')
    await expect(canvasElement.querySelector('[data-testid="page-main-area-value"]')).toHaveTextContent('content')
  })
  await userEvent.click(canvas.getByRole('button', { name: 'Inspect Host' }))
  await expect(canvasElement.querySelector('[data-testid="page-main-tag-report"]')).toHaveTextContent('section')
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'PageMain'} type={'pageMain'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args">
    Main page content goes here.
  </DesignComponent>
</div>
    `,
    description: `
Lightweight semantic <main> layout wrapper that applies global adaptive horizontal/vertical paddings (paddingX, paddingY) and vertical gap, projects content through the default slot, and propagates the layout area context (defaults to "page").
Use as a clean page-level <main> container when you need design-system spacing without the header, headline, and description structure of Page.
    `
  }
}
