<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DescriptionsItem } from '@dxtmisha/constructor/Descriptions'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const specItems: DescriptionsItem[] = [
  { key: 'sku', label: 'SKU', value: 'APL-4092', copyable: true },
  { key: 'weight', label: 'Weight', value: '1.2 kg' },
  { key: 'origin', label: 'Origin', value: 'Dalat, Vietnam' },
  { key: 'shelf', label: 'Shelf life', value: '14 days' },
  { key: 'storage', label: 'Storage', value: 'Keep refrigerated at +2…+6 °C', span: 2 }
]

const orderTotals: DescriptionsItem[] = [
  { label: 'Subtotal', value: '$42.50' },
  { label: 'Discount', value: '−$5.00' },
  { label: 'Delivery', value: '$4.90' },
  { label: 'Total', value: '$42.40' }
]

const nutritionItems: DescriptionsItem[] = [
  { label: 'Calories', value: '52 kcal' },
  { label: 'Carbohydrates', value: '14 g' },
  { label: 'Protein', value: '0.3 g' },
  { label: 'Fiber', value: '2.4 g' },
  { label: 'Hidden internal field', value: 'secret', hide: true }
]

const copyEventLog = ref<string[]>([])
const onCopy = (value: string, item: DescriptionsItem) => {
  copyEventLog.value = [`copy: ${item.label}="${value}"`, ...copyEventLog.value].slice(0, 6)
}

const playgroundLayout = ref<'horizontal' | 'vertical'>('horizontal')
const playgroundColumns = ref(2)
const playgroundSize = ref<'sm' | 'md' | 'lg'>('md')
const playgroundColon = ref(false)
const playgroundBordered = ref(false)
const playgroundDotted = ref(true)
const playgroundStriped = ref(false)
const playgroundCompact = ref(false)
const playgroundSkeleton = ref(false)

const playgroundSummary = computed(() =>
  `layout=${playgroundLayout.value}, columns=${playgroundColumns.value}, size=${playgroundSize.value}, colon=${playgroundColon.value}, bordered=${playgroundBordered.value}, dotted=${playgroundDotted.value}, striped=${playgroundStriped.value}, compact=${playgroundCompact.value}`)

const cycleColumns = () => {
  playgroundColumns.value = playgroundColumns.value >= 3 ? 1 : playgroundColumns.value + 1
}

const cycleSize = () => {
  playgroundSize.value = playgroundSize.value === 'sm' ? 'md' : playgroundSize.value === 'md' ? 'lg' : 'sm'
}
</script>

