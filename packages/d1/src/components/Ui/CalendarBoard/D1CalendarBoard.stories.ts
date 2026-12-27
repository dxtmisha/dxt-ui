import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoard from './D1CalendarBoard.vue'
import { CalendarBoardWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoard',
  component: D1CalendarBoard,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardWikiStorybook.getWiki(),
  args: CalendarBoardWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoard>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoard: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
