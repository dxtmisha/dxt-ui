<script setup lang="ts">
import { ref } from 'vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoWidgetMatrixSection from '../../components/Widget/DemoWidgetMatrixSection.vue'

const editing = ref(false)
const width = ref(2)
</script>

<template>
  <D1Page label="Widget">
    <D1Section description="Empty slot with a place and a size in grid cells. Every breakpoint can have its own values, which CSS switches by the width of the grid.">
      <D1Group label="Place and size for breakpoints (resize the window)">
        <D1WidgetGrid :columns="4" :cell-height="112" :adaptive="{ md: { columns: 8 }, lg: { columns: 12 } }" data-testid="demo-widget-adaptive">
          <D1Widget :width="4" :adaptive="{ md: { width: 8 }, lg: { width: 6 } }">
            <D1Surface label="width 4, md 8, lg 6" style="height: 100%"/>
          </D1Widget>
          <D1Widget :width="2" :adaptive="{ md: { width: 4 }, lg: { width: 3, height: 2 } }">
            <D1Surface label="width 2, md 4, lg 3 × 2" style="height: 100%"/>
          </D1Widget>
          <D1Widget :width="2" :adaptive="{ md: { width: 4 }, lg: { width: 3 } }">
            <D1Surface label="width 2, md 4, lg 3" style="height: 100%"/>
          </D1Widget>
        </D1WidgetGrid>
      </D1Group>

      <D1Group label="Fixed column and row">
        <D1WidgetGrid :columns="4" :cell-height="80" data-testid="demo-widget-fixed">
          <D1Widget :x="2" :y="1" :width="2">
            <D1Surface label="x 2, y 1" style="height: 100%"/>
          </D1Widget>
          <D1Widget>
            <D1Surface label="auto" style="height: 100%"/>
          </D1Widget>
          <D1Widget :width="20">
            <D1Surface label="width 20 is limited by the columns" style="height: 100%"/>
          </D1Widget>
        </D1WidgetGrid>
      </D1Group>

      <D1Group label="Editing mark and resize handle">
        <D1WidgetGrid :columns="4" :cell-height="96">
          <D1Widget :width="width" :editing="editing" resizable data-testid="demo-widget-editing">
            <D1Surface :label="`width ${width}`" style="height: 100%"/>
          </D1Widget>
        </D1WidgetGrid>
        <DemoFlex>
          <D1Button :label="`editing: ${editing}`" size="sm" secondary data-testid="demo-widget-toggle" @click="editing = !editing"/>
          <D1Button label="wider" size="sm" outline @click="width = width % 4 + 1"/>
        </DemoFlex>
      </D1Group>

      <DemoWidgetMatrixSection/>
    </D1Section>
  </D1Page>
</template>
