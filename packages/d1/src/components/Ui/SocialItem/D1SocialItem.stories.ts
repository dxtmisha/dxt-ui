import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1SocialItem from './D1SocialItem.vue'
import { SocialItemWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/SocialItem',
  component: D1SocialItem,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: SocialItemWikiStorybook.getDescription()
      }
    }
  },
  argTypes: SocialItemWikiStorybook.getWiki(),
  args: SocialItemWikiStorybook.getValues()
} satisfies Meta<typeof D1SocialItem>

export default meta

type Story = StoryObj<typeof meta>

export const SocialItem: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SocialItem },
    setup: () => ({ args }),
    template: `
      <D1SocialItem v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-socialItem')
    await expect(link?.tagName).toBe('A')
    await expect(link).toHaveAttribute('href', 'https://github.com/dxtmisha')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const SocialItemLabel: Story = {
  name: 'Видимая подпись',
  render: () => ({
    components: { D1SocialItem },
    template: `
        
        <D1SocialItem type="github" value="dxtmisha" label="GitHub"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-socialItem')
    await expect(link).toHaveTextContent('GitHub')
    await expect(link).not.toHaveAttribute('aria-label')
  }
}
export const SocialItemHref: Story = {
  name: 'Готовая ссылка',
  render: () => ({
    components: { D1SocialItem },
    template: `
        
        <D1SocialItem href="#profile" target="_self" icon="link" label="Profile"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-socialItem')
    await expect(link).toHaveAttribute('href', '#profile')
    await expect(link).toHaveAttribute('target', '_self')
    await expect(link).not.toHaveAttribute('rel')
  }
}
export const SocialItemTestStates: Story = {
  name: 'Тест: Только иконка, без адреса и скелетон',
  render: () => ({
    components: { D1SocialItem },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1SocialItem type="github" value="dxtmisha"/>
          <D1SocialItem type="github"/>
          <D1SocialItem type="github" value="dxtmisha" label="GitHub" is-skeleton/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-socialItem')
    await expect(items[0]).toHaveAttribute('aria-label', 'GitHub')
    await expect(items[0]).toHaveAttribute('rel', 'noopener noreferrer')
    await expect(items[1]?.tagName).toBe('SPAN')
    await expect(items[1]).toHaveAttribute('role', 'img')
    await expect(items[2]).toBeInTheDocument()
  }
}
// :story-items [!] System label / Системная метка
