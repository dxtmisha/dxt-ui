<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import type { ChatQuoteExpose, ChatQuoteItem } from '@dxtmisha/constructor/ChatQuote'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const lastItem = ref<string>('None')
const clickCount = ref<number>(0)
const removeCount = ref<number>(0)

const interactiveInline = ref<boolean>(true)
const interactiveClickable = ref<boolean>(true)
const interactiveRemovable = ref<boolean>(true)
const interactiveDisabled = ref<boolean>(false)
const interactiveMaxLength = ref<number>(28)
const exposedResult = ref<string>('')

const quoteReference = useTemplateRef<ChatQuoteExpose>('quoteReference')

const onQuoteClick = (item: ChatQuoteItem): void => {
  onEvent('click', item)
  lastItem.value = JSON.stringify(item)
  clickCount.value++
}

const onQuoteRemove = (item: ChatQuoteItem): void => {
  onEvent('remove', item)
  lastItem.value = JSON.stringify(item)
  removeCount.value++
}

const readExposedItem = (): void => {
  exposedResult.value = JSON.stringify(quoteReference.value?.getItem() ?? null)
}

const reset = (): void => {
  interactiveInline.value = true
  interactiveClickable.value = true
  interactiveRemovable.value = true
  interactiveDisabled.value = false
  interactiveMaxLength.value = 28
  exposedResult.value = ''
}
</script>

<template>
  <D1Page label="ChatQuote">
    <D1Section description="Compact quotation primitive for chat messages and inline composer context">
      <D1Group label="Basic Usage (Block & Inline)">
        <DemoFlex direction="column">
          <D1ChatQuote
            id="q-block"
            message-id="msg-101"
            author="AI Assistant"
            text="Check the configuration in src/config.ts before deploying to production."
            data-testid="basic-block"
            @click="onQuoteClick"
          />
          <D1ChatQuote
            id="q-inline"
            message-id="msg-102"
            text="считан и обновлён 00-constructors-dependencies.md"
            inline
            removable
            :max-length="28"
            data-testid="basic-inline"
            @click="onQuoteClick"
            @remove="onQuoteRemove"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Clickable, Removable & Disabled Combinations">
        <DemoFlex direction="column">
          <D1ChatQuote
            id="q-click"
            message-id="msg-201"
            author="Operator Anna"
            text="Order #4821 has been shipped via express courier."
            clickable
            data-testid="clickable"
            @click="onQuoteClick"
          />
          <D1ChatQuote
            id="q-both"
            message-id="msg-202"
            author="Gemini"
            text="Both clickable navigation and separate non-nested remove button."
            clickable
            removable
            data-testid="clickable-removable"
            @click="onQuoteClick"
            @remove="onQuoteRemove"
          />
          <D1ChatQuote
            id="q-disabled"
            message-id="msg-203"
            author="System"
            text="Disabled quote ignores click and remove."
            clickable
            removable
            disabled
            data-testid="disabled"
            @click="onQuoteClick"
            @remove="onQuoteRemove"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Long, Multilingual, RTL & Narrow Container (320px)">
        <DemoBox style="max-width: 320px">
          <DemoFlex direction="column">
            <D1ChatQuote
              author="Multilingual"
              text="Xin chào Việt Nam — Привет мир — مرحبا بالعالم — https://example.com/very-long-unbroken-segment-0123456789"
              clickable
              removable
              data-testid="long-block"
              @click="onQuoteClick"
              @remove="onQuoteRemove"
            />
            <D1ChatQuote
              text="Xin chào — Привет — 00-constructors-dependencies.md"
              inline
              removable
              :max-length="26"
              data-testid="long-inline"
              @remove="onQuoteRemove"
            />
            <D1ChatQuote
              dir="rtl"
              author="المشغل"
              text="تم تحديث الطلب رقم 4821 بنجاح."
              clickable
              removable
              data-testid="rtl"
            />
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Custom Slots & Custom Icons">
        <D1ChatQuote
          id="q-slot"
          text="Fallback text"
          icon-quote="subdirectory_arrow_right"
          icon-remove="cancel"
          removable
          data-testid="slots"
          @remove="onQuoteRemove"
        >
          <template #author>
            <strong>Custom Author Slot</strong>
          </template>
          <template #default="{ displayText, inline }">
            <span>Custom body: {{ displayText }} (inline: {{ inline }})</span>
          </template>
        </D1ChatQuote>
      </D1Group>

      <D1Group label="Palettes & Dark Mode">
        <DemoFlex>
          <D1ChatQuote text="Blue inline quote" inline removable palette="blue"/>
          <D1ChatQuote text="Emerald inline quote" inline removable palette="emerald"/>
          <D1ChatQuote text="Violet inline quote" inline removable palette="violet"/>
          <D1ChatQuote text="Amber block quote" author="Support" palette="amber"/>
        </DemoFlex>
        <DemoBox class="d1-dark d1-background--surface d1-color--onSurface">
          <DemoFlex direction="column">
            <D1ChatQuote
              text="считан и обновлён 00-constructors-dependencies.md"
              inline
              removable
              :max-length="30"
              palette="blue"
              data-testid="dark-inline"
            />
            <D1ChatQuote
              author="Gemini Neon"
              text="Dark theme block quote preview with accent border."
              clickable
              removable
              palette="blue"
              data-testid="dark-block"
            />
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Skeleton">
        <D1Skeleton active>
          <DemoFlex direction="column">
            <D1ChatQuote author="Assistant" text="Loading quote preview..." is-skeleton data-testid="skeleton-block"/>
            <D1ChatQuote text="Loading inline quote..." inline removable is-skeleton data-testid="skeleton-inline"/>
          </DemoFlex>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Interactive & Expose">
        <DemoFlex>
          <D1Button :label="interactiveInline ? 'Mode: Inline' : 'Mode: Block'" size="sm" outline @click="interactiveInline = !interactiveInline"/>
          <D1Button :label="interactiveClickable ? 'Clickable: On' : 'Clickable: Off'" size="sm" outline @click="interactiveClickable = !interactiveClickable"/>
          <D1Button :label="interactiveRemovable ? 'Removable: On' : 'Removable: Off'" size="sm" outline @click="interactiveRemovable = !interactiveRemovable"/>
          <D1Button :label="interactiveDisabled ? 'Disabled: On' : 'Disabled: Off'" size="sm" outline @click="interactiveDisabled = !interactiveDisabled"/>
          <D1Button label="MaxLength: 20" size="sm" outline @click="interactiveMaxLength = 20"/>
          <D1Button label="MaxLength: 0" size="sm" outline @click="interactiveMaxLength = 0"/>
          <D1Button label="Read getItem()" size="sm" outline @click="readExposedItem"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <D1ChatQuote
          ref="quoteReference"
          id="q-interactive"
          message-id="msg-999"
          author="Assistant"
          text="считан и обновлён 00-constructors-dependencies.md для чата"
          :inline="interactiveInline"
          :clickable="interactiveClickable"
          :removable="interactiveRemovable"
          :disabled="interactiveDisabled"
          :max-length="interactiveMaxLength"
          data-testid="interactive"
          @click="onQuoteClick"
          @remove="onQuoteRemove"
        />
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Click count" :value="clickCount"/>
        <DemoValue label="Remove count" :value="removeCount"/>
        <DemoValue label="Last payload" :value="lastItem"/>
        <DemoValue label="Exposed getItem()" :value="exposedResult"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
