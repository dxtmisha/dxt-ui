import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Footer component properties
 *
 * Описания свойств компонента Footer
 */
export const wikiDescriptionsFooter: StorybookComponentsDescriptionItem = {
  name: 'Footer',
  description: {
    en: 'A semantic footer container with spacing variables, an optional divider and area context.',
    ru: 'Семантический контейнер footer с переменными отступов, необязательным разделителем и контекстом области.'
  },
  possibilities: {
    en: [
      'semantic root element customizable via tag',
      'optional divider above the content',
      'content alignment with align',
      'spacing variables paddingX, paddingY and gap',
      'area context for nested components'
    ],
    ru: [
      'семантический корневой тег с настройкой через tag',
      'необязательный разделитель над содержимым',
      'выравнивание содержимого через align',
      'переменные отступов paddingX, paddingY и gap',
      'контекст области для вложенных компонентов'
    ]
  },
  render: `
    <DesignComponent v-bind="args">
      <div>© Company</div>
    </DesignComponent>
  `,
  play: `
const footer = canvasElement.querySelector('.design-component')
await expect(footer?.tagName).toBe('FOOTER')
await expect(footer).toHaveTextContent('Company')
  `,
  stories: [
    {
      id: 'FooterAlign',
      name: {
        en: 'Alignment',
        ru: 'Выравнивание'
      },
      propsName: ['align'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent align="stretch">
            <div>stretch</div>
          </DesignComponent>
          <DesignComponent align="start">
            <div>start</div>
          </DesignComponent>
          <DesignComponent align="center">
            <div>center</div>
          </DesignComponent>
          <DesignComponent align="end">
            <div>end</div>
          </DesignComponent>
        </div>
      `,
      play: `
const footers = canvasElement.querySelectorAll('.design-component')
await expect(footers.length).toBe(4)
await expect(footers[0]).toHaveClass('design-component--align--stretch')
await expect(footers[1]).toHaveClass('design-component--align--start')
await expect(footers[2]).toHaveClass('design-component--align--center')
await expect(footers[3]).toHaveClass('design-component--align--end')
      `
    },
    {
      id: 'FooterDivider',
      name: {
        en: 'Divider',
        ru: 'Разделитель'
      },
      propsName: ['divider'],
      template: `
        <DesignComponent divider>
          <div>© Company</div>
        </DesignComponent>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component')).toHaveClass('design-component--divider')
      `
    },
    {
      id: 'FooterTestTagAndArea',
      name: {
        en: 'Test: Custom tag and area context',
        ru: 'Тест: Пользовательский тег и контекст области'
      },
      components: ['Area'],
      propsName: ['tag', 'area'],
      template: `
        <DesignComponent tag="div">
          <DesignArea>
            <template #footer>
              <span>Footer area</span>
            </template>
          </DesignArea>
        </DesignComponent>
      `,
      play: `
const footer = canvasElement.querySelector('.design-component')
await expect(footer?.tagName).toBe('DIV')
await expect(footer).not.toHaveClass('design-component--divider')
await expect(footer).toHaveTextContent('Footer area')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Footer'} type={'footer'}/>

<StorybookDescriptions componentName={'Footer'} type={'align'}/>
<Canvas of={Component.FooterAlign}/>

<StorybookDescriptions componentName={'Footer'} type={'divider'}/>
<Canvas of={Component.FooterDivider}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent divider>© Company</DesignComponent>
</div>
    `,
    description: 'Footer is a semantic <footer> container. Put any content into the default slot, align (stretch, start, center, end) to place the content, divider for a line above it and tag to change the root element.'
  }
}
