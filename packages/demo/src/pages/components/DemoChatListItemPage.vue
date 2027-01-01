<script setup lang="ts">
import { ref } from 'vue'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const clickCount = ref<number>(0)
const unread = ref<number>(2)
const typing = ref<boolean>(false)
const selected = ref<boolean>(false)
const disabled = ref<boolean>(false)

const onClick = (): void => {
  onEvent('click')
  clickCount.value++
}

const reset = (): void => {
  clickCount.value = 0
  unread.value = 2
  typing.value = false
  selected.value = false
  disabled.value = false
}
</script>

<template>
  <D1Page label="ChatListItem">
    <D1Section description="One conversation row: avatar, name, last message, time and unread counter">
      <D1Group label="Read and unread">
        <DemoBox style="max-width: 360px">
          <D1ChatListItem name="Anna Nguyen" message="See you tomorrow!" time="12:30" :avatar="toDemoPicture(1)" data-testid="read"/>
          <D1ChatListItem name="Boris" message="Can you check the invoice?" time="11:02" :unread="1" data-testid="unread"/>
          <D1ChatListItem name="Design team" message="New mockups are ready" time="Mon" :unread="128" data-testid="unread-many"/>
        </DemoBox>
      </D1Group>

      <D1Group label="States: typing, selected, disabled, link">
        <DemoBox style="max-width: 360px">
          <D1ChatListItem name="Chi" message="Old message" time="10:00" typing data-testid="typing"/>
          <D1ChatListItem name="Dung" message="Selected conversation" time="09:41" selected data-testid="selected"/>
          <D1ChatListItem name="Emma" message="Selected and unread" time="09:12" :unread="3" selected data-testid="selected-unread"/>
          <D1ChatListItem name="Felix" message="Blocked contact" time="Sun" :unread="2" disabled data-testid="disabled"/>
          <D1ChatListItem name="Gina" message="Opens as a link" time="Sat" href="#chat-gina" data-testid="link"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Missing data, long and multilingual text (280px)">
        <DemoBox style="max-width: 280px">
          <D1ChatListItem name="Only a name" data-testid="name-only"/>
          <D1ChatListItem name="No time" message="A message without time"/>
          <D1ChatListItem
            name="Alexander Maximilian von Hohenzollern-Sigmaringen"
            message="A very long message preview that has to be cut off with an ellipsis at the end"
            time="31.12.2026"
            :unread="12"
            data-testid="long"
          />
          <D1ChatListItem name="Nguyễn Thị Hương" message="Xin chào Việt Nam 🇻🇳 — Привет мир" time="08:00"/>
          <D1ChatListItem dir="rtl" name="المشغل" message="تم تحديث الطلب رقم 4821 بنجاح." time="08:00" :unread="4" data-testid="rtl"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Slots and avatar attributes">
        <DemoBox style="max-width: 360px">
          <D1ChatListItem name="Pinned chat" time="12:00" message="With a mark near the time">
            <template #meta>
              <D1Icon icon="push_pin"/>
            </template>
          </D1ChatListItem>
          <D1ChatListItem name="Custom preview" time="12:00">
            <template #default>
              <D1Icon icon="image"/> Photo
            </template>
          </D1ChatListItem>
          <D1ChatListItem name="Custom avatar" message="The avatar slot is used" time="12:00">
            <template #avatar>
              <D1Avatar icon="groups" label="Team" tabindex="-1" readonly/>
            </template>
          </D1ChatListItem>
          <D1ChatListItem name="Small avatar" message="avatar-attrs: size sm" time="12:00" :avatar-attrs="{ size: 'sm' }"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Skeleton">
        <DemoBox style="max-width: 360px">
          <D1Skeleton active>
            <D1ChatListItem name="Loading" message="Loading message preview" time="00:00" is-skeleton/>
          </D1Skeleton>
        </DemoBox>
      </D1Group>

      <D1Group label="Palettes and dark mode">
        <DemoFlex>
          <DemoBox style="width: 300px">
            <D1ChatListItem name="Emerald" message="Selected and unread" time="12:00" :unread="2" selected palette="emerald"/>
            <D1ChatListItem name="Violet" message="Typing" time="12:00" typing palette="violet"/>
          </DemoBox>
          <DemoBox class="d1-dark d1-background--surface d1-color--onSurface" style="width: 300px">
            <D1ChatListItem name="Anna" message="Dark theme" time="12:00" :unread="2"/>
            <D1ChatListItem name="Boris" message="Selected" time="11:00" selected/>
            <D1ChatListItem name="Chi" message="Disabled" time="10:00" disabled/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Interactive">
        <DemoFlex>
          <D1Button label="Unread +1" size="sm" outline @click="unread++"/>
          <D1Button label="Unread: 0" size="sm" outline @click="unread = 0"/>
          <D1Button :label="typing ? 'Typing: On' : 'Typing: Off'" size="sm" outline @click="typing = !typing"/>
          <D1Button :label="selected ? 'Selected: On' : 'Selected: Off'" size="sm" outline @click="selected = !selected"/>
          <D1Button :label="disabled ? 'Disabled: On' : 'Disabled: Off'" size="sm" outline @click="disabled = !disabled"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <DemoBox style="max-width: 360px">
          <D1ChatListItem
            name="Interactive"
            message="Change the state with the buttons"
            time="12:00"
            :unread="unread"
            :typing="typing"
            :selected="selected"
            :disabled="disabled"
            data-testid="interactive"
            @click="onClick"
          />
        </DemoBox>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Click count" :value="clickCount"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
