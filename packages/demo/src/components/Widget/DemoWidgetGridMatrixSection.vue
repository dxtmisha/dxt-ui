<script setup lang="ts">
import { reactive } from 'vue'
import type { WidgetGridItem } from '@dxtmisha/constructor/WidgetGrid'
import DemoValue from '../DemoValue.vue'
import { toDemoPlaces, toDemoSmallList } from './demoWidgetGridData'

const MANUAL = ['free', 'rows', 'compact'] as const
const COLLISIONS = ['push', 'swap', 'prevent'] as const
const ROWS = ['auto', 4] as const

const manual = MANUAL.flatMap(mode => COLLISIONS.flatMap(collision => ROWS.map(rows => ({
  id: `${mode}-${collision}-${rows}`,
  mode,
  collision,
  rows
}))))

const automatic = (['auto', 'dense'] as const).flatMap(mode => ROWS.map(rows => ({
  id: `${mode}-${rows}`,
  mode,
  rows
})))

const sizes = ([4, 'auto'] as const).flatMap(columns => ([undefined, 64, 'square'] as const).flatMap(cellHeight => ([0, 16] as const).map(gap => ({
  id: `${columns}-${cellHeight ?? 'default'}-${gap}`,
  columns,
  cellHeight,
  gap
}))))

const lists = reactive<Record<string, WidgetGridItem[]>>(Object.fromEntries(
  [...manual, ...automatic].map(item => [item.id, toDemoSmallList()])
))
</script>

<template>
  <D1Group label="Matrix: manual modes × collision × rows">
    <div v-for="item in manual" :key="item.id">
        <p>mode {{ item.mode }}, collision {{ item.collision }}, rows {{ item.rows }}</p>
        <D1WidgetGrid
          v-model:list="lists[item.id]"
          editable
          :mode="item.mode"
          :collision="item.collision"
          :rows="item.rows"
          :columns="4"
          :cell-height="64"
          :data-testid="`matrix-${item.id}`"
        >
          <template #item="{ item: widget }">
            <D1Surface :label="widget.label" style="height: 100%"/>
          </template>
        </D1WidgetGrid>
        <DemoValue label="Places" :value="toDemoPlaces(lists[item.id] ?? [])"/>
    </div>
  </D1Group>

  <D1Group label="Matrix: automatic modes × rows">
    <div v-for="item in automatic" :key="item.id">
        <p>mode {{ item.mode }}, rows {{ item.rows }}</p>
        <D1WidgetGrid
          v-model:list="lists[item.id]"
          editable
          :mode="item.mode"
          :rows="item.rows"
          :columns="4"
          :cell-height="64"
          :data-testid="`matrix-${item.id}`"
        >
          <template #item="{ item: widget }">
            <D1Surface :label="widget.label" style="height: 100%"/>
          </template>
        </D1WidgetGrid>
        <DemoValue label="Order" :value="(lists[item.id] ?? []).map(widget => widget.value).join(', ')"/>
    </div>
  </D1Group>

  <D1Group label="Matrix: columns × cellHeight × gap">
    <div v-for="item in sizes" :key="item.id" style="max-width: 480px">
        <p>columns {{ item.columns }}, cellHeight {{ item.cellHeight ?? 'default' }}, gap {{ item.gap }}</p>
        <D1WidgetGrid :list="toDemoSmallList()" :columns="item.columns" :cell-height="item.cellHeight" :cell-width="120" :gap="item.gap" mode="compact">
          <template #item="{ item: widget }">
            <D1Surface :label="widget.label" style="height: 100%"/>
          </template>
        </D1WidgetGrid>
    </div>
  </D1Group>

  <D1Group label="Edge cases: empty, one widget, many widgets, long text, static slot, nested grid">
    <p>Empty list</p>
    <D1WidgetGrid :list="[]" editable :cell-height="64"/>
    <p>One widget, one column</p>
    <D1WidgetGrid :list="[{ value: 'one', label: 'One' }]" editable :columns="1" :cell-height="64">
      <template #item="{ item }">
        <D1Surface :label="item.label" style="height: 100%"/>
      </template>
    </D1WidgetGrid>
    <p>Forty widgets, long unbroken text</p>
    <D1WidgetGrid :list="Array.from({ length: 40 }, (_, index) => ({ value: `w${index}`, width: index % 3 + 1 }))" mode="dense" :cell-height="64">
      <template #item="{ item }">
        <D1Surface :label="item.value === 'w0' ? 'Verylongunbrokentextinsideasmallwidgetofthegrid' : item.value" style="height: 100%"/>
      </template>
    </D1WidgetGrid>
    <p>Without list: static widgets in the default slot</p>
    <D1WidgetGrid :columns="4" :cell-height="64" editable>
      <D1Widget :x="1" :width="2">
        <D1Surface label="x 1, width 2" style="height: 100%"/>
      </D1Widget>
      <D1Widget>
        <D1Surface label="auto" style="height: 100%"/>
      </D1Widget>
    </D1WidgetGrid>
    <p>Grid inside a widget</p>
    <D1WidgetGrid :list="[{ value: 'outer', label: 'Outer', width: 8, height: 5, contentActive: true }, { value: 'side', label: 'Side', width: 4 }]" editable :cell-height="80">
      <template #item="{ item }">
        <D1WidgetGrid v-if="item.value === 'outer'" :list="toDemoSmallList()" editable mode="free" :columns="4" :cell-height="64">
          <template #item="{ item: inner }">
            <D1Surface :label="inner.label" style="height: 100%"/>
          </template>
        </D1WidgetGrid>
        <D1Surface v-else :label="item.label" style="height: 100%"/>
      </template>
    </D1WidgetGrid>
  </D1Group>
</template>
