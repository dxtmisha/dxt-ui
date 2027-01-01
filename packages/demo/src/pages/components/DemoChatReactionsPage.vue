<script setup lang="ts">
import { ref } from 'vue'
import type { ChatReactionItem } from '@dxtmisha/constructor/ChatReactions'

import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const NEW_REACTIONS = ['🎉', '🙏', '👀', '✅', '🚀']

const basic: ChatReactionItem[] = [
  { value: '👍', count: 12, selected: true, title: 'You, Anna and 10 others' },
  { value: '❤️', count: 4, title: 'Anna, Boris, Chi, Dung' },
  { value: '🔥', count: 1 },
  { value: '😢', count: 0, title: 'Hidden because the count is zero' }
]

const many: ChatReactionItem[] = [
  '👍',
  '👎',
  '❤️',
  '🔥',
  '😂',
  '😮',
  '😢',
  '🎉',
  '🙏',
  '👀',
  '✅',
  '🚀',
  '💯',
  '🤝',
  '👏',
  '🤔'
].map((value, index) => ({ value, count: index * 7 + 1 }))

const withoutCount: ChatReactionItem[] = [{ value: '👍' }, { value: 'Agree', selected: true }]

const createList = (): ChatReactionItem[] => basic.map(item => ({ ...item }))

const { eventName, onEvent } = useDemoEvent()
const list = ref<ChatReactionItem[]>(createList())
const disabled = ref<boolean>(false)
const lastPayload = ref<string>('None')

const onSelect = (value: string, selected: boolean): void => {
  onEvent('select', value, selected)
  lastPayload.value = `${value}: ${selected}`
  list.value = list.value.map(item => item.value === value
    ? { ...item, selected, count: (item.count ?? 0) + (selected ? 1 : -1) }
    : item)
}

const onAdd = (): void => {
  onEvent('add')

  const value = NEW_REACTIONS.find(reaction => !list.value.some(item => item.value === reaction && item.count))

  if (value) {
    list.value = [...list.value.filter(item => item.value !== value), { value, count: 1, selected: true }]
  }
}

const reset = (): void => {
  list.value = createList()
  disabled.value = false
  lastPayload.value = 'None'
}
</script>

<template>
  <D1Page label="ChatReactions">
    <D1Section description="Emoji reactions under a message with counters">
      <D1Group label="Basic: selected, counters, hidden zero">
        <D1ChatReactions :list="basic" data-testid="basic"/>
      </D1Group>

      <D1Group label="Add button, disabled, without counters">
        <DemoFlex direction="column">
          <D1ChatReactions :list="basic" addable data-testid="addable"/>
          <D1ChatReactions :list="basic" addable disabled data-testid="disabled"/>
          <D1ChatReactions :list="withoutCount" data-testid="without-count"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Empty list">
        <DemoFlex direction="column">
          <D1ChatReactions :list="[]" data-testid="empty"/>
          <D1ChatReactions :list="[]" addable data-testid="empty-addable"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Custom add icon, text, chip attributes and slot">
        <DemoFlex direction="column">
          <D1ChatReactions :list="basic" addable icon-add="add" text-add-reaction="Thêm biểu cảm"/>
          <D1ChatReactions :list="basic" :chip-attrs="{ size: 'md', roundedFull: false }" data-testid="chip-attrs"/>
          <D1ChatReactions :list="basic">
            <D1Button label="Who reacted" size="xs" text/>
          </D1ChatReactions>
        </DemoFlex>
      </D1Group>

      <D1Group label="Many reactions in a narrow container (280px) and RTL">
        <DemoBox style="max-width: 280px">
          <D1ChatReactions :list="many" addable data-testid="many"/>
        </DemoBox>
        <DemoBox style="max-width: 280px">
          <D1ChatReactions dir="rtl" :list="basic" addable data-testid="rtl"/>
        </DemoBox>
      </D1Group>

      <D1Group label="In a message">
        <D1ChatMessage role="assistant" content="The release is ready." time="10:05">
          <template #footer>
            <D1ChatReactions :list="basic" addable/>
          </template>
        </D1ChatMessage>
      </D1Group>

      <D1Group label="Dark mode">
        <DemoBox class="d1-dark d1-background--surface d1-color--onSurface">
          <D1ChatReactions :list="basic" addable/>
        </DemoBox>
      </D1Group>

      <D1Group label="Interactive">
        <DemoFlex>
          <D1Button :label="disabled ? 'Disabled: On' : 'Disabled: Off'" size="sm" outline @click="disabled = !disabled"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <D1ChatReactions
          :list="list"
          :disabled="disabled"
          addable
          aria-label="Message reactions"
          data-testid="interactive"
          @select="onSelect"
          @add="onAdd"
        />
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last select" :value="lastPayload"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
