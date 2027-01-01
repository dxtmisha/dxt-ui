<script setup lang="ts">
import { ref } from 'vue'
import type { ChatListData } from '@dxtmisha/constructor/ChatList'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const conversations: ChatListData[] = [
  { id: 'anna', name: 'Anna Nguyen', message: 'See you tomorrow!', time: '12:30', avatar: toDemoPicture(1), unread: 2 },
  { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
  { id: 'team', name: 'Design team', message: 'New mockups are ready', time: 'Mon', unread: 128 },
  { id: 'chi', name: 'Chi', time: '10:00', typing: true },
  { id: 'blocked', name: 'Blocked contact', message: 'This row is disabled', time: 'Sun', disabled: true },
  { id: 'long', name: 'A conversation with a very long name that does not fit', message: 'And a very long last message that does not fit either', time: '31.12.2026' }
]

const many: ChatListData[] = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  name: `Contact ${index + 1}`,
  message: `Message number ${index + 1}`,
  time: `${String(index % 24).padStart(2, '0')}:00`,
  unread: index % 4 === 0 ? index + 1 : 0
}))

const { eventName, onEvent } = useDemoEvent()
const list = ref<ChatListData[]>(conversations.map(item => ({ ...item })))
const selected = ref<string | number>('boris')
const lastSelect = ref<string>('None')

const onSelect = (id: string | number): void => {
  onEvent('select', id)
  lastSelect.value = String(id)
  list.value = list.value.map(item => item.id === id ? { ...item, unread: 0 } : item)
}

const addMessage = (): void => {
  list.value = list.value.map((item, index) => index === 1
    ? { ...item, message: 'A new message has arrived', unread: (item.unread ?? 0) + 1 }
    : item)
}

const moveLastUp = (): void => {
  list.value = [...list.value.slice(-1), ...list.value.slice(0, -1)]
}

const clear = (): void => {
  list.value = []
}

const reset = (): void => {
  list.value = conversations.map(item => ({ ...item }))
  selected.value = 'boris'
  lastSelect.value = 'None'
}
</script>

<template>
  <D1Page label="ChatList">
    <D1Section description="List of conversations with a selected one">
      <D1Group label="Interactive: v-model:selected, updates, reorder, empty">
        <DemoFlex>
          <D1Button label="New message" size="sm" outline @click="addMessage"/>
          <D1Button label="Move last to top" size="sm" outline @click="moveLastUp"/>
          <D1Button label="Select team" size="sm" outline @click="selected = 'team'"/>
          <D1Button label="Clear" size="sm" outline @click="clear"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <DemoBox style="max-width: 360px">
          <D1ChatList
            v-model:selected="selected"
            :list="list"
            aria-label="Conversations"
            data-testid="interactive"
            @select="onSelect"
          />
        </DemoBox>
        <DemoValue label="Selected" :value="selected"/>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last select" :value="lastSelect"/>
      </D1Group>

      <D1Group label="Empty state">
        <DemoFlex>
          <DemoBox style="width: 280px">
            <D1ChatList :list="[]" data-testid="empty"/>
          </DemoBox>
          <DemoBox style="width: 280px">
            <D1ChatList :list="[]" text-chat-empty="Chưa có cuộc trò chuyện nào"/>
          </DemoBox>
          <DemoBox style="width: 280px">
            <D1ChatList :list="[]" data-testid="empty-slot">
              <template #empty>
                <D1Button label="Start a conversation" size="sm"/>
              </template>
            </D1ChatList>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Row slots, shared attributes and content after the rows">
        <DemoBox style="max-width: 360px">
          <D1ChatList :list="conversations.slice(0, 3)" :item-attrs="{ avatarAttrs: { size: 'sm' } }" data-testid="slots">
            <template #meta>
              <D1Icon icon="push_pin"/>
            </template>
            <template #message="{ message, unread }">
              {{ unread ? 'Unread: ' : '' }}{{ message }}
            </template>
            <D1Button label="Load more" size="sm" text/>
          </D1ChatList>
        </DemoBox>
      </D1Group>

      <D1Group label="Long list in a scrollable area (320px high)">
        <DemoBox style="max-width: 360px; max-height: 320px; overflow: auto">
          <D1ChatList :list="many" data-testid="many"/>
        </DemoBox>
      </D1Group>

      <D1Group label="RTL and dark mode">
        <DemoFlex>
          <DemoBox style="width: 300px">
            <D1ChatList dir="rtl" :list="conversations.slice(0, 3)" selected="boris"/>
          </DemoBox>
          <DemoBox class="d1-dark d1-background--surface d1-color--onSurface" style="width: 300px">
            <D1ChatList :list="conversations.slice(0, 5)" selected="boris"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
