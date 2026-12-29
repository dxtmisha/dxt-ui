<script setup lang="ts">
import { ref } from 'vue'
import type {
  WidgetGridChange,
  WidgetGridCollision,
  WidgetGridExpose,
  WidgetGridItem,
  WidgetGridMode
} from '@dxtmisha/constructor/WidgetGrid'
import { useDemoEvent } from '../../composables/useDemoEvent'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoWidgetDashboardSection from '../../components/Widget/DemoWidgetDashboardSection.vue'
import DemoWidgetGridMatrixSection from '../../components/Widget/DemoWidgetGridMatrixSection.vue'
import DemoWidgetGridPlaygroundSection from '../../components/Widget/DemoWidgetGridPlaygroundSection.vue'
import DemoValue from '../../components/DemoValue.vue'

const toOrderList = (): WidgetGridItem[] => [
  { value: 'sales', label: 'Sales', width: 4, height: 2 },
  { value: 'orders', label: 'Orders', width: 4 },
  { value: 'visits', label: 'Visits', width: 4 },
  { value: 'tasks', label: 'Tasks', width: 6 },
  { value: 'news', label: 'News', width: 3 },
  { value: 'weather', label: 'Weather', width: 3 }
]

const toManualList = (): WidgetGridItem[] => [
  { value: 'sales', label: 'Sales (2–6 columns)', x: 0, y: 0, width: 4, height: 2, minWidth: 2, maxWidth: 6 },
  { value: 'orders', label: 'Orders', x: 4, y: 0, width: 4 },
  { value: 'pinned', label: 'Pinned', x: 8, y: 0, width: 4, static: true },
  { value: 'tasks', label: 'Tasks (no resize)', x: 4, y: 1, width: 4, noResize: true },
  { value: 'news', label: 'News (no move)', x: 0, y: 3, width: 3, noMove: true },
  { value: 'weather', label: 'Weather', x: 6, y: 3, width: 3 }
]

const toPlaces = (list: WidgetGridItem[]): string => list
  .map(item => `${item.value}:${item.x ?? '-'},${item.y ?? '-'} ${item.width ?? 1}x${item.height ?? 1}`)
  .join(' | ')

const { eventName, onEvent } = useDemoEvent()

const editable = ref(true)
const isRtl = ref(false)

const orderMode = ref<WidgetGridMode>('auto')
const orderList = ref(toOrderList())

const manualMode = ref<WidgetGridMode>('free')
const collision = ref<WidgetGridCollision>('push')
const rows = ref<number>()
const manualList = ref(toManualList())
const eventCount = ref(0)
const grid = ref<WidgetGridExpose>()

const autoList = ref<WidgetGridItem[]>([
  { value: 'a', label: 'A', width: 2, height: 2 },
  { value: 'b', label: 'B' },
  { value: 'c', label: 'C' },
  { value: 'd', label: 'D' },
  { value: 'e', label: 'E', width: 2 }
])

const adaptiveList = ref<WidgetGridItem[]>([
  { value: 'one', label: 'One', width: 4, adaptive: { md: { width: 4 }, lg: { width: 6 } } },
  { value: 'two', label: 'Two', width: 4, adaptive: { md: { width: 4 }, lg: { width: 6 } } },
  { value: 'three', label: 'Three', width: 4, adaptive: { md: { width: 8 }, lg: { width: 12 } } }
])

const handleList = ref<WidgetGridItem[]>([
  { value: 'first', label: 'First', width: 2 },
  { value: 'second', label: 'Second', width: 2 }
])
const pressCount = ref(0)

const handleChange = (data: WidgetGridChange): void => {
  eventCount.value += 1
  onEvent(`change ${data.type} ${data.value}`)
}

const resetManual = (): void => {
  manualList.value = toManualList()
}
</script>

