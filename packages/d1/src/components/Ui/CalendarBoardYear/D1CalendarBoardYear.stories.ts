import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardYear from './D1CalendarBoardYear.vue'
import { CalendarBoardYearWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardYear',
  component: D1CalendarBoardYear,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardYearWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardYearWikiStorybook.getWiki(),
  args: CalendarBoardYearWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardYear>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardYear: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