<template>
  <D1Page label="Descriptions">
    <D1Section description="Semantic key-value definition lists (<dl>, <dt>, <dd>) for product specifications, receipts, and order metadata.">
      <D1Group label="1. Horizontal & Vertical Layouts, Columns (1–3), Span & Colon">
        <DemoFlex>
          <DemoBox style="flex: 1 1 360px">
            <D1Descriptions
              label="Product specifications"
              description="2 columns with span=2 and colon"
              :columns="2"
              colon
              :items="specItems"
              @copy="onCopy"
            />
          </DemoBox>
          <DemoBox style="flex: 1 1 360px">
            <D1Descriptions
              label="Shipping details"
              layout="vertical"
              :columns="2"
              :items="[
                { label: 'Recipient', value: 'Alex Morgan' },
                { label: 'Phone', value: '+84 90 123 4567', copyable: true },
                { label: 'Address', value: '128 Le Loi Blvd, District 1, Ho Chi Minh City', span: 2 }
              ]"
              @copy="onCopy"
            />
          </DemoBox>
        </DemoFlex>
        <D1Descriptions
          label="3-column grid"
          :columns="3"
          bordered
          :items="specItems"
          @copy="onCopy"
        />
      </D1Group>

      <D1Group label="2. Dotted Leader, Bordered, Striped & Compact Styles">
        <DemoFlex>
          <DemoBox style="flex: 1 1 300px">
            <DemoValue label="dotted receipt" value=""/>
            <D1Descriptions dotted :items="orderTotals"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 300px">
            <DemoValue label="bordered + striped + compact" value=""/>
            <D1Descriptions bordered striped compact :items="nutritionItems"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Copyable Values & Event Log">
        <DemoBox>
          <D1Descriptions
            label="Order tracking metadata"
            :columns="2"
            bordered
            :items="[
              { label: 'Order number', value: 'ORD-2026-4812', copyable: true },
              { label: 'Tracking code', value: 'VN-99881122', copyable: true },
              { label: 'Promo applied', value: 'FRESH20', copyable: true }
            ]"
            @copy="onCopy"
          />
        </DemoBox>
        <DemoValue label="Copy event log" :value="copyEventLog.length ? copyEventLog.join(' | ') : 'Click a copy icon'"/>
      </D1Group>

      <D1Group label="4. Sizes (sm / md / lg)">
        <DemoFlex>
          <DemoBox style="flex: 1 1 240px">
            <DemoValue label="size=sm" value=""/>
            <D1Descriptions size="sm" dotted :items="orderTotals"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 240px">
            <DemoValue label="size=md" value=""/>
            <D1Descriptions size="md" dotted :items="orderTotals"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 240px">
            <DemoValue label="size=lg" value=""/>
            <D1Descriptions size="lg" dotted :items="orderTotals"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="5. Custom Slots (extra, itemLabel, itemValue)">
        <DemoBox>
          <D1Descriptions
            label="Custom rendered specs"
            bordered
            :items="[
              { label: 'Status', value: 'In stock' },
              { label: 'Barcode', value: '8938505974192', copyable: true }
            ]"
            @copy="onCopy"
          >
            <template #extra>
              <D1Tag dot label="Verified"/>
            </template>
            <template #itemLabel="{ item }">
              <strong>{{ item.label }}</strong>
            </template>
            <template #itemValue="{ item, copied }">
              <span>{{ item.value }} <em v-if="copied">(copied)</em></span>
            </template>
          </D1Descriptions>
        </DemoBox>
      </D1Group>

      <D1Group label="6. Edge Cases: Narrow Container, Long Text, RTL & Skeleton">
        <DemoFlex>
          <DemoBox style="width: 260px">
            <DemoValue label="Narrow container + unbroken text" value=""/>
            <D1Descriptions
              :columns="2"
              bordered
              :items="[
                { label: 'EAN', value: '89385059741928938505974192' },
                { label: 'Origin', value: 'Organic highland cooperative farm' }
              ]"
            />
          </DemoBox>
          <DemoBox dir="rtl" style="flex: 1 1 280px">
            <DemoValue label="RTL direction" value=""/>
            <D1Descriptions
              label="مواصفات المنتج"
              dotted
              :items="[
                { label: 'الوزن', value: '1.2 كجم' },
                { label: 'الرمز', value: 'APL-4092', copyable: true }
              ]"
              @copy="onCopy"
            />
          </DemoBox>
          <DemoBox style="flex: 1 1 280px">
            <DemoValue label="Skeleton active" value=""/>
            <D1Skeleton :active="true">
              <D1Descriptions is-skeleton :items="orderTotals"/>
            </D1Skeleton>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="7. Interactive Playground">
        <DemoFlex>
          <D1Button :label="`Layout: ${playgroundLayout}`" size="sm" outline @click="playgroundLayout = playgroundLayout === 'horizontal' ? 'vertical' : 'horizontal'"/>
          <D1Button :label="`Columns: ${playgroundColumns}`" size="sm" outline @click="cycleColumns"/>
          <D1Button :label="`Size: ${playgroundSize}`" size="sm" outline @click="cycleSize"/>
          <D1Button :label="`Colon: ${playgroundColon}`" size="sm" outline @click="playgroundColon = !playgroundColon"/>
          <D1Button :label="`Bordered: ${playgroundBordered}`" size="sm" outline @click="playgroundBordered = !playgroundBordered"/>
          <D1Button :label="`Dotted: ${playgroundDotted}`" size="sm" outline @click="playgroundDotted = !playgroundDotted"/>
          <D1Button :label="`Striped: ${playgroundStriped}`" size="sm" outline @click="playgroundStriped = !playgroundStriped"/>
          <D1Button :label="`Compact: ${playgroundCompact}`" size="sm" outline @click="playgroundCompact = !playgroundCompact"/>
          <D1Button :label="`Skeleton: ${playgroundSkeleton}`" size="sm" outline @click="playgroundSkeleton = !playgroundSkeleton"/>
        </DemoFlex>
        <DemoValue label="Current config" :value="playgroundSummary"/>
        <DemoBox>
          <D1Skeleton :active="playgroundSkeleton">
            <D1Descriptions
              label="Playground preview"
              :layout="playgroundLayout"
              :columns="playgroundColumns"
              :size="playgroundSize"
              :colon="playgroundColon"
              :bordered="playgroundBordered"
              :dotted="playgroundDotted"
              :striped="playgroundStriped"
              :compact="playgroundCompact"
              :is-skeleton="playgroundSkeleton"
              :items="specItems"
              @copy="onCopy"
            />
          </D1Skeleton>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
