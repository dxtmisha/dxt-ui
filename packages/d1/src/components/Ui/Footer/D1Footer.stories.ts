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
export const FooterAlign: Story = {
  name: 'Выравнивание',
  render: () => ({
    components: { D1Footer },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Footer align="stretch">
            <div>stretch</div>
          </D1Footer>
          <D1Footer align="start">
            <div>start</div>
          </D1Footer>
          <D1Footer align="center">
            <div>center</div>
          </D1Footer>
          <D1Footer align="end">
            <div>end</div>
          </D1Footer>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const footers = canvasElement.querySelectorAll('.d1-footer')
    await expect(footers.length).toBe(4)
    await expect(footers[0]).toHaveClass('d1-footer--align--stretch')
    await expect(footers[1]).toHaveClass('d1-footer--align--start')
    await expect(footers[2]).toHaveClass('d1-footer--align--center')
    await expect(footers[3]).toHaveClass('d1-footer--align--end')
  }
}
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