<template>
  <D1Page label="WidgetGrid">
    <D1Section description="Grid of widgets: automatic and manual arrangement, dragging and resizing by mouse, touch, two taps and keyboard (arrows move, Shift with arrows resizes, Escape cancels).">
      <DemoWidgetDashboardSection/>

      <DemoFlex>
        <D1Button :label="`editable: ${editable}`" size="sm" secondary data-testid="demo-grid-editable" @click="editable = !editable"/>
        <D1Button :label="`rtl: ${isRtl}`" size="sm" outline data-testid="demo-grid-rtl" @click="isRtl = !isRtl"/>
        <DemoValue label="Change events" :value="eventCount"/>
        <DemoValue label="Last event" :value="eventName"/>
      </DemoFlex>

      <div :dir="isRtl ? 'rtl' : 'ltr'">
        <D1Group label="Manual arrangement: free, rows, compact">
          <DemoFlex>
            <D1Button
              v-for="mode in (['free', 'rows', 'compact'] as const)"
              :key="mode"
              :label="mode"
              :selected="manualMode === mode"
              size="sm"
              outline
              :data-testid="`demo-grid-mode-${mode}`"
              @click="manualMode = mode"
            />
            <D1Button
              v-for="item in (['push', 'swap', 'prevent'] as const)"
              :key="item"
              :label="item"
              :selected="collision === item"
              size="sm"
              text
              :data-testid="`demo-grid-collision-${item}`"
              @click="collision = item"
            />
            <D1Button :label="`rows: ${rows ?? 'auto'}`" size="sm" secondary @click="rows = rows ? undefined : 5"/>
            <D1Button label="move('orders', 0, 4)" size="sm" outline data-testid="demo-grid-move" @click="grid?.move('orders', 0, 4)"/>
            <D1Button label="resize('weather', 6, 2)" size="sm" outline data-testid="demo-grid-resize" @click="grid?.resize('weather', 6, 2)"/>
            <D1Button label="reset" size="sm" secondary data-testid="demo-grid-reset" @click="resetManual"/>
          </DemoFlex>
          <D1WidgetGrid
            ref="grid"
            v-model:list="manualList"
            :editable="editable"
            :mode="manualMode"
            :collision="collision"
            :rows="rows"
            :cell-height="80"
            data-testid="demo-grid-manual"
            @change="handleChange"
          >
            <template #item="{ item }">
              <D1Surface :label="item.label" style="height: 100%"/>
            </template>
          </D1WidgetGrid>
          <DemoValue label="Places" :value="toPlaces(manualList)" data-testid="demo-grid-places"/>
        </D1Group>

        <D1Group label="Automatic arrangement: auto, dense">
          <DemoFlex>
            <D1Button
              v-for="mode in (['auto', 'dense'] as const)"
              :key="mode"
              :label="mode"
              :selected="orderMode === mode"
              size="sm"
              outline
              :data-testid="`demo-grid-mode-${mode}`"
              @click="orderMode = mode"
            />
            <D1Button label="reset" size="sm" secondary @click="orderList = toOrderList()"/>
          </DemoFlex>
          <D1WidgetGrid
            v-model:list="orderList"
            :editable="editable"
            :mode="orderMode"
            :cell-height="80"
            data-testid="demo-grid-order"
            @change="handleChange"
          >
            <template #item="{ item, index }">
              <D1Surface :label="`${index + 1}. ${item.label}`" style="height: 100%"/>
            </template>
          </D1WidgetGrid>
          <DemoValue label="Order" :value="orderList.map(item => item.value).join(', ')" data-testid="demo-grid-order-value"/>
        </D1Group>

        <D1Group label="Automatic number of columns and square cells">
          <D1WidgetGrid
            v-model:list="autoList"
            :editable="editable"
            mode="compact"
            columns="auto"
            :cell-width="120"
            cell-height="square"
            data-testid="demo-grid-auto"
            @change="handleChange"
          >
            <template #item="{ item }">
              <D1Surface :label="item.label" style="height: 100%"/>
            </template>
          </D1WidgetGrid>
          <DemoValue label="Places" :value="toPlaces(autoList)"/>
        </D1Group>

        <D1Group label="Adaptive: 4 columns, 8 from md, 12 from lg">
          <D1WidgetGrid
            v-model:list="adaptiveList"
            :editable="editable"
            :columns="4"
            :adaptive="{ md: { columns: 8 }, lg: { columns: 12 } }"
            data-testid="demo-grid-adaptive"
            @change="handleChange"
          >
            <template #item="{ item }">
              <D1Surface :label="item.label" style="height: 100%"/>
            </template>
          </D1WidgetGrid>
          <DemoValue label="List" :value="JSON.stringify(adaptiveList)"/>
        </D1Group>

        <D1Group label="Drag handle and interactive content">
          <D1WidgetGrid
            v-model:list="handleList"
            :editable="editable"
            :columns="6"
            :cell-height="128"
            drag-handle="[data-demo-grip]"
            data-testid="demo-grid-handle"
            @change="handleChange"
          >
            <template #item="{ item }">
              <D1Surface style="height: 100%">
                <DemoFlex>
                  <span data-demo-grip style="cursor: grab"><D1Icon icon="drag_indicator"/></span>
                  {{ item.label }}
                  <D1Button :label="`pressed ${pressCount}`" size="sm" secondary @click="pressCount++"/>
                </DemoFlex>
              </D1Surface>
            </template>
          </D1WidgetGrid>
        </D1Group>
      </div>

      <DemoWidgetGridPlaygroundSection/>
      <DemoWidgetGridMatrixSection/>
    </D1Section>
  </D1Page>
</template>
