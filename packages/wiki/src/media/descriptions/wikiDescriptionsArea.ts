import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Area component properties
 *
 * Описания свойств компонента Area
 */
export const wikiDescriptionsArea: StorybookComponentsDescriptionItem = {
  name: 'Area',
  description: {
    en: 'Component for rendering content based on the current area context',
    ru: 'Компонент для отображения контента в зависимости от текущего контекста области'
  },
  possibilities: {
    en: [
      'automatic slot selection based on injected area value',
      'fallback to a default area via areaDefault if no injection is found',
      'supports nested areas and context inheritance',
      'renders default slot if no specific area slot matches'
    ],
    ru: [
      'автоматический выбор слота на основе внедренного значения области',
      'возврат к области по умолчанию через areaDefault, если внедрение не найдено',
      'поддержка вложенных областей и наследования контекста',
      'отображение слота по умолчанию, если ни один специфический слот области не подходит'
    ]
  },
  import: [
    'import { defineComponent, h } from \'vue\'',
    'import { setAreaValue } from \'@dxtmisha/constructor\''
  ],
  render: `
    <DesignComponent v-bind="args">
      <template #header>Header Content (from area-default)</template>
      <template #footer>Footer Content</template>
      <template #default>Default Content</template>
    </DesignComponent>
  `,
  play: `
const text = canvasElement.textContent?.trim()
await expect(text).toBeTruthy()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'AreaDefaultFallback',
      name: {
        en: 'Default area selection (areaDefault)',
        ru: 'Выбор области по умолчанию (areaDefault)'
      },
      propsName: ['areaDefault'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="header":</strong>
            <DesignComponent area-default="header">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="unknown":</strong>
            <DesignComponent area-default="unknown">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByText('Header Slot Rendered')).toBeInTheDocument()
await expect(canvas.getByText('Default Slot Rendered')).toBeInTheDocument()
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor Props Only)
    // =========================================================================
    {
      id: 'AreaTestBoundaries',
      name: {
        en: 'Test: Prototype key guard, empty string, nested inheritance, and missing slots',
        ru: 'Тест: Защита от ключей прототипа, пустая строка, вложенное наследование и пустой fallback'
      },
      propsName: ['areaDefault'],
      setup: `
      const AreaProvider = defineComponent({
        props: {
          value: {
            type: String,
            default: undefined
          }
        },
        setup(providerProps, { slots }) {
          setAreaValue(providerProps.value)
          return () => h('div', slots.default?.())
        }
      })
      return { AreaProvider }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div data-testid="area-proto-tostring">
            <DesignComponent area-default="toString">
              <template #default>
                <span>Safe Prototype Fallback (toString)</span>
              </template>
            </DesignComponent>
          </div>
          <div data-testid="area-proto-constructor">
            <DesignComponent area-default="constructor">
              <template #default>
                <span>Safe Prototype Fallback (constructor)</span>
              </template>
            </DesignComponent>
          </div>
          <div data-testid="area-empty-string">
            <component :is="AreaProvider" value="">
              <DesignComponent area-default="fallback">
                <template #fallback>
                  <span>Unexpected AreaDefault</span>
                </template>
                <template #default>
                  <span>Empty String Default Fallback</span>
                </template>
              </DesignComponent>
            </component>
          </div>
          <div data-testid="area-nested">
            <component :is="AreaProvider" value="outer">
              <component :is="AreaProvider">
                <DesignComponent area-default="fallback">
                  <template #outer>
                    <span>Inherited Outer Slot</span>
                  </template>
                  <template #default>
                    <span>Default Fallback</span>
                  </template>
                </DesignComponent>
              </component>
            </component>
          </div>
          <div data-testid="area-empty">
            <DesignComponent area-default="missing"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByText('Safe Prototype Fallback (toString)')).toBeInTheDocument()
await expect(canvas.getByText('Safe Prototype Fallback (constructor)')).toBeInTheDocument()
await expect(canvas.getByText('Empty String Default Fallback')).toBeInTheDocument()
await expect(canvas.getByText('Inherited Outer Slot')).toBeInTheDocument()
const emptyContainer = canvasElement.querySelector('[data-testid="area-empty"]')
await expect(emptyContainer).toBeInTheDocument()
await expect(emptyContainer?.textContent?.trim()).toBe('')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Area'} type={'area'}/>
<Canvas of={Component.AreaDefaultFallback}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Area'} type={'slot'}/>
    `
  },
  ai: {
    description: `
A utility component that acts as a dynamic slot switcher based on an "area" context.
It retrieves the current area value from the injection context or uses the 'areaDefault' prop.
It then renders the slot that matches the area name. If no matching slot is found, it falls back to the 'default' slot.
    `,
    hide: true
  }
}
