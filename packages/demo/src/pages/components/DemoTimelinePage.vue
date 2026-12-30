<script setup lang="ts">
import { ref } from 'vue'
import type { TimelineItem } from '@dxtmisha/constructor/Timeline'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const trackingItems: TimelineItem[] = [
  { id: 1, label: 'Order placed', timestamp: '09:15', caption: 'Online payment', description: 'Confirmed via Visa •••• 4242', status: 'success' },
  { id: 2, label: 'Packed at warehouse', timestamp: '11:40', description: 'Quality check completed', status: 'success' },
  { id: 3, label: 'Picked up by courier', timestamp: '14:10', description: 'Express van #18 is on the way', status: 'active' },
  { id: 4, label: 'Estimated delivery', timestamp: '16:30', status: 'muted' }
]

const statusShowcase: TimelineItem[] = [
  { label: 'Default node', status: 'default', timestamp: '08:00' },
  { label: 'Active node', status: 'active', timestamp: '09:00' },
  { label: 'Success node', status: 'success', timestamp: '10:00' },
  { label: 'Warning node', status: 'warning', timestamp: '11:00' },
  { label: 'Error node', status: 'error', timestamp: '12:00' },
  { label: 'Muted node', status: 'muted', timestamp: '13:00' }
]

const iconItems: TimelineItem[] = [
  { label: 'Order confirmed', timestamp: 'Day 1', icon: 'receipt_long', status: 'success' },
  { label: 'Dispatched', timestamp: 'Day 2', icon: 'local_shipping', status: 'active' },
  { label: 'Delivered', timestamp: 'Day 3', icon: 'home', status: 'muted' }
]

const reverseOrder = ref(false)
const showPending = ref(true)
</script>

<template>
  <D1Page label="Timeline">
    <D1Section description="Semantic chronological event list for order tracking, delivery updates, and status histories.">
      <D1Group label="1. Alignments (start, alternate, end)">
        <DemoFlex>
          <DemoBox style="flex: 1 1 280px">
            <DemoValue label="align=start (default)" value=""/>
            <D1Timeline align="start" :items="trackingItems"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 360px">
            <DemoValue label="align=alternate" value=""/>
            <D1Timeline align="alternate" :items="trackingItems"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 280px">
            <DemoValue label="align=end" value=""/>
            <D1Timeline align="end" :items="trackingItems"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="2. Horizontal Direction & All 6 Semantic Statuses">
        <DemoBox>
          <DemoValue label="direction=horizontal" value=""/>
          <D1Timeline direction="horizontal" :items="trackingItems"/>
        </DemoBox>
        <DemoFlex>
          <DemoBox style="flex: 1 1 280px">
            <DemoValue label="All 6 statuses" value=""/>
            <D1Timeline compact :items="statusShowcase"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 280px">
            <DemoValue label="Custom icons + emerald palette" value=""/>
            <D1Timeline palette="emerald" :items="iconItems"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Reverse Order, Pending Node & Compact Mode">
        <DemoFlex>
          <D1Button :label="`Reverse: ${reverseOrder}`" size="sm" outline @click="reverseOrder = !reverseOrder"/>
          <D1Button :label="`Pending: ${showPending}`" size="sm" outline @click="showPending = !showPending"/>
        </DemoFlex>
        <DemoBox>
          <D1Timeline
            :reverse="reverseOrder"
            :pending="showPending ? 'Waiting for courier scan...' : false"
            compact
            :items="trackingItems"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="4. Sizes (sm / md), RTL & Skeleton">
        <DemoFlex>
          <DemoBox style="flex: 1 1 260px">
            <DemoValue label="size=sm" value=""/>
            <D1Timeline size="sm" :items="trackingItems.slice(0, 3)"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 260px">
            <DemoValue label="RTL direction" value=""/>
            <D1Timeline
              dir="rtl"
              :items="[
                { label: 'تم إنشاء الطلب', timestamp: '09:15', status: 'success' },
                { label: 'قيد التوصيل', timestamp: '14:10', status: 'active' }
              ]"
            />
          </DemoBox>
          <DemoBox style="flex: 1 1 260px">
            <DemoValue label="Skeleton active" value=""/>
            <D1Skeleton :active="true">
              <D1Timeline is-skeleton :items="trackingItems.slice(0, 3)"/>
            </D1Skeleton>
          </DemoBox>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
