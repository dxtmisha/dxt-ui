<script setup lang="ts">
import { ref } from 'vue'
import DemoWidgetOptions from './DemoWidgetOptions.vue'

const BREAKPOINTS = ['sm', 'md', 'lg', 'xl', '2xl'] as const

const sizes = [1, 2, 4].flatMap(width => [1, 2].map(height => ({ width, height })))
const places = [undefined, 0, 2].flatMap(x => [undefined, 0, 1].map(y => ({ x, y })))
const flags = [false, true].flatMap(editing => [false, true].map(resizable => ({ editing, resizable })))

const x = ref<number>()
const y = ref<number>()
const width = ref<number | undefined>(2)
const height = ref<number>()
const editing = ref(true)
const resizable = ref(true)
const tag = ref<string>()
const text = ref<string>()
const isAdaptive = ref(false)
</script>

<template>
  <D1Group label="Playground: every parameter combines with every other">
    <DemoWidgetOptions v-model="x" label="x" testid="widget-x" :options="[undefined, 0, 1, 3]"/>
    <DemoWidgetOptions v-model="y" label="y" testid="widget-y" :options="[undefined, 0, 1]"/>
    <DemoWidgetOptions v-model="width" label="width" testid="widget-width" :options="[undefined, 1, 2, 4, 20]"/>
    <DemoWidgetOptions v-model="height" label="height" testid="widget-height" :options="[undefined, 1, 2, 3]"/>
    <DemoWidgetOptions v-model="editing" label="editing" testid="widget-editing" :options="[false, true]"/>
    <DemoWidgetOptions v-model="resizable" label="resizable" testid="widget-resizable" :options="[false, true]"/>
    <DemoWidgetOptions v-model="tag" label="tag" testid="widget-tag" :options="[undefined, 'section', 'article']"/>
    <DemoWidgetOptions v-model="text" label="textWidgetResize" testid="widget-text" :options="[undefined, 'Own label']"/>
    <DemoWidgetOptions v-model="isAdaptive" label="adaptive (md, lg)" testid="widget-adaptive" :options="[false, true]"/>
    <D1WidgetGrid :columns="4" :cell-height="64">
      <D1Widget
        value="playground"
        :x="x"
        :y="y"
        :width="width"
        :height="height"
        :editing="editing"
        :resizable="resizable"
        :tag="tag"
        :text-widget-resize="text"
        :adaptive="isAdaptive ? { md: { width: 3 }, lg: { x: 1, width: 1, height: 2 } } : undefined"
      >
        <D1Surface label="Playground" style="height: 100%"/>
      </D1Widget>
    </D1WidgetGrid>
  </D1Group>

  <D1Group label="Matrix: width × height">
    <D1WidgetGrid :columns="4" :cell-height="64">
      <D1Widget v-for="item in sizes" :key="`${item.width}-${item.height}`" :width="item.width" :height="item.height">
        <D1Surface :label="`${item.width} × ${item.height}`" style="height: 100%"/>
      </D1Widget>
    </D1WidgetGrid>
  </D1Group>

  <D1Group label="Matrix: x × y">
    <div v-for="item in places" :key="`${item.x}-${item.y}`">
        <D1WidgetGrid :columns="4" :cell-height="64">
          <D1Widget :x="item.x" :y="item.y">
            <D1Surface :label="`x ${item.x ?? 'auto'}, y ${item.y ?? 'auto'}`" style="height: 100%"/>
          </D1Widget>
        </D1WidgetGrid>
    </div>
  </D1Group>

  <D1Group label="Matrix: editing × resizable">
    <D1WidgetGrid :columns="4" :cell-height="64">
      <D1Widget v-for="item in flags" :key="`${item.editing}-${item.resizable}`" :editing="item.editing" :resizable="item.resizable">
        <D1Surface :label="`editing ${item.editing}, resizable ${item.resizable}`" style="height: 100%"/>
      </D1Widget>
    </D1WidgetGrid>
  </D1Group>

  <D1Group label="Every breakpoint: width 4 changes to 2 (resize the window)">
    <D1WidgetGrid :columns="4" :cell-height="64">
      <D1Widget v-for="name in BREAKPOINTS" :key="name" :width="4" :adaptive="{ [name]: { width: 2 } }">
        <D1Surface :label="`${name}: 2`" style="height: 100%"/>
      </D1Widget>
    </D1WidgetGrid>
  </D1Group>
</template>
