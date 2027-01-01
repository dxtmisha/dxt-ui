<script setup lang="ts">
import { ref } from 'vue'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const liked = ref<boolean>(false)
const likes = ref<number>(4)
const disabled = ref<boolean>(false)
const lastPayload = ref<string>('None')

const onLike = (value: boolean, id?: string | number): void => {
  onEvent('like', value, id)
  lastPayload.value = `like ${id}: ${value}`
  liked.value = value
  likes.value += value ? 1 : -1
}

const onAction = (name: string, id?: string | number): void => {
  onEvent(name, id)
  lastPayload.value = `${name} ${id}`
}

const reset = (): void => {
  liked.value = false
  likes.value = 4
  disabled.value = false
  lastPayload.value = 'None'
}
</script>

<template>
  <D1Page label="Comment">
    <D1Section description="One comment or review with a rating and actions">
      <D1Group label="Basic and review with rating">
        <DemoFlex direction="column">
          <D1Comment author-name="Anna Nguyen" time="2 hours ago" content="Fast delivery, thank you!" data-testid="basic"/>
          <D1Comment
            author-name="Boris"
            :avatar="toDemoPicture(2)"
            time="Yesterday"
            time-title="31 December 2026, 18:00"
            :rating="4"
            content="Good quality, but the box was a little damaged."
            data-testid="review"
          />
          <D1Comment author-name="Chi" :rating="3.5" :rating-attrs="{ hideValue: true }" content="Half star rating."/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Actions: each separately and all together">
        <DemoFlex direction="column">
          <D1Comment author-name="Like" content="Not liked, without counter" likeable data-testid="likeable"/>
          <D1Comment author-name="Liked" content="Liked, with counter" likeable liked :likes="15" data-testid="liked"/>
          <D1Comment author-name="Reply" content="Only reply" replyable/>
          <D1Comment author-name="Owner" content="Edit and delete" editable removable data-testid="owner"/>
          <D1Comment author-name="All actions" content="Everything is shown" likeable replyable editable removable :likes="2" data-testid="all"/>
          <D1Comment author-name="Disabled" content="Actions are blocked" likeable replyable editable removable disabled :likes="2" data-testid="disabled"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long, multiline, multilingual text (320px) and RTL">
        <DemoBox style="max-width: 320px">
          <D1Comment
            author-name="Alexander Maximilian von Hohenzollern-Sigmaringen"
            time="a very long time ago"
            :rating="5"
            :content="'First line.\nSecond line.\n\nXin chào Việt Nam 🇻🇳 — Привет мир — https://example.com/very-long-unbroken-segment-0123456789-0123456789'"
            likeable
            replyable
            editable
            removable
            data-testid="long"
          />
        </DemoBox>
        <DemoBox style="max-width: 320px">
          <D1Comment dir="rtl" author-name="المشغل" time="منذ ساعة" content="تم تحديث الطلب رقم 4821 بنجاح." likeable replyable data-testid="rtl"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Slots">
        <D1Comment author-name="Slots" content="Replaced by the default slot" replyable data-testid="slots">
          <template #default>
            <strong>Rich</strong> content with <a href="#comment" style="color: inherit">a link</a>
          </template>
          <template #actions>
            <D1Button label="Share" icon="share" size="xs" text/>
          </template>
          <template #replies>
            <D1Comment author-name="Support" content="A reply passed through the replies slot"/>
          </template>
        </D1Comment>
      </D1Group>

      <D1Group label="Custom icons and texts">
        <D1Comment
          author-name="Custom"
          content="Other icons and button texts"
          likeable
          replyable
          icon-like="favorite"
          icon-reply="chat"
          text-like="Thích"
          text-reply="Trả lời"
        />
      </D1Group>

      <D1Group label="Dark mode">
        <DemoBox class="d1-dark d1-background--surface d1-color--onSurface">
          <D1Comment author-name="Anna" time="now" :rating="5" content="Dark theme" likeable liked :likes="3" replyable/>
          <D1Comment author-name="Boris" time="now" content="Disabled" likeable disabled/>
        </DemoBox>
      </D1Group>

      <D1Group label="Interactive">
        <DemoFlex>
          <D1Button :label="disabled ? 'Disabled: On' : 'Disabled: Off'" size="sm" outline @click="disabled = !disabled"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <D1Comment
          id="interactive"
          author-name="Interactive"
          content="Press the buttons"
          likeable
          replyable
          editable
          removable
          :liked="liked"
          :likes="likes"
          :disabled="disabled"
          data-testid="interactive"
          @like="onLike"
          @reply="(id?: string | number) => onAction('reply', id)"
          @edit="(id?: string | number) => onAction('edit', id)"
          @remove="(id?: string | number) => onAction('remove', id)"
        />
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last payload" :value="lastPayload"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
