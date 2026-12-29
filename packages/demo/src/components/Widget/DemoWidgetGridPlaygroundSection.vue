<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  WidgetGridChange,
  WidgetGridCollision,
  WidgetGridExpose,
  WidgetGridItem,
  WidgetGridMode,
  WidgetGridSize
} from '@dxtmisha/constructor/WidgetGrid'
import { useDemoEvent } from '../../composables/useDemoEvent'
import DemoFlex from '../DemoFlex.vue'
import DemoValue from '../DemoValue.vue'
import DemoWidgetOptions from './DemoWidgetOptions.vue'
import { toDemoFullList, toDemoPlaces } from './demoWidgetGridData'

const mode = ref<WidgetGridMode>('free')
const collision = ref<WidgetGridCollision>('push')
const columns = ref<WidgetGridSize>(12)
const rows = ref<WidgetGridSize>('auto')
const cellHeight = ref<number | string | undefined>(80)
const cellWidth = ref<number>()
const gap = ref<number>()
const editable = ref(true)
const isHandle = ref(false)
const isAdaptive = ref(false)
const isTexts = ref(false)
const isAttributes = ref(false)
const isRtl = ref(false)
const isSaved = ref(true)

const list = ref(toDemoFullList())
const grid = ref<WidgetGridExpose>()
const target = ref('plain')
const result = ref('-')
const changeCount = ref(0)
const updateCount = ref(0)

const { eventName, onEvent } = useDemoEvent()

const adaptive = computed(() => isAdaptive.value
  ? { md: { columns: 8, cellHeight: 96 }, lg: { columns: 12, rows: 8 } }
  : undefined)

const texts = computed(() => isTexts.value
  ? { textWidgetHint: 'Own hint', textWidgetPosition: 'x [column], y [row], [width] by [height]', textWidgetResize: 'Own resize label' }
  : {})

const handleUpdate = (value: WidgetGridItem[]): void => {
  updateCount.value += 1

  if (isSaved.value) {
    list.value = value
  }
}

const handleChange = (data: WidgetGridChange): void => {
  changeCount.value += 1
  onEvent(`change ${data.type} ${data.value}`)
}

const move = (x: number, y: number): void => {
  result.value = String(grid.value?.move(target.value, x, y))
}

const resize = (width: number, height: number): void => {
  result.value = String(grid.value?.resize(target.value, width, height))
}
</script>

<template>
  <D1Group label="Playground: every parameter combines with every other">
    <DemoWidgetOptions v-model="mode" label="mode" testid="play-mode" :options="['auto', 'dense', 'free', 'rows', 'compact']"/>
    <DemoWidgetOptions v-model="collision" label="collision" testid="play-collision" :options="['push', 'swap', 'prevent']"/>
    <DemoWidgetOptions v-model="columns" label="columns" testid="play-columns" :options="[1, 4, 6, 12, 'auto']"/>
    <DemoWidgetOptions v-model="rows" label="rows" testid="play-rows" :options="['auto', 4, 8]"/>
    <DemoWidgetOptions v-model="cellHeight" label="cellHeight" testid="play-height" :options="[undefined, 80, '5rem', 'square']"/>
    <DemoWidgetOptions v-model="cellWidth" label="cellWidth" testid="play-width" :options="[undefined, 120, 240]"/>
    <DemoWidgetOptions v-model="gap" label="gap" testid="play-gap" :options="[undefined, 0, 8, 32]"/>
    <DemoWidgetOptions v-model="editable" label="editable" testid="play-editable" :options="[true, false]"/>
    <DemoWidgetOptions v-model="isHandle" label="dragHandle" testid="play-handle" :options="[false, true]"/>
    <DemoWidgetOptions v-model="isAdaptive" label="adaptive (md, lg)" testid="play-adaptive" :options="[false, true]"/>
    <DemoWidgetOptions v-model="isTexts" label="own texts" testid="play-texts" :options="[false, true]"/>
    <DemoWidgetOptions v-model="isAttributes" label="widgetAttrs" testid="play-attributes" :options="[false, true]"/>
    <DemoWidgetOptions v-model="isRtl" label="rtl" testid="play-rtl" :options="[false, true]"/>
    <DemoWidgetOptions v-model="isSaved" label="parent saves update:list" testid="play-saved" :options="[true, false]"/>
    <DemoWidgetOptions v-model="target" label="method target" testid="play-target" :options="['plain', 'limits', 'pinned', 'noMove', 'noResize']"/>
    <DemoFlex>
      <D1Button label="move(0, 0)" size="sm" secondary data-testid="play-move-start" @click="move(0, 0)"/>
      <D1Button label="move(4, 4)" size="sm" secondary data-testid="play-move-middle" @click="move(4, 4)"/>
      <D1Button label="resize(1, 1)" size="sm" secondary data-testid="play-resize-small" @click="resize(1, 1)"/>
      <D1Button label="resize(6, 3)" size="sm" secondary data-testid="play-resize-big" @click="resize(6, 3)"/>
      <D1Button label="reset" size="sm" outline data-testid="play-reset" @click="list = toDemoFullList()"/>
      <DemoValue label="Method result" :value="result"/>
      <DemoValue label="update:list" :value="updateCount"/>
      <DemoValue label="change" :value="changeCount"/>
      <DemoValue label="Last event" :value="eventName"/>
    </DemoFlex>

    <div :dir="isRtl ? 'rtl' : 'ltr'">
      <D1WidgetGrid
        ref="grid"
        v-bind="texts"
        :list="list"
        :mode="mode"
        :collision="collision"
        :columns="columns"
        :rows="rows"
        :cell-height="cellHeight"
        :cell-width="cellWidth"
        :gap="gap"
        :editable="editable"
        :drag-handle="isHandle ? '[data-demo-grip]' : undefined"
        :adaptive="adaptive"
        :widget-attrs="isAttributes ? { 'data-demo-shared': '' } : undefined"
        data-testid="play-grid"
        @update:list="handleUpdate"
        @change="handleChange"
      >
        <template #item="{ item, index, editable: isEditing }">
          <D1Surface style="height: 100%">
            <DemoFlex>
              <span v-if="isHandle" data-demo-grip style="cursor: grab"><D1Icon icon="drag_indicator"/></span>
              <span>{{ index + 1 }}. {{ item.label }}{{ isEditing ? '' : ' (view)' }}</span>
            </DemoFlex>
          </D1Surface>
        </template>
      </D1WidgetGrid>
    </div>
    <DemoValue label="Places" :value="toDemoPlaces(list)" data-testid="play-places"/>
  </D1Group>
</template>
