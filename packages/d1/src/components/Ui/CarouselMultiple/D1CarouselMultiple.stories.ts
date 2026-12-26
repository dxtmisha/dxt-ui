import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CarouselMultiple from './D1CarouselMultiple.vue'
import { CarouselMultipleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CarouselMultiple',
  component: D1CarouselMultiple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CarouselMultipleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CarouselMultipleWikiStorybook.getWiki(),
  args: CarouselMultipleWikiStorybook.getValues()
} satisfies Meta<typeof D1CarouselMultiple>

export default meta

type Story = StoryObj<typeof meta>

export const CarouselMultiple: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
