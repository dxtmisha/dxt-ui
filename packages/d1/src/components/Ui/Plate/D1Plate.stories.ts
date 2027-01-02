import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Plate from './D1Plate.vue'
import { PlateWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { image1 } from '@dxtmisha/wiki/media'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Plate',
  component: D1Plate,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: PlateWikiStorybook.getDescription()
      }
    }
  },
  argTypes: PlateWikiStorybook.getWiki(),
  args: PlateWikiStorybook.getValues()
} satisfies Meta<typeof D1Plate>

export default meta

type Story = StoryObj<typeof meta>

export const Plate: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Plate },
    setup: () => ({ args }),
    template: `
      <D1Plate v-bind="args">
      <span>Plate content</span>
    </D1Plate>
    `
  }),
  play: async ({ canvasElement }) => {
    const plate = canvasElement.querySelector<HTMLElement>('.d1-plate')
    await expect(plate).toBeInTheDocument()
    await expect(plate?.tagName).toBe('DIV')
    await expect(plate).toHaveTextContent('Plate content')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const PlateOverImage: Story = {
  name: 'Содержимое поверх изображения',
  render: () => ({
    components: { D1Plate },
    setup() {
      return { image1 }
    },
    template: `
        
        <div
          :style="{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            boxSizing: 'border-box',
            minHeight: '320px',
            padding: '16px',
            background: 'url(' + image1 + ') center / cover'
          }"
        >
          <D1Plate data-testid="plate-caption">
            <span>Caption over the picture</span>
          </D1Plate>
          <D1Plate
            tag="footer"
            style="align-self: stretch; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;"
            data-testid="plate-bar"
          >
            <strong>Page title</strong>
            <span>© 2007 Company</span>
          </D1Plate>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const plates = canvasElement.querySelectorAll('.d1-plate')
    await expect(plates.length).toBe(2)

    const bar = canvasElement.querySelector<HTMLElement>('[data-testid="plate-bar"]')
    await expect(bar?.tagName).toBe('FOOTER')
    await expect(bar?.children.length).toBe(2)
    await expect(bar?.style.display).toBe('flex')
  }
}
export const PlateInverse: Story = {
  name: 'Инверсия',
  render: () => ({
    components: { D1Plate },
    setup() {
      return { image1 }
    },
    template: `
        
        <div
          :style="{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: '16px',
            boxSizing: 'border-box',
            minHeight: '240px',
            padding: '16px',
            background: 'url(' + image1 + ') center / cover'
          }"
        >
          <D1Plate>
            <span>Default</span>
          </D1Plate>
          <D1Plate inverse>
            <span>Inverse</span>
          </D1Plate>
        </div>
      
    `
  })
}
export const PlateTag: Story = {
  name: 'Корневой тег',
  render: () => ({
    components: { D1Plate },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Plate tag="header">
            <span>header</span>
          </D1Plate>
          <D1Plate tag="footer">
            <span>footer</span>
          </D1Plate>
          <D1Plate>
            <span>div</span>
          </D1Plate>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const plates = canvasElement.querySelectorAll('.d1-plate')
    await expect(Array.from(plates, plate => plate.tagName)).toEqual(['HEADER', 'FOOTER', 'DIV'])
  }
}
export const PlateTestTagAndAttributes: Story = {
  name: 'Тест: Запасные значения тега и слияние атрибутов',
  render: () => ({
    components: { D1Plate },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + attrs</div>
            <D1Plate
              tag="section"
              aria-label="Toolbar"
              class="custom-plate-class"
              style="min-height: 24px;"
              data-testid="plate-section"
            >
              <span>Section content</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <D1Plate tag="" data-testid="plate-empty-tag">
              <span>Empty tag fallback</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <D1Plate tag="   " data-testid="plate-blank-tag">
              <span>Blank tag fallback</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">tag with spaces</div>
            <D1Plate tag=" footer " data-testid="plate-trimmed-tag">
              <span>Trimmed footer</span>
            </D1Plate>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const section = canvasElement.querySelector<HTMLElement>('[data-testid="plate-section"]')
    await expect(section?.tagName).toBe('SECTION')
    await expect(section).toHaveAttribute('aria-label', 'Toolbar')
    await expect(section).toHaveClass('d1-plate')
    await expect(section).toHaveClass('custom-plate-class')
    await expect(section?.style.minHeight).toBe('24px')

    await expect(canvasElement.querySelector('[data-testid="plate-empty-tag"]')?.tagName).toBe('DIV')
    await expect(canvasElement.querySelector('[data-testid="plate-blank-tag"]')?.tagName).toBe('DIV')
    await expect(canvasElement.querySelector('[data-testid="plate-trimmed-tag"]')?.tagName).toBe('FOOTER')
  }
}
export const PlateTestContent: Story = {
  name: 'Тест: Пустое, длинное, многоязычное и интерактивное содержимое',
  render: () => ({
    components: { D1Plate },
    setup() {
      const count = ref(0)

      return { count }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Plate data-testid="plate-empty"/>
          <D1Plate data-testid="plate-long">
            SuperLongUnbrokenPlateContentWithoutSpaces1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ
          </D1Plate>
          <D1Plate data-testid="plate-multilingual">
            Học tiếng Việt — Привет мир — 🚀
          </D1Plate>
          <D1Plate data-testid="plate-interactive">
            <button type="button" class="wiki-storybook-button" @click="count++">Click me</button>
            <a href="#plate">Link</a>
            <span data-testid="plate-count">{{ count }}</span>
          </D1Plate>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    const empty = canvasElement.querySelector<HTMLElement>('[data-testid="plate-empty"]')
    await expect(empty?.textContent?.trim()).toBe('')

    const long = canvasElement.querySelector<HTMLElement>('[data-testid="plate-long"]')
    await expect(long?.scrollWidth).toBeLessThanOrEqual(long?.clientWidth ?? 0)

    const interactive = canvasElement.querySelector<HTMLElement>('[data-testid="plate-interactive"]')
    await expect(interactive?.children.length).toBe(3)

    await step('Content stays interactive', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Click me' }))
      await expect(canvas.getByTestId('plate-count')).toHaveTextContent('1')
    })
  }
}
// :story-items [!] System label / Системная метка
