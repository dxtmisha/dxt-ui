<script setup lang="ts">
import { ref } from 'vue'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const type = ref<'date' | 'unread'>('date')
const label = ref<string>('Today')

const toggleType = (): void => {
  type.value = type.value === 'date' ? 'unread' : 'date'
}

const toggleLabel = (): void => {
  label.value = label.value ? '' : 'Today'
}
</script>

<template>
  <D1Page label="ChatDivider">
    <D1Section description="Separator between chat messages: a date or the beginning of unread messages">
      <D1Group label="Date and unread">
        <DemoFlex direction="column">
          <D1ChatDivider label="Today" data-testid="date"/>
          <D1ChatDivider label="Yesterday, 12 March" data-testid="date-long"/>
          <D1ChatDivider type="unread" data-testid="unread"/>
          <D1ChatDivider type="unread" label="5 new messages" data-testid="unread-label"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Without a label and with a slot">
        <DemoFlex direction="column">
          <D1ChatDivider data-testid="line-only"/>
          <D1ChatDivider data-testid="slot">
            <D1Icon icon="schedule"/> Chat started
          </D1ChatDivider>
        </DemoFlex>
      </D1Group>

      <D1Group label="Inside a conversation">
        <DemoFlex direction="column">
          <D1ChatDivider label="Yesterday"/>
          <D1ChatMessage role="assistant" content="Your order has been packed." time="18:40"/>
          <D1ChatMessage role="user" align="outgoing" content="Great, thank you!" time="18:42" status="read"/>
          <D1ChatDivider type="unread"/>
          <D1ChatMessage role="assistant" content="The courier is on the way." time="09:15"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long and multilingual text in a narrow container (240px)">
        <DemoBox style="max-width: 240px">
          <DemoFlex direction="column">
            <D1ChatDivider label="Thứ Năm, ngày 31 tháng 12 năm 2026"/>
            <D1ChatDivider label="Verylongunbrokenlabel-0123456789-0123456789-0123456789"/>
            <D1ChatDivider dir="rtl" type="unread" label="رسائل جديدة"/>
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Palettes and dark mode">
        <DemoFlex direction="column">
          <D1ChatDivider type="unread" palette="blue"/>
          <D1ChatDivider type="unread" palette="emerald"/>
          <D1ChatDivider type="unread" palette="red"/>
        </DemoFlex>
        <DemoBox class="d1-dark d1-background--surface d1-color--onSurface">
          <DemoFlex direction="column">
            <D1ChatDivider label="Today"/>
            <D1ChatDivider type="unread"/>
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Interactive">
        <DemoFlex>
          <D1Button label="Toggle type" size="sm" outline @click="toggleType"/>
          <D1Button label="Toggle label" size="sm" outline @click="toggleLabel"/>
        </DemoFlex>
        <D1ChatDivider :type="type" :label="label" data-testid="interactive"/>
        <DemoValue label="Type" :value="type"/>
        <DemoValue label="Label" :value="label || '(empty)'"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
