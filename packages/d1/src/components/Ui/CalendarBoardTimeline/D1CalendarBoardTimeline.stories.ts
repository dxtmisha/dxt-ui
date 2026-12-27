import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardTimeline from './D1CalendarBoardTimeline.vue'
import { CalendarBoardTimelineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardTimeline',
  component: D1CalendarBoardTimeline,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardTimelineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardTimelineWikiStorybook.getWiki(),
  args: CalendarBoardTimelineWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardTimeline>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardTimeline: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
