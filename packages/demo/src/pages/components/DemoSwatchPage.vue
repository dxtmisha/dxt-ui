<script setup lang="ts">
import { ref } from 'vue'
import type { SwatchEventData, SwatchExpose, SwatchItem, SwatchValue } from '@dxtmisha/constructor/Swatch'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const colorItems: SwatchItem[] = [
  { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
  { value: 'cream', label: 'Chalk Cream', color: '#f5f0e6' },
  { value: 'duotone', label: 'Ocean / Sand', color: '#1d4ed8', colorSecondary: '#f5deb3' },
  { value: 'terracotta', label: 'Terracotta', color: '#c2410c', outOfStock: true },
  { value: 'charcoal', label: 'Charcoal', color: '#1f2937' }
]

const packItems: SwatchItem[] = [
  { value: '250g', label: '250 g' },
  { value: '500g', label: '500 g', caption: 'Popular' },
  { value: '1kg', label: '1 kg' },
  { value: '2kg', label: '2 kg', outOfStock: true },
  { value: '5kg', label: '5 kg', disabled: true }
]

const selectedColor = ref<SwatchValue>('forest')
const exposedColor = ref<SwatchValue>('forest')
const selectedEmptyable = ref<SwatchValue>('cream')
const selectedPack = ref<SwatchValue>('500g')
const selectedMultiple = ref<SwatchValue>(['250g', '500g'])
const selectedNotify = ref<SwatchValue>('terracotta')
const eventLog = ref<string[]>([])

const rtlColorItems: SwatchItem[] = [
  { value: 'forest', label: 'أخضر غابة', color: '#2e6f40' },
  { value: 'cream', label: 'كريمي', color: '#f5f0e6' },
  { value: 'duotone', label: 'محيط / رمل', color: '#1d4ed8', colorSecondary: '#f5deb3' }
]

const swatchReference = ref<SwatchExpose>()
const exposeOutput = ref('value=forest')

const recordChange = (value: SwatchValue, data: SwatchEventData) => {
  eventLog.value = [`change: item="${data.item.label}" selected=${data.selected} value=${String(value)}`, ...eventLog.value].slice(0, 6)
}

const runExpose = (action: 'get' | 'select' | 'clear') => {
  if (action === 'select') {
    const result = swatchReference.value?.select('charcoal')
    exposeOutput.value = `select('charcoal') -> ${String(result)}`
  } else if (action === 'clear') {
    swatchReference.value?.clear()
    exposeOutput.value = `clear() -> ${String(swatchReference.value?.getValue())}`
  } else {
    exposeOutput.value = `getValue() -> ${String(swatchReference.value?.getValue())}`
  }
}
</script>

<template>
  <D1Page label="Swatch">
    <D1Section description="Product variant selector for solid colors, two-tone splits, image textures, sizes, and package weights.">
      <D1Group label="1. Shapes (circle, rounded, square, pill) & Two-Tone Splits">
        <DemoFlex>
          <DemoBox style="flex: 1 1 240px">
            <D1Swatch v-model="selectedColor" label="Circle" shape="circle" :items="colorItems" @change="recordChange"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 240px">
            <D1Swatch v-model="selectedColor" label="Rounded (default)" shape="rounded" :items="colorItems" @change="recordChange"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 240px">
            <D1Swatch v-model="selectedColor" label="Square" shape="square" :items="colorItems" @change="recordChange"/>
          </DemoBox>
        </DemoFlex>
        <DemoBox>
          <D1Swatch v-model="selectedPack" label="Pack weight (pill)" shape="pill" :items="packItems" @change="recordChange"/>
        </DemoBox>
      </D1Group>

      <D1Group label="2. Sizes (sm / md / lg) & Palettes">
        <DemoFlex>
          <DemoBox style="flex: 1 1 240px">
            <D1Swatch v-model="selectedColor" label="size=sm" size="sm" shape="circle" :items="colorItems"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 240px">
            <D1Swatch v-model="selectedColor" label="size=md" size="md" shape="circle" :items="colorItems"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 240px">
            <D1Swatch v-model="selectedColor" label="size=lg (emerald)" size="lg" palette="emerald" shape="circle" :items="colorItems"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Selection Modes: multiple, allowEmpty, allowOutOfStockClick & selectedLabelShow=false">
        <DemoFlex>
          <DemoBox style="flex: 1 1 280px">
            <D1Swatch v-model="selectedMultiple" label="multiple (checkbox group)" shape="pill" multiple :items="packItems" @change="recordChange"/>
            <DemoValue label="Selected array" :value="JSON.stringify(selectedMultiple)"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 280px">
            <D1Swatch v-model="selectedEmptyable" label="allowEmpty" shape="circle" allow-empty :items="colorItems" @change="recordChange"/>
            <DemoValue label="Selected value" :value="String(selectedEmptyable)"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 280px">
            <D1Swatch v-model="selectedNotify" label="allowOutOfStockClick" shape="circle" allow-out-of-stock-click :selected-label-show="false" :items="colorItems" @change="recordChange"/>
            <DemoValue label="Selected (label hidden)" :value="String(selectedNotify)"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="4. Wrap=false Horizontal Scroll, Exposed API, Disabled, Readonly, RTL & Skeleton">
        <DemoFlex>
          <DemoBox style="width: 260px; max-width: 100%">
            <D1Swatch v-model="selectedPack" label="wrap=false (scroll)" :wrap="false" shape="pill" :items="packItems"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 260px">
            <D1Swatch ref="swatchReference" v-model="exposedColor" label="Exposed ref" shape="circle" :items="colorItems"/>
            <DemoFlex style="margin-top: 8px">
              <D1Button label="getValue()" size="sm" outline @click="runExpose('get')"/>
              <D1Button label="select('charcoal')" size="sm" outline @click="runExpose('select')"/>
              <D1Button label="clear()" size="sm" outline @click="runExpose('clear')"/>
            </DemoFlex>
            <DemoValue label="Expose output" :value="exposeOutput"/>
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <DemoBox style="flex: 1 1 200px">
            <D1Swatch disabled label="disabled" shape="circle" value="forest" :items="colorItems.slice(0, 3)"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 200px">
            <D1Swatch readonly label="readonly" shape="circle" value="forest" :items="colorItems.slice(0, 3)"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 200px">
            <D1Swatch dir="rtl" label="اللون" shape="circle" value="forest" :items="rtlColorItems"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 200px">
            <D1Skeleton :active="true">
              <D1Swatch is-skeleton label="Loading" shape="circle" value="forest" :items="colorItems.slice(0, 3)"/>
            </D1Skeleton>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Event log" :value="eventLog.length ? eventLog.join(' | ') : 'Click any swatch above'"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
