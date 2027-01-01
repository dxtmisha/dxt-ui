import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Footer from './D1Footer.vue'
import { FooterWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Area from '../Area/D1Area.vue'
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Footer',
  component: D1Footer,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FooterWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FooterWikiStorybook.getWiki(),
  args: FooterWikiStorybook.getValues()
} satisfies Meta<typeof D1Footer>

export default meta

type Story = StoryObj<typeof meta>

export const Footer: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Footer },
    setup: () => ({ args }),
    template: `
      <D1Footer v-bind="args">
      <div>© Company</div>
    </D1Footer>
    `
  }),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('.d1-footer')
    await expect(footer?.tagName).toBe('FOOTER')
    await expect(footer).toHaveTextContent('Company')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FooterDivider: Story = {
  name: 'Разделитель',
  render: () => ({
    components: { D1Footer },
    template: `
        
        <D1Footer divider>
          <div>© Company</div>
        </D1Footer>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-footer')).toHaveClass('d1-footer--divider')
  }
}
export const FooterTestTagAndArea: Story = {
  name: 'Тест: Пользовательский тег и контекст области',
  render: () => ({
    components: { D1Footer, D1Area },
    template: `
        
        <D1Footer tag="div">
          <D1Area>
            <template #footer>
              <span>Footer area</span>
            </template>
          </D1Area>
        </D1Footer>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('.d1-footer')
    await expect(footer?.tagName).toBe('DIV')
    await expect(footer).not.toHaveClass('d1-footer--divider')
    await expect(footer).toHaveTextContent('Footer area')
  }
}
// :story-items [!] System label / Системная метка
