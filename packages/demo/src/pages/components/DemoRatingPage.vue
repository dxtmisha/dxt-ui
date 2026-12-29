<script setup lang="ts">
import { ref } from 'vue'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const values = [0, 0.24, 0.25, 0.5, 0.74, 0.75, 1, 2.3, 2.5, 3.8, 4.3, 4.9, 5]
const wrong = [
  { label: 'over max', value: 9 },
  { label: 'negative', value: -3 },
  { label: 'string', value: '3.5' },
  { label: 'empty', value: '' },
  { label: 'text', value: 'N/A' },
  { label: 'undefined', value: undefined }
]

const value = ref(3.5)
const max = ref(5)
const count = ref(128)
const valueHide = ref(false)
const isSkeleton = ref(false)
</script>

<template>
  <D1Page label="Rating">
    <D1Section description="Read-only rating: stars rounded to a half, numeric value and number of reviews.">
      <D1Group label="Rounding of stars (thresholds 0.25 and 0.75)">
        <DemoFlex>
          <DemoBox v-for="item in values" :key="item" :data-testid="`demo-rating-${item}`">
            <DemoValue label="value" :value="item"/>
            <D1Rating :value="item"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Wrong and boundary values">
        <DemoFlex>
          <DemoBox v-for="item in wrong" :key="item.label" :data-testid="`demo-rating-${item.label}`">
            <DemoValue :label="item.label" value=""/>
            <D1Rating :value="item.value"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="max, count, value-hide">
        <DemoFlex>
          <DemoBox><D1Rating :value="0.5" :max="1"/></DemoBox>
          <DemoBox><D1Rating :value="2" :max="3"/></DemoBox>
          <DemoBox><D1Rating :value="7.5" :max="10" :count="0"/></DemoBox>
          <DemoBox><D1Rating :value="3" :max="0"/></DemoBox>
          <DemoBox><D1Rating :value="4" count="12 reviews"/></DemoBox>
          <DemoBox><D1Rating :value="4" :count="1234567" value-hide/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Own icons, RTL, narrow container, skeleton">
        <DemoFlex>
          <DemoBox><D1Rating :value="3.5" icon-star="filled-favorite" icon-star-half="filled-favorite" icon-star-empty="filled-favorite_border"/></DemoBox>
          <DemoBox dir="rtl"><D1Rating :value="3.5" :count="42"/></DemoBox>
          <DemoBox size="sm" style="width: 100px"><D1Rating :value="4.5" :count="123456"/></DemoBox>
          <DemoBox><D1Skeleton active><D1Rating :value="4.5" :count="10" is-skeleton/></D1Skeleton></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="All slots with slot data">
        <D1Rating :value="3.6" :count="12">
          <template #prefix="{ value: current, max: total }">[{{ current }} of {{ total }}]</template>
          <template #item="{ index, state, fill }">{{ index }}:{{ state }}:{{ fill.toFixed(1) }}&nbsp;</template>
          <template #value="{ value: current }">[value {{ current }}]</template>
          <template #count="{ count: reviews }">[{{ reviews }} reviews]</template>
          <template #default>[default]</template>
        </D1Rating>
      </D1Group>

      <D1Group label="Controls">
        <DemoFlex>
          <D1Button label="value -0.25" size="sm" outline @click="value -= 0.25"/>
          <D1Button label="value +0.25" size="sm" outline @click="value += 0.25"/>
          <D1Button label="max 5 / 10" size="sm" outline @click="max = max === 5 ? 10 : 5"/>
          <D1Button label="count +1" size="sm" outline @click="count++"/>
          <D1Button label="value-hide" size="sm" outline @click="valueHide = !valueHide"/>
          <D1Button label="skeleton" size="sm" outline @click="isSkeleton = !isSkeleton"/>
        </DemoFlex>
        <DemoBox>
          <D1Skeleton :active="isSkeleton">
            <D1Rating :value="value" :max="max" :count="count" :value-hide="valueHide" :is-skeleton="isSkeleton" data-testid="demo-rating-reactive"/>
          </D1Skeleton>
        </DemoBox>
        <DemoValue label="State" :value="`value=${value}, max=${max}, count=${count}`"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
