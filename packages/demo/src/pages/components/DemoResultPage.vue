<script setup lang="ts">
import { ref } from 'vue'
import type { ResultStatus } from '@dxtmisha/constructor/Result'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const activeStatus = ref<ResultStatus>('success')
const activeSize = ref<'sm' | 'md' | 'lg'>('md')
const activeCompact = ref(false)
const activeBordered = ref(true)
const activeSkeleton = ref(false)
const actionLog = ref<string[]>([])

const statuses: ResultStatus[] = ['success', 'error', 'warning', 'info', 'empty']

const statusContent: Record<ResultStatus, { label: string, subtitle: string, description: string }> = {
  success: {
    label: 'Order confirmed',
    subtitle: 'Order #2026-4812',
    description: 'Confirmation and receipt have been sent to your email.'
  },
  error: {
    label: 'Payment declined',
    subtitle: 'Error code: CARD_INSUFFICIENT_FUNDS',
    description: 'Please try a different payment method or contact your bank.'
  },
  warning: {
    label: 'Low inventory alert',
    subtitle: '1 item adjusted',
    description: 'Only 2 units remain in stock for Organic Gala Apples.'
  },
  info: {
    label: 'Delivery window updated',
    subtitle: 'Tomorrow, 10:00–14:00',
    description: 'Your courier will notify you 30 minutes before arrival.'
  },
  empty: {
    label: 'Your cart is empty',
    subtitle: 'No items added yet',
    description: 'Browse fresh produce and staples to start your order.'
  }
}

const logAction = (action: string) => {
  actionLog.value = [action, ...actionLog.value].slice(0, 6)
}
</script>

<template>
  <D1Page label="Result">
    <D1Section description="Semantic outcome and empty-state screens for order confirmations, payment failures, warnings, notices, and empty carts.">
      <D1Group label="1. All 5 Semantic Statuses (success, error, warning, info, empty)">
        <DemoFlex>
          <DemoBox v-for="status in statuses" :key="status" style="flex: 1 1 260px">
            <D1Result
              :status="status"
              :label="statusContent[status].label"
              :subtitle="statusContent[status].subtitle"
              :description="statusContent[status].description"
              compact
              bordered
            >
              <template #actions>
                <D1Button :label="status === 'error' ? 'Retry' : 'Continue'" size="sm" @click="logAction(`${status} clicked`)"/>
              </template>
            </D1Result>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Action log" :value="actionLog.length ? actionLog.join(' | ') : 'No clicks yet'"/>
      </D1Group>

      <D1Group label="2. Sizes (sm / md / lg)">
        <DemoFlex>
          <DemoBox v-for="size in (['sm', 'md', 'lg'] as const)" :key="size" style="flex: 1 1 260px">
            <DemoValue :label="`size=${size}`" value=""/>
            <D1Result
              status="success"
              :size="size"
              bordered
              label="Done"
              description="Order ready for pickup."
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Receipt Summary Composition (default slot + Descriptions + Actions)">
        <DemoBox>
          <D1Result
            status="success"
            bordered
            label="Thank you for your order!"
            subtitle="Order #2026-4812"
            description="Your groceries are being packed and will arrive tomorrow."
          >
            <D1Descriptions
              dotted
              bordered
              compact
              :items="[
                { label: 'Order ID', value: 'ORD-2026-4812', copyable: true },
                { label: 'Payment', value: 'Visa •••• 4242' },
                { label: 'Total paid', value: '$47.40' }
              ]"
            />
            <template #actions>
              <D1Button label="Track delivery" @click="logAction('Track delivery')"/>
              <D1Button label="Continue shopping" outline @click="logAction('Continue shopping')"/>
            </template>
          </D1Result>
        </DemoBox>
      </D1Group>

      <D1Group label="4. Custom Icon, Custom Image, Palette, RTL & Skeleton">
        <DemoFlex>
          <DemoBox style="flex: 1 1 260px">
            <D1Result
              status="info"
              palette="purple"
              bordered
              compact
              label="Loyalty bonus earned"
              description="+120 points added to your account"
            >
              <template #icon>
                <D1Icon icon="redeem"/>
              </template>
            </D1Result>
          </DemoBox>
          <DemoBox dir="rtl" style="flex: 1 1 260px">
            <D1Result
              status="success"
              bordered
              compact
              label="تم تأكيد الطلب"
              description="سيصل طلبك غداً صباحاً"
            />
          </DemoBox>
          <DemoBox style="flex: 1 1 260px">
            <D1Skeleton :active="true">
              <D1Result
                is-skeleton
                status="info"
                bordered
                compact
                label="Loading status"
                description="Fetching order summary..."
              />
            </D1Skeleton>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="5. Interactive Status Switcher">
        <DemoFlex>
          <D1Button
            v-for="status in statuses"
            :key="status"
            :label="status"
            size="sm"
            :outline="activeStatus !== status"
            @click="activeStatus = status"
          />
          <D1Button :label="`Size: ${activeSize}`" size="sm" outline @click="activeSize = activeSize === 'sm' ? 'md' : activeSize === 'md' ? 'lg' : 'sm'"/>
          <D1Button :label="`Compact: ${activeCompact}`" size="sm" outline @click="activeCompact = !activeCompact"/>
          <D1Button :label="`Bordered: ${activeBordered}`" size="sm" outline @click="activeBordered = !activeBordered"/>
          <D1Button :label="`Skeleton: ${activeSkeleton}`" size="sm" outline @click="activeSkeleton = !activeSkeleton"/>
        </DemoFlex>
        <DemoBox>
          <D1Skeleton :active="activeSkeleton">
            <D1Result
              :status="activeStatus"
              :size="activeSize"
              :compact="activeCompact"
              :bordered="activeBordered"
              :is-skeleton="activeSkeleton"
              :label="statusContent[activeStatus].label"
              :subtitle="statusContent[activeStatus].subtitle"
              :description="statusContent[activeStatus].description"
            >
              <template #actions>
                <D1Button label="Primary action" @click="logAction(`interactive:${activeStatus}`)"/>
              </template>
            </D1Result>
          </D1Skeleton>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
