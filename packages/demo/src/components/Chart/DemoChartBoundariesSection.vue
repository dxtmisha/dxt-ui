<script setup lang="ts">
import { ref } from 'vue'
import {
  chartAllNegativeData,
  chartGridLinesFull,
  chartGridLinesUnicode,
  chartMultiSeries,
  chartSeriesPrimary,
  chartSinglePointData,
  chartUnicodeSeries,
  chartZeroData
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'
import DemoFlex from '../DemoFlex.vue'
import DemoValue from '../DemoValue.vue'

const isLifecycleMounted = ref<boolean>(true)
</script>

<template>
  <D1Group label="Compact, Container Query (< 480px) & Dense Modes">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-compact"
          aria-label="Compact mode chart"
          :data="[chartSeriesPrimary]"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
          compact
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-dense"
          aria-label="Dense threshold chart"
          :data="[chartSeriesPrimary]"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
          :dense-threshold="6"
        />
      </D1GridItem>
    </D1Grid>
    <DemoBox class="demo-chart-boundaries-section__narrow">
      <D1Chart
        data-testid="demo-chart-container-narrow"
        aria-label="Narrow container triggering automatic compact layout"
        :data="[chartSeriesPrimary]"
        :grid-lines="chartGridLinesFull"
        :tick-count-x="0"
      />
    </DemoBox>
  </D1Group>

  <D1Group label="Dark Mode Preview (.d1-dark)">
    <div class="d1-dark d1-main d1-padding--md">
      <D1Chart
        data-testid="demo-chart-dark"
        aria-label="Multi-series chart in dark mode"
        :data="chartMultiSeries"
        :grid-lines="chartGridLinesFull"
        :tick-count-x="0"
        show-legend
      />
    </div>
  </D1Group>

  <D1Group label="Boundaries: Empty, Single Point, Zeros, All Negative & Unicode/XSS">
    <D1Grid>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-boundary-empty"
          aria-label="Chart with empty data array"
          :data="[]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-boundary-single"
          aria-label="Chart with single data point"
          :data="[{ name: 'single', palette: 'blue', data: chartSinglePointData }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-boundary-zero"
          aria-label="Chart with all zero values"
          :data="[{ name: 'zeros', palette: 'slate', data: chartZeroData }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-boundary-all-negative"
          type="bar"
          aria-label="Bar chart with all negative values"
          :data="[{ name: 'negatives', type: 'bar', palette: 'rose', data: chartAllNegativeData }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-boundary-unicode-xss"
          aria-label="Chart with Unicode, Cyrillic, Vietnamese, emoji, and escaped HTML"
          :data="chartUnicodeSeries"
          :grid-lines="chartGridLinesUnicode"
          :tick-count-x="0"
          show-legend
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Lifecycle & Conditional Mount">
    <DemoFlex align="center">
      <D1Button
        data-testid="demo-chart-toggle-mount"
        size="sm"
        outline
        :label="isLifecycleMounted ? 'Unmount Chart' : 'Mount Chart'"
        @click="isLifecycleMounted = !isLifecycleMounted"
      />
      <DemoValue data-testid="demo-chart-mounted-state" label="Mounted" :value="isLifecycleMounted"/>
    </DemoFlex>
    <D1Chart
      v-if="isLifecycleMounted"
      data-testid="demo-chart-lifecycle"
      aria-label="Conditionally mounted lifecycle chart"
      :data="chartMultiSeries"
      :grid-lines="chartGridLinesFull"
      :tick-count-x="0"
      show-legend
    />
  </D1Group>
</template>

<style lang="scss">
.demo-chart-boundaries-section {
  &__narrow {
    max-width: 360px;
  }
}
</style>
