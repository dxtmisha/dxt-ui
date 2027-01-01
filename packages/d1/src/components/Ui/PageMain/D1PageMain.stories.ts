import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1PageMain from './D1PageMain.vue'
import { PageMainWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Area from '../Area/D1Area.vue'
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/PageMain',
  component: D1PageMain,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: PageMainWikiStorybook.getDescription()
      }
    }
  },
  argTypes: PageMainWikiStorybook.getWiki(),
  args: PageMainWikiStorybook.getValues()
} satisfies Meta<typeof D1PageMain>

export default meta

type Story = StoryObj<typeof meta>

export const PageMain: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1PageMain },
    setup: () => ({ args }),
    template: `
      <D1PageMain v-bind="args">
      <p>
        PageMain wraps primary page content inside a semantic main landmark with consistent global paddings and vertical gap.
      </p>
      <p>
        Use it when you need clean layout spacing without Page header or block chrome.
      </p>
    </D1PageMain>
    `
  }),
  play: async ({ canvasElement }) => {
    const pageMainElement = canvasElement.querySelector<HTMLElement>('.d1-pageMain')
    await expect(pageMainElement).toBeInTheDocument()
    await expect(pageMainElement?.tagName).toBe('MAIN')
    await expect(pageMainElement).toHaveTextContent('PageMain wraps primary page content')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const PageMainTestTagAreaAndExpose: Story = {
  name: 'Тест: Пользовательский тег, контекст area, сквозные атрибуты и expose elementHtml',
  render: () => ({
    components: { D1PageMain, D1Area },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1PageMain
            ref="pageMainReference"
            :tag="currentTag"
            :area="currentArea"
            class="custom-page-main-class"
            style="--custom-page-main-marker: 1;"
            aria-label="Primary Page Main"
            data-testid="page-main-primary"
          >
            <D1Area>
              <template #page>
                <span data-testid="page-main-area-value">page</span>
              </template>
              <template #content>
                <span data-testid="page-main-area-value">content</span>
              </template>
            </D1Area>
          </D1PageMain>
          <D1PageMain
            tag="div"
            area="secondary"
            data-testid="page-main-secondary"
          >
            <D1Area>
              <template #secondary>
                <span data-testid="page-main-secondary-area">secondary</span>
              </template>
            </D1Area>
          </D1PageMain>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="switchToSection">Switch Tag and Area</button>
            <button type="button" class="wiki-storybook-button" @click="inspectHost">Inspect Host</button>
            <span data-testid="page-main-tag-report">{{ tagReport }}</span>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const primaryElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-primary"]')
    const secondaryElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-secondary"]')

    await expect(primaryElement).toHaveClass('d1-pageMain')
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
  }
}
// :story-items [!] System label / Системная метка
