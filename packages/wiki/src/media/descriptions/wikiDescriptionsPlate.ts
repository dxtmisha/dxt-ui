import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Plate component properties
 *
 * Описания свойств компонента Plate
 */
export const wikiDescriptionsPlate: StorybookComponentsDescriptionItem = {
  name: 'Plate',
  description: {
    en: 'A backing for content placed over images',
    ru: 'Подложка для содержимого поверх изображений'
  },
  possibilities: {
    en: [
      'any content through the default slot',
      'content projected without inner wrappers',
      'appearance set by design tokens',
      'configurable root tag'
    ],
    ru: [
      'любое содержимое через слот по умолчанию',
      'содержимое выводится без внутренних обёрток',
      'внешний вид задаётся дизайн-токенами',
      'настраиваемый корневой тег'
    ]
  },
  render: `
    <DesignComponent v-bind="args">
      <span>Plate content</span>
    </DesignComponent>
  `,
  play: `
const plate = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(plate).toBeInTheDocument()
await expect(plate?.tagName).toBe('DIV')
await expect(plate).toHaveTextContent('Plate content')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import { image1 } from \'@dxtmisha/wiki/media\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'PlateOverImage',
      name: {
        en: 'Content over an image',
        ru: 'Содержимое поверх изображения'
      },
      setup: `
return { image1 }
      `,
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
          <DesignComponent data-testid="plate-caption">
            <span>Caption over the picture</span>
          </DesignComponent>
          <DesignComponent
            tag="footer"
            style="align-self: stretch; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;"
            data-testid="plate-bar"
          >
            <strong>Page title</strong>
            <span>© 2007 Company</span>
          </DesignComponent>
        </div>
      `,
      play: `
const plates = canvasElement.querySelectorAll('.design-component')
await expect(plates.length).toBe(2)

const bar = canvasElement.querySelector<HTMLElement>('[data-testid="plate-bar"]')
await expect(bar?.tagName).toBe('FOOTER')
await expect(bar?.children.length).toBe(2)
await expect(bar?.style.display).toBe('flex')
      `
    },
    {
      id: 'PlateInverse',
      name: {
        en: 'Inverse',
        ru: 'Инверсия'
      },
      propsName: ['inverse'],
      setup: `
return { image1 }
      `,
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
          <DesignComponent>
            <span>Default</span>
          </DesignComponent>
          <DesignComponent inverse>
            <span>Inverse</span>
          </DesignComponent>
        </div>
      `
    },
    {
      id: 'PlateTag',
      name: {
        en: 'Root tag',
        ru: 'Корневой тег'
      },
      propsName: ['tag'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent tag="header">
            <span>header</span>
          </DesignComponent>
          <DesignComponent tag="footer">
            <span>footer</span>
          </DesignComponent>
          <DesignComponent>
            <span>div</span>
          </DesignComponent>
        </div>
      `,
      play: `
const plates = canvasElement.querySelectorAll('.design-component')
await expect(Array.from(plates, plate => plate.tagName)).toEqual(['HEADER', 'FOOTER', 'DIV'])
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'PlateTestTagAndAttributes',
      name: {
        en: 'Test: Tag fallbacks and attribute merging',
        ru: 'Тест: Запасные значения тега и слияние атрибутов'
      },
      propsName: ['tag'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + attrs</div>
            <DesignComponent
              tag="section"
              aria-label="Toolbar"
              class="custom-plate-class"
              style="min-height: 24px;"
              data-testid="plate-section"
            >
              <span>Section content</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <DesignComponent tag="" data-testid="plate-empty-tag">
              <span>Empty tag fallback</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <DesignComponent tag="   " data-testid="plate-blank-tag">
              <span>Blank tag fallback</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">tag with spaces</div>
            <DesignComponent tag=" footer " data-testid="plate-trimmed-tag">
              <span>Trimmed footer</span>
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
const section = canvasElement.querySelector<HTMLElement>('[data-testid="plate-section"]')
await expect(section?.tagName).toBe('SECTION')
await expect(section).toHaveAttribute('aria-label', 'Toolbar')
await expect(section).toHaveClass('design-component')
await expect(section).toHaveClass('custom-plate-class')
await expect(section?.style.minHeight).toBe('24px')

await expect(canvasElement.querySelector('[data-testid="plate-empty-tag"]')?.tagName).toBe('DIV')
await expect(canvasElement.querySelector('[data-testid="plate-blank-tag"]')?.tagName).toBe('DIV')
await expect(canvasElement.querySelector('[data-testid="plate-trimmed-tag"]')?.tagName).toBe('FOOTER')
      `
    },
    {
      id: 'PlateTestContent',
      name: {
        en: 'Test: Empty, long, multilingual and interactive content',
        ru: 'Тест: Пустое, длинное, многоязычное и интерактивное содержимое'
      },
      setup: `
const count = ref(0)

return { count }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent data-testid="plate-empty"/>
          <DesignComponent data-testid="plate-long">
            SuperLongUnbrokenPlateContentWithoutSpaces1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ
          </DesignComponent>
          <DesignComponent data-testid="plate-multilingual">
            Học tiếng Việt — Привет мир — 🚀
          </DesignComponent>
          <DesignComponent data-testid="plate-interactive">
            <button type="button" class="wiki-storybook-button" @click="count++">Click me</button>
            <a href="#plate">Link</a>
            <span data-testid="plate-count">{{ count }}</span>
          </DesignComponent>
        </div>
      `,
      play: `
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
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Plate'} type={'plate'}/>

<StorybookDescriptions componentName={'Plate'} type={'overImage'}/>
<Canvas of={Component.PlateOverImage}/>

<template prop="inverse">
  <StorybookDescriptions componentName={'Plate'} type={'inverse'}/>
  <Canvas of={Component.PlateInverse}/>
</template>

<StorybookDescriptions componentName={'Plate'} type={'tag'}/>
<Canvas of={Component.PlateTag}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args">
    <span>Plate content</span>
  </DesignComponent>
</div>
    `,
    description: `
A backing for content placed over images. Renders its default slot inside a single root element without wrappers, with a configurable root tag. Position and arrange it yourself.
    `
  }
}
