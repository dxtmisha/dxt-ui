import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1SocialList from './D1SocialList.vue'
import { SocialListWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1SocialItem from '../SocialItem/D1SocialItem.vue'
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/SocialList',
  component: D1SocialList,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: SocialListWikiStorybook.getDescription()
      }
    }
  },
  argTypes: SocialListWikiStorybook.getWiki(),
  args: SocialListWikiStorybook.getValues()
} satisfies Meta<typeof D1SocialList>

export default meta

type Story = StoryObj<typeof meta>

export const SocialList: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SocialList },
    setup: () => ({ args }),
    template: `
      <D1SocialList v-bind="args" aria-label="Social networks"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('.d1-socialList')
    await expect(group).toHaveAttribute('role', 'group')
    await expect(canvasElement.querySelectorAll('.d1-socialList__item').length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const SocialListItemAttrs: Story = {
  name: 'Общие атрибуты элементов',
  render: () => ({
    components: { D1SocialList },
    template: `
        
        <D1SocialList
          :list="[{ type: 'github', value: 'dxtmisha' }, { type: 'telegram', value: 'dxtmisha' }]"
          :item-attrs="{ target: '_self' }"
        />
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-socialList__item')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveAttribute('target', '_self')
    await expect(items[1]).toHaveAttribute('target', '_self')
  }
}
export const SocialListSlotDefault: Story = {
  name: 'Слот по умолчанию',
  render: () => ({
    components: { D1SocialList, D1SocialItem },
    template: `
        
        <D1SocialList :list="[{ type: 'github', value: 'dxtmisha' }]">
          <D1SocialItem href="#rss" icon="rss_feed" aria-label="RSS"/>
        </D1SocialList>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[aria-label="RSS"]')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('.d1-socialList__item').length).toBe(1)
  }
}
export const SocialListTestAccessibility: Story = {
  name: 'Тест: Имя группы, своя роль и пустой список',
  render: () => ({
    components: { D1SocialList },
    template: `
        
        <div>
          <D1SocialList aria-label="Profiles" role="navigation" :list="[]"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('.d1-socialList')
    await expect(group).toHaveAttribute('role', 'navigation')
    await expect(group).toHaveAttribute('aria-label', 'Profiles')
    await expect(group?.children.length).toBe(0)
  }
}
// :story-items [!] System label / Системная метка
