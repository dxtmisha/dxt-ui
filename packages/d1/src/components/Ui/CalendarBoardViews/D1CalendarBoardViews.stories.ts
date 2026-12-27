import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardViews from './D1CalendarBoardViews.vue'
import { CalendarBoardViewsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardViews',
  component: D1CalendarBoardViews,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardViewsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardViewsWikiStorybook.getWiki(),
  args: CalendarBoardViewsWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardViews>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardViews: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
