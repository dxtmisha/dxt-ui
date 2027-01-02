import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Hero from './D1Hero.vue'
import { HeroWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { image1 } from '@dxtmisha/wiki/media'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Hero',
  component: D1Hero,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: HeroWikiStorybook.getDescription()
      }
    }
  },
  argTypes: HeroWikiStorybook.getWiki(),
  args: HeroWikiStorybook.getValues()
} satisfies Meta<typeof D1Hero>

export default meta

type Story = StoryObj<typeof meta>

export const Hero: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Hero },
    setup: () => ({ args }),
    template: `
      <D1Hero
      v-bind="args"
      label="Interfaces in days, not months"
      description="A component library with one architecture for every design system."
      :actions-list="[{ label: 'Get started', value: 'start' }]"
      :image="image1"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-hero')
    await expect(root?.tagName).toBe('SECTION')
    await expect(root?.querySelector('h1')).toHaveTextContent('Interfaces in days, not months')
    await expect(root).toHaveAttribute('aria-labelledby')
    await expect(root).toHaveTextContent('Get started')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const HeroMediaPosition: Story = {
  name: 'Положение медиа',
  render: () => ({
    components: { D1Hero },
    setup() {
      return { image1 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Hero data-testid="end" media-position="end" tag-header="h2" label="end" :image="image1"/>
          <D1Hero data-testid="start" media-position="start" tag-header="h2" label="start" :image="image1"/>
          <D1Hero data-testid="top" media-position="top" tag-header="h2" label="top" :image="image1"/>
          <D1Hero data-testid="bottom" media-position="bottom" tag-header="h2" label="bottom" :image="image1"/>
          <D1Hero data-testid="background" media-position="background" tag-header="h2" label="background" :image="image1"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const mediaFirst = { end: false, start: true, top: true, bottom: false, background: false }

    for (const [position, isFirst] of Object.entries(mediaFirst)) {
      const root = canvas.getByTestId(position)
      await expect(root).toHaveClass('d1-hero--mediaPosition--' + position)
      await expect(root).toHaveClass('d1-hero--media')
      await expect(root.firstElementChild?.classList.contains('d1-hero__media')).toBe(isFirst)
    }
  }
}
export const HeroAlign: Story = {
  name: 'Выравнивание',
  render: () => ({
    components: { D1Hero },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Hero align="start" tag-header="h2" label="start" description="Content at the start" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <D1Hero align="center" tag-header="h2" label="center" description="Content at the center" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <D1Hero align="end" tag-header="h2" label="end" description="Content at the end" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-hero')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-hero--align--start')
    await expect(items[1]).toHaveClass('d1-hero--align--center')
    await expect(items[2]).toHaveClass('d1-hero--align--end')
  }
}
export const HeroTestContent: Story = {
  name: 'Тест: теги, идентификаторы, ноль и пустое содержимое',
  render: () => ({
    components: { D1Hero },
    setup() {
      return { image1 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Hero
            data-testid="custom"
            tag="div"
            tag-header="h3"
            :headline="0"
            label="Title"
            label-id="hero-title"
            description="Text"
            description-id="hero-text"
            :image="image1"
            :image-attrs="{ alt: 'Landscape' }"
            :actions-list="[{ label: 'Hidden', value: 'hidden' }]"
            actions-hide
          />
          <D1Hero data-testid="empty"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('custom')
    await expect(root.tagName).toBe('DIV')
    // A div root is not named: ARIA forbids aria-labelledby on it
    await expect(root).not.toHaveAttribute('aria-labelledby')
    await expect(root).toHaveAttribute('aria-describedby', 'hero-text')
    await expect(root.querySelector('h3')).toHaveTextContent('Title')
    await expect(root.querySelector('.d1-hero__headline')).toHaveTextContent('0')
    await expect(root.querySelector('img')).toHaveAttribute('alt', 'Landscape')
    await expect(root).not.toHaveTextContent('Hidden')
    await expect(canvas.getByTestId('empty').children.length).toBe(0)
  }
}
export const HeroTestSlots: Story = {
  name: 'Тест: слоты заменяют свойства',
  render: () => ({
    components: { D1Hero },
    template: `
        
        <D1Hero data-testid="slots" headline="Prop headline" :actions-list="[{ label: 'Prop button', value: 'prop' }]">
          <template #headline>Slot headline</template>
          <template #label>Slot title</template>
          <template #description>Slot text</template>
          <template #default><div class="wiki-storybook-card">Extra content</div></template>
          <template #actions><button class="wiki-storybook-button">Slot button</button></template>
          <template #media><div class="wiki-storybook-card">Slot media</div></template>
        </D1Hero>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = within(canvasElement).getByTestId('slots')
    await expect(root.querySelector('.d1-hero__headline')).toHaveTextContent('Slot headline')
    await expect(root.querySelector('h1')).toHaveTextContent('Slot title')
    await expect(root.querySelector('.d1-hero__description')).toHaveTextContent('Slot text')
    await expect(root.querySelector('.d1-hero__extra')).toHaveTextContent('Extra content')
    await expect(root.querySelector('.d1-hero__actions')).toHaveTextContent('Slot button')
    await expect(root.querySelector('.d1-hero__media')).toHaveTextContent('Slot media')
    await expect(root).not.toHaveTextContent('Prop headline')
    await expect(root).not.toHaveTextContent('Prop button')
  }
}
export const HeroTestActions: Story = {
  name: 'Тест: кнопки испускают событие actions',
  render: () => ({
    components: { D1Hero },
    setup() {
      const count = ref<number>(0)
      const onActions = () => {
        count.value++
      }

      return { count, onActions }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Hero
            label="Buttons"
            :actions-list="[{ label: 'Primary', value: 'primary' }]"
            :actions-secondary="[{ label: 'Secondary', value: 'secondary' }]"
            @actions="onActions"
          />
          <div class="wiki-storybook-card" data-testid="count">{{ count }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Primary' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Secondary' }))
    await expect(canvas.getByTestId('count')).toHaveTextContent('2')
  }
}
export const HeroTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Hero, D1Skeleton },
    setup() {
      return { image1 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <D1Hero data-testid="skeleton" is-skeleton headline="New" label="Loading" :image="image1"/>
          </D1Skeleton>
          <D1Hero data-testid="ready" label="Ready"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
