import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarEvent from './D1CalendarEvent.vue'
import { CalendarEventWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarEvent',
  component: D1CalendarEvent,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarEventWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarEventWikiStorybook.getWiki(),
  args: CalendarEventWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarEvent>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarEvent: Story = {
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
// :story-items [!] System label / Системная метка
