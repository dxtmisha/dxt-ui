<script setup lang="ts">
import { ref } from 'vue'
import type { NotificationListData } from '@dxtmisha/constructor/NotificationList'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type NotificationId = string | number

const createList = (): NotificationListData[] => [
  { id: 1, icon: 'local_shipping', headline: 'Order shipped', description: 'Order #4821 is on its way.', time: '5 min ago', unread: true, removable: true },
  { id: 2, avatar: toDemoPicture(3), headline: 'Anna commented', description: 'Looks great!', time: '1 hour ago', unread: true, removable: true },
  { id: 3, icon: 'payments', headline: 'Payment received', description: 'Your payment has been confirmed.', time: 'Yesterday', removable: true },
  { id: 4, icon: 'block', headline: 'Disabled notification', description: 'It cannot be chosen.', time: 'Monday', disabled: true }
]

const many: NotificationListData[] = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  icon: 'notifications',
  headline: `Notification ${index + 1}`,
  description: `Description number ${index + 1}`,
  time: `${index + 1} min ago`,
  unread: index % 3 === 0
}))

const { eventName, onEvent } = useDemoEvent()
const list = ref<NotificationListData[]>(createList())
const lastPayload = ref<string>('None')
const autoHideKey = ref<number>(0)
let nextId = 100

const onSelect = (id: NotificationId): void => {
  onEvent('select', id)
  lastPayload.value = `select ${id}`
  list.value = list.value.map(item => item.id === id ? { ...item, unread: false } : item)
}

const onRemove = (id: NotificationId): void => {
  onEvent('remove', id)
  lastPayload.value = `remove ${id}`
  list.value = list.value.filter(item => item.id !== id)
}

const onReadAll = (): void => {
  onEvent('readAll')
  lastPayload.value = 'readAll'
  list.value = list.value.map(item => ({ ...item, unread: false }))
}

const addNotification = (): void => {
  const id = nextId++

  list.value = [
    { id, icon: 'mail', headline: `New notification ${id}`, description: 'It has just arrived.', time: 'now', unread: true, removable: true },
    ...list.value
  ]
}

const reset = (): void => {
  list.value = createList()
  lastPayload.value = 'None'
}
</script>

<template>
  <D1Page label="NotificationList">
    <D1Section description="Notification centre with a headline and a read-all button">
      <D1Group label="Interactive: select, dismiss, read all, new">
        <DemoFlex>
          <D1Button label="Add notification" size="sm" outline @click="addNotification"/>
          <D1Button label="Reset" size="sm" text @click="reset"/>
        </DemoFlex>
        <DemoBox style="max-width: 420px">
          <D1NotificationList
            :list="list"
            data-testid="interactive"
            @select="onSelect"
            @remove="onRemove"
            @read-all="onReadAll"
          />
        </DemoBox>
        <DemoValue label="Last event" :value="eventName"/>
        <DemoValue label="Last payload" :value="lastPayload"/>
      </D1Group>

      <D1Group label="autoHide: the list drops dismissed rows itself">
        <DemoFlex>
          <D1Button label="Show again" size="sm" text data-testid="auto-hide-reset" @click="autoHideKey++"/>
        </DemoFlex>
        <DemoBox style="max-width: 420px">
          <D1NotificationList :key="autoHideKey" :list="createList()" auto-hide data-testid="auto-hide"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Empty state">
        <DemoFlex>
          <DemoBox style="width: 280px">
            <D1NotificationList :list="[]" data-testid="empty"/>
          </DemoBox>
          <DemoBox style="width: 280px">
            <D1NotificationList :list="[]" text-notifications="Thông báo" text-notification-empty="Chưa có thông báo"/>
          </DemoBox>
          <DemoBox style="width: 280px">
            <D1NotificationList :list="[]" data-testid="empty-slot">
              <template #empty>
                <D1Button label="Notification settings" size="sm" outline/>
              </template>
            </D1NotificationList>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Without header, without read-all">
        <DemoFlex>
          <DemoBox style="width: 360px">
            <D1NotificationList :list="createList()" header-hide data-testid="header-hide"/>
          </DemoBox>
          <DemoBox style="width: 360px">
            <D1NotificationList :list="createList()" read-all-hide data-testid="read-all-hide"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Row slots and content after the list">
        <DemoBox style="max-width: 420px">
          <D1NotificationList :list="createList().slice(0, 2)" data-testid="slots">
            <template #icon>
              <D1Icon icon="star"/>
            </template>
            <template #description="{ description }">
              <em>{{ description }}</em>
            </template>
            <template #actions>
              <D1Button label="Open" size="xs" text/>
            </template>
            <D1Button label="All notifications" size="sm" text/>
          </D1NotificationList>
        </DemoBox>
      </D1Group>

      <D1Group label="Long list in a scrollable area (360px high)">
        <DemoBox style="max-width: 420px; max-height: 360px; overflow: auto">
          <D1NotificationList :list="many" data-testid="many"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Narrow (280px), RTL and dark mode">
        <DemoFlex>
          <DemoBox style="width: 280px">
            <D1NotificationList :list="createList()" data-testid="narrow"/>
          </DemoBox>
          <DemoBox style="width: 320px">
            <D1NotificationList dir="rtl" :list="createList()"/>
          </DemoBox>
          <DemoBox class="d1-dark d1-background--surface d1-color--onSurface" style="width: 320px">
            <D1NotificationList :list="createList()"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
