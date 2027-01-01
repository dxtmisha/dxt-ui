<script setup lang="ts">
import { ref } from 'vue'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const unread = ref<boolean>(true)
const disabled = ref<boolean>(false)
const removable = ref<boolean>(true)
const clickCount = ref<number>(0)
const removeCount = ref<number>(0)
const autoHideKey = ref<number>(0)

const onClick = (): void => {
  onEvent('click')
  clickCount.value++
  unread.value = false
}

const onRemove = (id?: string | number): void => {
  onEvent('remove', id)
  removeCount.value++
}

const reset = (): void => {
  unread.value = true
  disabled.value = false
  removable.value = true
  clickCount.value = 0
  removeCount.value = 0
}
</script>

<template>
  <D1Page label="NotificationItem">
    <D1Section description="One notification: a clickable area, buttons and a dismiss button">
      <D1Group label="Icon, avatar, without a picture">
        <DemoBox style="max-width: 420px">
          <D1NotificationItem icon="local_shipping" headline="Order shipped" description="Order #4821 is on its way." time="5 min ago" data-testid="icon"/>
          <D1NotificationItem :avatar="toDemoPicture(3)" headline="Anna commented" description="Looks great!" time="1 hour ago" data-testid="avatar"/>
          <D1NotificationItem headline="System update" description="No picture here." time="Yesterday"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Unread, dismiss button, link, disabled">
        <DemoBox style="max-width: 420px">
          <D1NotificationItem icon="mail" headline="Unread" description="Highlighted notification" time="now" unread data-testid="unread"/>
          <D1NotificationItem icon="mail" headline="Removable" description="With a dismiss button" time="now" removable data-testid="removable"/>
          <D1NotificationItem icon="mail" headline="Unread and removable" description="Both states" time="now" unread removable/>
          <D1NotificationItem icon="link" headline="Link" description="Opens an address" time="now" href="#notification" data-testid="link"/>
          <D1NotificationItem icon="block" headline="Disabled" description="Nothing can be pressed" time="now" disabled removable unread data-testid="disabled"/>
        </DemoBox>
      </D1Group>

      <D1Group label="autoHide: hides itself after the dismiss button">
        <DemoFlex>
          <D1Button label="Show again" size="sm" text data-testid="auto-hide-reset" @click="autoHideKey++"/>
        </DemoFlex>
        <DemoBox style="max-width: 420px">
          <D1NotificationItem :key="autoHideKey" icon="mail" headline="Auto hide" description="Press the dismiss button" time="now" removable auto-hide data-testid="auto-hide"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Buttons and slots">
        <DemoBox style="max-width: 420px">
          <D1NotificationItem icon="person_add" headline="Invitation" description="Boris invites you to the team." time="now" unread data-testid="actions">
            <template #actions>
              <D1Button label="Accept" size="xs"/>
              <D1Button label="Decline" size="xs" text/>
            </template>
          </D1NotificationItem>
          <D1NotificationItem headline="Custom slots" time="now">
            <template #icon>
              <D1Icon icon="celebration"/>
            </template>
            <template #default>
              <strong>Rich</strong> description
            </template>
          </D1NotificationItem>
        </DemoBox>
      </D1Group>

      <D1Group label="Missing data, long text (300px) and RTL">
        <DemoBox style="max-width: 300px">
          <D1NotificationItem description="Only a description"/>
          <D1NotificationItem headline="Only a headline"/>
          <D1NotificationItem
            icon="warning"
            headline="A very long headline of a notification that has to wrap onto several lines"
            description="Xin chào Việt Nam 🇻🇳 — Привет мир — https://example.com/very-long-unbroken-segment-0123456789-0123456789"
            time="31 December 2026"
            unread
            removable
            data-testid="long"
          />
          <D1NotificationItem dir="rtl" icon="mail" headline="إشعار" description="تم تحديث الطلب رقم 4821 بنجاح." time="الآن" unread removable data-testid="rtl"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Palettes and dark mode">
        <DemoFlex>
          <DemoBox style="width: 320px">
            <D1NotificationItem icon="eco" headline="Emerald" description="Unread" unread palette="emerald"/>
            <D1NotificationItem icon="error" headline="Red" description="Unread" unread removable palette="red"/>
          </DemoBox>
          <DemoBox class="d1-dark d1-background--surface d1-color--onSurface" style="width: 320px">
            <D1NotificationItem icon="mail" headline="Unread" description="Dark theme" time="now" unread removable/>
            <D1NotificationItem icon="mail" headline="Read" description="Dark theme" time="now" removable/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Interactive">
        <DemoFlex>
          <D1Button :label="unread ? 'Unread: On' : 'Unread: Off'" size="sm" outline @click="unread = !unread"/>
          <D1Button :label="removable ? 'Removable: On' : 'Removable: Off'" size="sm" outline @click="removable = !removable"/>
          <D1Button :label="disabled ? 'Disabled: On' : 'Disabled: Off'" size="sm" outline @click="disabled = !disabled"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <DemoBox style="max-width: 420px">
          <D1NotificationItem
            id="interactive"
            icon="notifications"
            headline="Interactive"
            description="Click the row or dismiss it"
            time="now"
            :unread="unread"
            :removable="removable"
            :disabled="disabled"
            data-testid="interactive"
            @click="onClick"
            @remove="onRemove"
          />
        </DemoBox>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Click count" :value="clickCount"/>
        <DemoValue label="Remove count" :value="removeCount"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
