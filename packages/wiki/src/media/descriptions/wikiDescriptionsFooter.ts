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
      'spacing variables paddingX, paddingY and gap',
      'area context for nested components'
    ],
    ru: [
      'семантический корневой тег с настройкой через tag',
      'необязательный разделитель над содержимым',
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
    description: 'Footer is a semantic <footer> container. Put any content into the default slot, use divider for a line above it and tag to change the root element.'
  }
}
