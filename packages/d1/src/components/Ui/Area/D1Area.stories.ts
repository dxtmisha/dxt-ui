import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Area from './D1Area.vue'
import { AreaWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { defineComponent, h, ref } from 'vue'
import { setAreaValue } from '@dxtmisha/constructor'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Area',
  component: D1Area,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: AreaWikiStorybook.getDescription()
      }
    }
  },
  argTypes: AreaWikiStorybook.getWiki(),
  args: AreaWikiStorybook.getValues()
} satisfies Meta<typeof D1Area>

export default meta

type Story = StoryObj<typeof meta>

export const Area: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Area },
    setup: () => ({ args }),
    template: `
      <D1Area v-bind="args">
      <template #header>Header Content (from area-default)</template>
      <template #footer>Footer Content</template>
      <template #default>Default Content</template>
    </D1Area>
    `
  }),
  play: async ({ canvasElement }) => {
    const text = canvasElement.textContent?.trim()
    await expect(text).toBeTruthy()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const AreaDefaultFallback: Story = {
  name: 'Выбор области по умолчанию (areaDefault)',
  render: () => ({
    components: { D1Area },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="header":</strong>
            <D1Area area-default="header">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </D1Area>
          </div>
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="unknown":</strong>
            <D1Area area-default="unknown">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </D1Area>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Header Slot Rendered')).toBeInTheDocument()
    await expect(canvas.getByText('Default Slot Rendered')).toBeInTheDocument()
  }
}
export const AreaDynamicContext: Story = {
  name: 'Динамическое переключение внедрённой области',
  render: () => ({
    components: { D1Area },
    setup() {
      const activeArea = ref<string | undefined>('header')
      setAreaValue(activeArea)
      const selectArea = (areaName: string | undefined) => {
        activeArea.value = areaName
      }
      return { activeArea, selectArea }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="selectArea('header')">Header</button>
            <button class="wiki-storybook-button" @click="selectArea('sidebar')">Sidebar</button>
            <button class="wiki-storybook-button" @click="selectArea(undefined)">Fallback</button>
          </div>
          <div>
            <D1Area area-default="fallback">
              <template #header><span>Active Area: Header</span></template>
              <template #sidebar><span>Active Area: Sidebar</span></template>
              <template #fallback><span>Active Area: Fallback</span></template>
              <template #default><span>Active Area: Default</span></template>
            </D1Area>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Active Area: Header')).toBeInTheDocument()

    await step('Switch to sidebar area', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Sidebar' }))
      await expect(canvas.getByText('Active Area: Sidebar')).toBeInTheDocument()
    })

    await step('Switch to undefined areaDefault fallback', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Fallback' }))
      await expect(canvas.getByText('Active Area: Fallback')).toBeInTheDocument()
    })
  }
}
export const AreaTestBoundaries: Story = {
  name: 'Тест: Защита от ключей прототипа, пустая строка, вложенное наследование и пустой fallback',
  render: () => ({
    components: { D1Area },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="area-proto-tostring">
            <D1Area area-default="toString">
              <template #default>
                <span>Safe Prototype Fallback (toString)</span>
              </template>
            </D1Area>
          </div>
          <div data-testid="area-proto-constructor">
            <D1Area area-default="constructor">
              <template #default>
                <span>Safe Prototype Fallback (constructor)</span>
              </template>
            </D1Area>
          </div>
          <div data-testid="area-empty-string">
            <component :is="AreaProvider" value="">
              <D1Area area-default="fallback">
                <template #fallback>
                  <span>Unexpected AreaDefault</span>
                </template>
                <template #default>
                  <span>Empty String Default Fallback</span>
                </template>
              </D1Area>
            </component>
          </div>
          <div data-testid="area-nested">
            <component :is="AreaProvider" value="outer">
              <component :is="AreaProvider">
                <D1Area area-default="fallback">
                  <template #outer>
                    <span>Inherited Outer Slot</span>
                  </template>
                  <template #default>
                    <span>Default Fallback</span>
                  </template>
                </D1Area>
              </component>
            </component>
          </div>
          <div data-testid="area-empty">
            <D1Area area-default="missing"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Safe Prototype Fallback (toString)')).toBeInTheDocument()
    await expect(canvas.getByText('Safe Prototype Fallback (constructor)')).toBeInTheDocument()
    await expect(canvas.getByText('Empty String Default Fallback')).toBeInTheDocument()
    await expect(canvas.getByText('Inherited Outer Slot')).toBeInTheDocument()
    const emptyContainer = canvasElement.querySelector('[data-testid="area-empty"]')
    await expect(emptyContainer).toBeInTheDocument()
    await expect(emptyContainer?.textContent?.trim()).toBe('')
  }
}
// :story-items [!] System label / Системная метка
