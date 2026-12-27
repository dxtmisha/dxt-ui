import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardMonth from './D1CalendarBoardMonth.vue'
import { CalendarBoardMonthWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardMonth',
  component: D1CalendarBoardMonth,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardMonthWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardMonthWikiStorybook.getWiki(),
  args: CalendarBoardMonthWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardMonth>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardMonth: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
